import Image from "next/image";
import { Github, Linkedin, Mail } from "lucide-react";
import { education, certifications } from "@/data/education";

export default function Education() {
  return (
    <section id="about" className="portfolio-section about-section">
      <div className="about-copy">
        <span className="eyebrow">About</span>
        <h2>Hi, I’m<br />Mustopha.</h2>
        <div className="social-links">
          <a href="https://github.com/Elmoustafi-22" aria-label="Mustopha on GitHub" target="_blank" rel="noopener noreferrer"><Github size={17} /></a>
          <a href="https://www.linkedin.com/in/mustopha-abdulqadir" aria-label="Mustopha on LinkedIn" target="_blank" rel="noopener noreferrer"><Linkedin size={17} /></a>
          <a href="mailto:abdulqadirmustopha@gmail.com" aria-label="Email Mustopha"><Mail size={17} /></a>
        </div>
        <p>I’m a software engineer who enjoys turning complex ideas into useful, considered digital experiences. I work across interfaces, backend systems, and the details that make a product feel complete.</p>
        <p>From building independently to leading and collaborating with teams, I bring curiosity, ownership, and care to the work.</p>
        <div className="about-facts"><div><strong>End to end</strong><span>From interface to infrastructure</span></div><div><strong>Built together</strong><span>Independent work & team delivery</span></div></div>
        <details className="credentials"><summary>Education & training</summary>{education.map(item => <p key={item.degree}><strong>{item.degree}</strong><br />{item.institution}</p>)}<ul>{certifications.map(cert => <li key={cert.title}>{cert.title} · {cert.issuer}</li>)}</ul></details>
      </div>
      <div className="about-art"><Image src="/images/Mustopha.png" alt="Mustopha's personal monogram" fill sizes="(max-width: 640px) 90vw, 480px" className="object-cover" /></div>
    </section>
  );
}
