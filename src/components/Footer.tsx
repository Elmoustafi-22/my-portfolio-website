import Link from "next/link";

export default function Footer() {
  return (
    <footer className="portfolio-footer"><div className="footer-content"><div><a href="mailto:abdulqadirmustopha@gmail.com">abdulqadirmustopha@gmail.com</a><p>Software engineer. Thoughtful builder.</p><p>Open to conversations, ideas, and collaborations.</p></div><div className="footer-links"><div><span>Explore</span><Link href="/#top">Home</Link><Link href="/#projects">Work</Link><Link href="/#about">About</Link></div><div><span>Elsewhere</span><a href="https://github.com/Elmoustafi-22" target="_blank" rel="noopener noreferrer">GitHub</a><a href="https://www.linkedin.com/in/mustopha-abdulqadir" target="_blank" rel="noopener noreferrer">LinkedIn</a><Link href="/#contact">Contact</Link></div></div></div><div className="footer-bottom">© {new Date().getFullYear()} Mustopha Abdulqadir</div></footer>
  );
}
