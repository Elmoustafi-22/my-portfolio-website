const questions = [
  { question: "What can we build together?", answer: "A new digital product, a website, an application, or a focused improvement to an existing system. Share the problem and we can work out the right scope." },
  { question: "Can you work with an existing team?", answer: "Yes. My experience includes independent development, frontend collaboration, and technical leadership. I can contribute to an established product and codebase." },
  { question: "Do you work across frontend and backend?", answer: "Yes. My projects include user interfaces, APIs, data models, integrations, and the workflows connecting them. The case studies show my responsibilities on each project." },
  { question: "What should I include when getting in touch?", answer: "Tell me about your idea or role, the current stage, the help you need, and any timeline you have in mind. A short introduction is enough to start." },
];
export default function Contact() {
  return (
    <section id="contact" className="portfolio-section contact-section">
      <div><span className="eyebrow">Let’s build something</span><h2>Have an idea?<br />Let’s make it real.</h2><p>For a new project, a fresh perspective, or a place on your team—let’s start a conversation.</p><div className="button-row"><a className="button button-dark" href="mailto:abdulqadirmustopha@gmail.com"><span className="status-dot" /> Get in touch</a><a className="button button-soft" href="https://www.linkedin.com/in/mustopha-abdulqadir" target="_blank" rel="noopener noreferrer"><span className="chat-dot" /> Connect</a></div></div>
      <div className="faq-list">{questions.map(item => <details key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div>
    </section>
  );
}
