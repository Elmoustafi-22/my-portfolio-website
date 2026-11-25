import Link from "next/link";

export default function Header() {
  return (
    <header className="floating-header">
      <Link href="/#top" className="nav-identity"><span className="nav-monogram">M.</span><span>Mustopha<span className="nav-subtitle">Software engineer</span></span></Link>
      <nav aria-label="Main navigation">
        <Link href="/#projects">Work</Link>
        <Link href="/#about">About</Link>
        <Link href="/#experience">Experience</Link>
        <Link href="/#contact" className="nav-contact"><span className="chat-dot" /> Let’s talk</Link>
      </nav>
    </header>
  );
}
