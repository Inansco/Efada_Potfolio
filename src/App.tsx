import { useState, type FormEvent } from "react";
import {
  ArrowUpRight, BookOpen, CheckCircle2, Code2, Download, Github,
  GraduationCap, Linkedin, Mail, MapPin, Menu, Phone, Send, X
} from "lucide-react";

const EMAIL = "mondayprince20@gmail.com";
const PHONE = "+234 811 603 8228";
const GITHUB = "https://github.com/Inansco";
const LINKEDIN = "https://linkedin.com/in/monday-efada";
const PORTRAIT = "https://avatars.githubusercontent.com/u/258245824?v=4&size=512";

const nav = [
  ["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"],
  ["Experience", "#experience"], ["CV", "#cv"], ["Contact", "#contact"]
];

const skills = [
  { title: "Backend", items: ["Python", "FastAPI", "Flask", "REST API Design"] },
  { title: "Data", items: ["SQLAlchemy", "PostgreSQL", "SQLite", "SQL"] },
  { title: "Validation", items: ["Pydantic"] },
  { title: "Authentication", items: ["JWT", "bcrypt"] },
  { title: "AI Integration", items: ["OpenAI API"] },
  { title: "Testing", items: ["Python unittest", "Mocked API tests"] },
  { title: "Tools", items: ["Git", "GitHub", "Linux", "VS Code"] },
  { title: "Web Foundations", items: ["HTML", "CSS", "JavaScript fundamentals"] }
];

const projects = [
  {
    no: "01", title: "Nija-Pro", subtitle: "Task Marketplace MVP",
    href: "https://github.com/Inansco/Nija-Pro",
    desc: "Backend MVP for a task marketplace with user registration, password hashing, bearer-token sessions, task creation, submission review and a demonstration rewards ledger.",
    tags: ["Python", "FastAPI", "SQLite"],
    note: "Prototype, not a live payment platform."
  },
  {
    no: "02", title: "Efada", subtitle: "Personal AI Assistant",
    href: "https://github.com/Inansco/Efada",
    desc: "A personal assistant integrating the OpenAI Responses API, with conversational endpoints, request validation, error handling and automated tests.",
    tags: ["Python", "OpenAI API", "unittest"],
    note: "Automated tests use mocked API responses."
  },
  {
    no: "03", title: "Laundry Business API", subtitle: "Customer Accounts, Orders & Bookings",
    href: "https://github.com/Inansco/web",
    desc: "A laundry business API with customer accounts, JWT authentication, laundry orders and service bookings.",
    tags: ["Python", "FastAPI", "SQLAlchemy", "JWT", "bcrypt"],
    note: "Ongoing improvements include access control, validation, documentation and tests."
  },
  {
    no: "04", title: "Ify's Kitchen / IFS Kitchen", subtitle: "Restaurant Website + Backend Foundation",
    href: "https://github.com/Inansco/Ify-s-Kitchen",
    desc: "A restaurant website with a rule-based menu assistant and WhatsApp ordering flow. The repository also contains a separate FastAPI/PostgreSQL backend foundation.",
    tags: ["Python", "FastAPI", "PostgreSQL", "JavaScript", "HTML", "CSS"],
    note: "The customer website is not yet integrated with the API."
  },
  {
    no: "05", title: "IdLang", subtitle: "English–Idoma Language Platform · Team Project",
    desc: "A team project focused on Idoma language preservation and digital learning. My contribution was language data and Idoma translations.",
    tags: ["Idoma language data", "Translation", "Digital learning"],
    note: "My contribution was language data / translations, not the Go backend, React frontend or NLLB-200 model.",
    href: "https://github.com/maddox-bayn/idlang"
  }
];

const cvText = `Monday (Inalegwu) Efada
Software Development Intern | Python Backend Developer | FastAPI | REST APIs
Otukpo, Nigeria
Email: ${EMAIL} | Phone: ${PHONE}
GitHub: ${GITHUB} | LinkedIn: ${LINKEDIN}

SUMMARY
Aspiring software and Python backend developer with hands-on experience building practical applications, REST APIs, authentication flows and database-backed features. I learn by building, testing, debugging and improving working projects.

SELECTED PROJECTS
Nija-Pro — Task Marketplace MVP
Python, FastAPI, SQLite. Backend MVP with registration, password hashing, bearer-token sessions, task creation, submission review and a demonstration rewards ledger. Prototype, not a live payment platform.

Efada — Personal AI Assistant
Python, OpenAI API, unittest. Integrates the OpenAI Responses API with conversational endpoints, request validation, error handling and automated tests using mocked API responses.

Laundry Business API
Python, FastAPI, SQLAlchemy, JWT, bcrypt. Customer accounts, authentication, laundry orders and service bookings.

Ify's Kitchen / IFS Kitchen
Restaurant website with a rule-based menu assistant and WhatsApp ordering flow. Repository also contains a separate FastAPI/PostgreSQL backend foundation; the customer website is not yet integrated with the API.

IdLang — English–Idoma Language Platform (Team Project)
Contributed Idoma language data and translations for language preservation and digital learning.

EXPERIENCE
Fellow — Learn2Earn NG | Dec 2025–Present
Building backend projects with Python and FastAPI, focusing on APIs, authentication and database workflows.

EDUCATION
Benue State Polytechnic, Ugbokolo — National Diploma

SKILLS
Python, FastAPI, Flask, REST APIs, SQLAlchemy, PostgreSQL, SQLite, Pydantic, JWT, bcrypt, OpenAI API, Python unittest, Git, GitHub, Linux, VS Code, HTML, CSS and JavaScript fundamentals.`;

const approach = [
  ["Clear API contracts", "Endpoints that clearly define accepted input, responses and possible errors."],
  ["Validation and error handling", "Predictable behaviour so API clients can handle problems safely."],
  ["Protect customer data", "Hashed credentials, tokens and careful access control."],
  ["Test changes", "Automated tests, including mocked external API responses."],
  ["Document endpoints", "Documentation that reflects the actual API behaviour."],
  ["Improve iteratively", "Build, test, debug and improve working software."]
];

function downloadCV() {
  const blob = new Blob([cvText], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "Monday-Efada-CV.txt";
  anchor.click();
  URL.revokeObjectURL(url);
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent("Portfolio contact from " + name.trim());
    const body = encodeURIComponent("Name: " + name.trim() + "\nEmail: " + email.trim() + "\n\n" + message.trim());
    window.location.href = "mailto:" + EMAIL + "?subject=" + subject + "&body=" + body;
    setSent(true);
  }

  return (
    <div className="min-h-screen overflow-x-hidden">
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#top"><span className="brand-mark">M</span><span>Monday Efada <small>· Software Development</small></span></a>
          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            {nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          </nav>
          <a className="button button-light nav-contact" href={"mailto:" + EMAIL}>Contact Me</a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-grid" />
          <div className="container hero-layout">
            <div className="hero-copy">
              <span className="eyebrow"><i /> Available for Software Development Internship · Onsite, Remote & Hybrid</span>
              <h1>Monday <span>(Inalegwu)</span><br /><strong>Efada</strong></h1>
              <h2>Software Development <b>|</b> Python <b>|</b> FastAPI <b>|</b> REST APIs</h2>
              <p className="lead">I build practical software, reliable APIs and AI-powered solutions. I learn by building, testing, debugging and improving working projects.</p>
              <p className="location"><MapPin size={17} /> Otukpo, Nigeria <span>·</span> Learn · Build · Test · Improve</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">Explore Projects <ArrowUpRight size={17} /></a>
                <button className="button button-outline" onClick={downloadCV}><Download size={17} /> Download CV</button>
                <a className="button button-outline" href={"mailto:" + EMAIL}>Contact Me</a>
              </div>
              <div className="quick-skills">{["Python", "FastAPI", "REST APIs", "PostgreSQL", "SQLAlchemy", "JWT"].map(x => <span key={x}>{x}</span>)}</div>
            </div>
            <div className="portrait-wrap">
              <div className="portrait-ring"><img src={PORTRAIT} alt="GitHub profile portrait of Monday Efada" /></div>
              <div className="portrait-caption"><span className="online-dot" /> Building, learning and improving</div>
            </div>
          </div>
          <div className="container stats">
            <div><strong>5</strong><span>Selected Projects</span></div>
            <div><strong>Python</strong><span>Primary Backend Language</span></div>
            <div><strong>AI</strong><span>Application Integration</span></div>
            <div><strong>Open</strong><span>To Internship Opportunities</span></div>
          </div>
        </section>

        <section className="section container" id="about">
          <p className="section-kicker">01 / ABOUT</p>
          <div className="about-grid">
            <div><h2>Practical software.<br /><em>Reliable APIs.</em></h2></div>
            <div className="section-copy">
              <p>I focus on the part users may never see but always feel: a backend that is clear, reliable and easier to build on. My work starts with a real problem and turns it into software that handles the task predictably.</p>
              <p>My current focus includes Python, FastAPI, REST APIs, SQL, PostgreSQL, SQLite, SQLAlchemy, Pydantic, JWT, bcrypt and OpenAI API integration.</p>
            </div>
          </div>
          <h3 className="subheading">Engineering Approach</h3>
          <div className="approach-grid">{approach.map(([title, desc], i) => <article className="surface-card" key={title}><span className="number">0{i + 1}</span><h4>{title}</h4><p>{desc}</p></article>)}</div>
        </section>

        <section className="section section-alt" id="skills">
          <div className="container">
            <p className="section-kicker">02 / SKILLS</p>
            <div className="section-heading"><h2>A focused backend toolkit</h2><p>Grouped by what each tool is used for.</p></div>
            <div className="skills-grid">{skills.map(group => <article className="surface-card skill-card" key={group.title}><h3>{group.title}</h3><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div>
          </div>
        </section>

        <section className="section container" id="projects">
          <p className="section-kicker">03 / SELECTED WORK</p>
          <div className="section-heading"><h2>Projects</h2><p>Practical projects, with clear notes about their current scope.</p></div>
          <div className="projects-grid">{projects.map(project => <article className="project-card" key={project.no}>
            <div className="project-top"><span className="project-icon"><Code2 /></span><span className="number">{project.no}</span></div>
            <h3>{project.title}</h3><p className="project-subtitle">{project.subtitle}</p><p className="project-desc">{project.desc}</p>
            <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            <p className="project-note"><b>Project note:</b> {project.note}</p>
            {project.href && <a className="project-link" href={project.href} target="_blank" rel="noreferrer">View project repository <ArrowUpRight size={16} /></a>}
          </article>)}</div>
          <a className="github-banner" href={GITHUB} target="_blank" rel="noreferrer"><Github size={25} /><span><b>Explore my GitHub repositories</b><small>See the code and ongoing work behind these projects.</small></span><ArrowUpRight /></a>
        </section>

        <section className="section section-alt" id="experience">
          <div className="container experience-grid">
            <div><p className="section-kicker">04 / EXPERIENCE</p><h2>Experience</h2><article className="surface-card timeline-card"><span className="date-pill">Dec 2026 – Present</span><h3>Fellow — Learn2Earn NG</h3><p className="location"><MapPin size={15} /> Otukpo, Benue State, Nigeria</p><p>Building backend projects with Python and FastAPI, focusing on APIs, authentication and database workflows.</p></article></div>
            <div><p className="section-kicker">05 / EDUCATION</p><h2>Education</h2><article className="surface-card education-card"><GraduationCap /><div><h3>Benue State Polytechnic, Ugbokolo</h3><p>National Diploma</p></div></article><article className="surface-card education-card"><BookOpen /><div><h3>Project-led learning</h3><p>Learning through building, testing and improving practical applications.</p></div></article></div>
          </div>
        </section>

        <section className="section container" id="cv">
          <div className="section-heading"><div><p className="section-kicker">CV</p><h2>My résumé</h2></div><button className="button button-light" onClick={downloadCV}><Download size={17} /> Download CV (.txt)</button></div>
          <div className="cv-panel"><h3>Monday (Inalegwu) Efada</h3><p>Software Development Intern · Python Backend · FastAPI · REST APIs · SQL</p><div className="cv-contacts"><span><Mail size={15} /> {EMAIL}</span><span><Phone size={15} /> {PHONE}</span><span><MapPin size={15} /> Otukpo, Nigeria</span></div><p className="cv-summary">Aspiring Python Backend Developer focused on building practical software, reliable APIs and AI-powered solutions. See the selected projects above for examples of my work.</p><div className="cv-links"><a href={GITHUB} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a></div></div>
        </section>

        <section className="section container" id="contact">
          <div className="contact-panel">
            <div className="contact-intro"><div className="contact-avatar"><img src={PORTRAIT} alt="" /></div><p className="section-kicker">06 / CONTACT</p><h2>Let’s build something reliable.</h2><p>I’m interested in internship opportunities, practical projects and backend problems that software can help solve.</p>
              <div className="contact-details"><a href={"mailto:" + EMAIL}><Mail /> {EMAIL}</a><a href="tel:+2348116038228"><Phone /> {PHONE}</a><a href={GITHUB} target="_blank" rel="noreferrer"><Github /> github.com/Inansco</a><a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn profile</a></div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Send a message</h3><p>Your email application will open with your message ready to send.</p>
              <label htmlFor="name">Your name</label><input id="name" value={name} onChange={e => setName(e.target.value)} required />
              <label htmlFor="email">Your email</label><input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
              <label htmlFor="message">Message</label><textarea id="message" rows={5} value={message} onChange={e => setMessage(e.target.value)} required />
              {sent && <p className="form-status"><CheckCircle2 size={17} /> Your email app should now be open.</p>}
              <button className="button button-primary" type="submit"><Send size={16} /> Prepare email</button>
            </form>
          </div>
        </section>
      </main>

      <footer><div className="container footer-inner"><p>© {new Date().getFullYear()} Monday (Inalegwu) Efada · Learn · Build · Test · Improve</p><div><a href={GITHUB}>GitHub</a><a href={LINKEDIN}>LinkedIn</a><a href={"mailto:" + EMAIL}>Email</a></div></div></footer>
    </div>
  );
}
