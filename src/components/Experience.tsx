import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="portfolio-section">
      <div className="section-heading"><span className="eyebrow">Experience</span><h2>Good work starts<br />with good collaboration.</h2></div>
      <div className="experience-grid">{experiences.map(exp => <article key={exp.company}><p className="experience-summary">{exp.highlights[0]}</p><div><span className="company-mark" aria-hidden="true">{exp.company.charAt(0)}</span><div><a href={exp.companyUrl} target="_blank" rel="noopener noreferrer">{exp.company}</a><p>{exp.role}</p><span className="experience-date">{exp.duration}{exp.isVolunteer ? " · Volunteer" : ""}</span></div></div></article>)}</div>
      <a className="text-link resume-link" href="https://docs.google.com/document/d/1aAskQSTvnO6GIsalvd1eFLsiEKswShrG/edit?usp=sharing" target="_blank" rel="noopener noreferrer">View my full résumé</a>
    </section>
  );
}
