import Link from "next/link";

export default function Hero() {
  return (
    <section className="portfolio-hero" aria-labelledby="hero-title">
      <div className="hero-content">
        <p className="eyebrow"><span className="status-dot" /> Mustopha Abdulqadir · Software engineer</p>
        <h1 id="hero-title">Turning ambitious ideas<br className="desktop-break" /> into exceptional software.</h1>
        <p className="hero-description">I bring thoughtful engineering and attention to detail<br className="desktop-break" /> to digital products—from the first idea to the final experience.</p>
        <div className="button-row">
          <Link href="#projects" className="button button-dark"><span className="status-dot" /> Explore my work</Link>
          <a href="mailto:abdulqadirmustopha@gmail.com" className="button button-soft"><span className="chat-dot" /> Let’s talk</a>
        </div>
      </div>
    </section>
  );
}
