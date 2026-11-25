import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";

const selected = [
  { name: "IFIP", category: "Programme platform · Full-stack development", image: "/images/ifip.nextif.org.png", href: "/work/ifip", tone: "rose" },
  { name: "NextIF Accelerator", category: "Operations platform · Product engineering", image: "/images/Accelerator.jpg", href: "/work/nextif-accelerator", tone: "slate" },
  { name: "Infaq", category: "Fundraising platform · Frontend development", image: "/images/infaq.png", href: "https://infaq.ng", tone: "sand" },
  { name: "DoLessons", category: "Learning platform · Frontend development", image: "/images/dolessons.png", href: "https://www.dolessons.com/", tone: "blue" },
];

export default function Projects() {
  return (
    <section id="projects" className="portfolio-section work-section">
      <div className="section-heading">
        <span className="eyebrow">Selected projects</span>
        <h2>Ideas brought to life.<br />Built with care.</h2>
      </div>
      <div className="project-gallery">
        {selected.map(project => (
          <article key={project.name}>
            <Link href={project.href} className="project-link" {...(project.href.startsWith("https") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              <div className={"project-stage stage-" + project.tone}>
                <div className="project-window">
                  <div className="window-toolbar" aria-hidden="true"><i /><i /><i /><span>{project.name}</span></div>
                  <div className="project-capture"><Image src={project.image} alt={project.name + " website preview"} fill sizes="(max-width: 640px) 90vw, 480px" className="project-image" /></div>
                </div>
              </div>
              <h3>{project.name}</h3>
              <p>{project.category}</p>
            </Link>
          </article>
        ))}
      </div>
      <details className="more-work">
        <summary>Explore more work <span aria-hidden="true">+</span></summary>
        <div className="more-work-grid">
          <article><Link href="/work/clinicslot"><h3>ClinicSlot</h3></Link><p>Booking reliability, concurrency, and repeat-request handling.</p><Link href="/work/clinicslot" className="text-link">Read the case study</Link></article>
          {projects.filter(project => ["BTWAWI", "peermoove", "e-Likita", "NextIF Website"].includes(project.title)).map(project => (
            <article key={project.title}><h3>{project.title}</h3><p>{project.contribution}</p><a className="text-link" href={project.live || project.github} target="_blank" rel="noopener noreferrer">Explore {project.title}</a></article>
          ))}
        </div>
      </details>
    </section>
  );
}
