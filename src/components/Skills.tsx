import { AppWindow, Blocks, Database, Globe, Layers, Route, Sparkles, Wrench } from "lucide-react";

const services = [
  { label: "Product engineering", icon: Blocks },
  { label: "Web applications", icon: AppWindow },
  { label: "Frontend development", icon: Layers },
  { label: "Backend systems", icon: Database },
  { label: "API integrations", icon: Route },
  { label: "AI-powered features", icon: Sparkles },
  { label: "Responsive websites", icon: Globe },
  { label: "Ongoing improvements", icon: Wrench },
];

export default function Skills() {
  return (
    <section className="portfolio-section services-section">
      <div className="section-heading"><span className="eyebrow">What I do</span><h2>The thinking. The building.<br />The finishing touches.</h2></div>
      <div className="service-pills">{services.map(({ label, icon: Icon }) => <span key={label}><Icon size={16} strokeWidth={1.5} />{label}</span>)}</div>
      <div className="process-section">
        <div className="section-heading"><span className="eyebrow">How I work</span><h2>A clear path from<br />idea to delivery.</h2></div>
        <div className="process-grid">
          <article><span className="step-number">01</span><h3>Understand<br />the challenge.</h3><p>Start with the people, the problem, and what a useful outcome looks like. Ask the questions that give the work direction.</p></article>
          <article><span className="step-number">02</span><h3>Shape it.<br />Then build it.</h3><p>Break the idea into clear priorities. Build in focused iterations, sharing progress and making room for feedback.</p></article>
          <article><span className="step-number">03</span><h3>Refine the details.<br />Deliver with care.</h3><p>Check the important journeys, polish the experience, and prepare the product for its next chapter.</p></article>
        </div>
      </div>
    </section>
  );
}
