import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Education from "@/components/Education";

export default function Home() {
  return (
    <main id="top" className="portfolio-page">
      <Header />
      <Hero />
      <Projects />
      <Education />
      <Skills />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}
