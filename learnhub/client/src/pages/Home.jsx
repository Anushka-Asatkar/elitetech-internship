import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Category from "../components/Category";
import Features from "../components/Features";
import Courses from "../components/Courses";
import Footer from "../components/Footer";

function Home() {
  return (
    <div className="bg-[#f8f9fc]">

      <Navbar />
      <Hero />
      <Category />
      <Features />
      <Courses />
      <Footer />

    </div>
  );
}

export default Home;