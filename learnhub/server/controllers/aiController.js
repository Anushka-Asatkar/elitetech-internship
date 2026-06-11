exports.generateSummary = async (req, res) => {
  const { text } = req.body;

  // Simple summary logic (you can replace with OpenAI later)
  const summary = text.split(" ").slice(0, 30).join(" ") + "...";

  res.json({ summary });
};