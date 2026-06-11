import Enrollment       from "../models/Enrollment.js";
import Course           from "../models/Course.js";
import Result           from "../models/Result.js";
import Badge            from "../models/Badge.js";
import DailyQuizSession from "../models/DailyQuizSession.js";

const MILESTONES = [
  { count: 10,  name: "Quiz Starter 🌟"    },
  { count: 20,  name: "Quiz Enthusiast 🔥" },
  { count: 30,  name: "Quiz Pro ⚡"         },
  { count: 50,  name: "Quiz Expert 💎"      },
  { count: 100, name: "Quiz Legend 🏆"      },
];

const FREE_MODELS = [
  "google/gemma-4-31b:free",
  "meta-llama/llama-3.3-70b-instruct:free",
  "google/gemma-3-27b-it:free",
  "google/gemma-3-12b-it:free",
  "meta-llama/llama-3.2-3b-instruct:free",
  "openrouter/auto",
];

// ── Generate questions about ONE specific lesson/topic ────────
const generateQuestionsWithAI = async (lessonTitle, courseTitle) => {
  // ✅ FIX 2: prompt focuses on ONE lesson, not mixed topics
  const prompt = `You are a strict quiz generator for an online learning platform.

TODAY'S TOPIC: "${lessonTitle}"
COURSE: "${courseTitle}"

RULES (follow exactly):
1. Generate EXACTLY 10 multiple choice questions
2. ALL 10 questions must be ONLY about "${lessonTitle}" — no other topics allowed
3. Questions must test real understanding of "${lessonTitle}" concepts
4. Each question must have exactly 4 options
5. The "answer" field must be the EXACT text of the correct option
6. Return ONLY a raw JSON array — no markdown, no backticks, no explanation, no extra text
7. Start your entire response with [ and end with ]

[{"question":"...","options":["A","B","C","D"],"answer":"exact correct option text","topic":"${lessonTitle}"}]`;

  let lastError = null;

  for (const model of FREE_MODELS) {
    try {
      console.log(`🤖 Trying model: ${model}`);

      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type":  "application/json",
          "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "HTTP-Referer":  "http://localhost:5000",
          "X-Title":       "LearnHub Quiz Generator",
        },
        body: JSON.stringify({
          model,
          messages: [{ role: "user", content: prompt }],
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.log(`⚠️ Model ${model} failed:`, data.error?.message);
        lastError = data.error?.message;
        continue;
      }

      const raw = data.choices?.[0]?.message?.content || "";
      console.log(`✅ Model ${model} responded. Raw:`, raw.substring(0, 100));

      const start = raw.indexOf("[");
      const end   = raw.lastIndexOf("]");

      if (start === -1 || end === -1) {
        console.log(`⚠️ No JSON array from ${model}, trying next...`);
        continue;
      }

      const questions = JSON.parse(raw.substring(start, end + 1));

      if (!Array.isArray(questions) || questions.length === 0) {
        console.log(`⚠️ Empty array from ${model}, trying next...`);
        continue;
      }

      console.log(`✅ Generated ${questions.length} questions with ${model}`);
      return questions;

    } catch (err) {
      console.log(`⚠️ Model ${model} threw error:`, err.message);
      lastError = err.message;
      continue;
    }
  }

  throw new Error(`All models failed. Last error: ${lastError}`);
};

// ── GET DAILY QUIZ ───────────────────────────────────────────
export const getDailyQuiz = async (req, res) => {
  try {
    const userId = req.user.id;
    const today  = new Date().toISOString().split("T")[0];

    // ✅ FIX 1: Check if student already SUBMITTED a quiz today
    const alreadySubmitted = await Result.findOne({ user: userId, date: today });
    if (alreadySubmitted) {
      return res.json({ alreadyCompleted: true }); // tell frontend to show "come back tomorrow"
    }

    // Return cached session if already generated today (but not yet submitted)
    const existing = await DailyQuizSession.findOne({ user: userId, date: today });
    if (existing) return res.json(existing.questions);

    // Get enrolled courses
    const enrollments = await Enrollment.find({ user: userId });
    const courseIds   = enrollments.map((e) => e.course);

    if (courseIds.length === 0) {
      return res.status(404).json({ message: "Enroll in a course first to get daily quizzes!" });
    }

    // ✅ FIX 2: Collect all lessons across all enrolled courses
    const courses = await Course.find({ _id: { $in: courseIds } });
    const allLessons = [];

    courses.forEach((course) => {
      course.modules?.forEach((mod) => {
        mod.lessons?.forEach((lesson) => {
          if (lesson.title) {
            allLessons.push({ lessonTitle: lesson.title, courseTitle: course.title });
          }
        });
      });
    });

    if (allLessons.length === 0) {
      return res.status(404).json({ message: "No lessons found in your courses yet." });
    }

    // ✅ FIX 2: Pick ONE random lesson for today's quiz
    const randomLesson = allLessons[Math.floor(Math.random() * allLessons.length)];
    console.log(`📚 Today's quiz topic: "${randomLesson.lessonTitle}" from "${randomLesson.courseTitle}"`);

    // Generate 10 questions about that ONE lesson
    const questions = await generateQuestionsWithAI(randomLesson.lessonTitle, randomLesson.courseTitle);

    // Cache today's session
    await DailyQuizSession.create({ user: userId, date: today, questions });

    res.json(questions);

  } catch (err) {
    console.error("❌ Daily quiz error:", err.message);
    res.status(500).json({ message: err.message });
  }
};

// ── SUBMIT QUIZ ──────────────────────────────────────────────
export const submitQuiz = async (req, res) => {
  try {
    const userId = req.user.id;
    const { score, total } = req.body;
    const today = new Date().toISOString().split("T")[0];

    // ✅ FIX 3: Save result with today's date — this is what blocks re-taking
    await Result.create({ user: userId, score, total, date: today });

    // ✅ FIX 3: Count ALL quizzes ever completed by this student
    const totalSolved = await Result.countDocuments({ user: userId });

    // ✅ FIX 3: Award milestone badge every 10 quizzes
    let badge = null;
    const milestone = MILESTONES.find((m) => m.count === totalSolved);

    if (milestone) {
      const alreadyAwarded = await Badge.findOne({ user: userId, name: milestone.name });
      if (!alreadyAwarded) {
        badge = await Badge.create({ user: userId, name: milestone.name, date: today });
      }
    }

    res.json({ message: "Quiz submitted!", totalSolved, badge });

  } catch (err) {
    console.error("❌ Submit quiz error:", err.message);
    res.status(500).json({ message: err.message });
  }
};