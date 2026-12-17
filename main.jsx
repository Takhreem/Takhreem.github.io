
import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight, Github, Linkedin, Mail, Terminal, X, Copy,
  ExternalLink, Cpu, Code2, Database, Sparkles, FileText, Menu
} from "lucide-react";
import "./style.css";

const EMAIL = "takhreem_shaik@srmap.edu.in";

const projects = [
  {
    id: "finserve",
    name: "FinServe AI",
    type: "GENERATIVE AI · TEAM PROJECT",
    featured: "01",
    summary: "A customer-communication assistant that helps banking staff draft, review, approve and export customer messages, with Gemini-assisted writing and source-grounded information retrieval.",
    problem: "Banking communication needs to be clear, consistent and grounded in verified information. FinServe AI explores a staff-in-the-loop workflow that supports drafting while keeping review and approval with people.",
    stack: ["Python", "FastAPI", "React", "Google Gemini", "RAG"],
    architecture: [
      "React staff workspace",
      "FastAPI orchestration layer",
      "Gemini generateContent for message drafting",
      "Retrieval and validation against public HDFC information and notice data",
      "Staff review → approval → export"
    ],
    metrics: "Academic team project. No independently verified production usage or performance benchmark is claimed.",
    gallery: [
      "./finserve-1.webp",
      "./finserve-2.webp",
      "./finserve-3.webp",
      "./finserve-4.webp",
      "./finserve-5.webp",
      "./finserve-6.webp"
    ],
    galleryLabels: [
      "Staff sign-in",
      "Draft workspace",
      "Notice catalogue",
      "Review queue",
      "Message preview",
      "Readability check"
    ],
    github: "https://github.com/Takhreem/FinServe-AI",
    demo: null,
    size: "large"
  },
  {
    id: "energy",
    name: "Household Energy Analysis",
    type: "MACHINE LEARNING · TEAM PROJECT",
    featured: "02",
    summary: "Analysed more than two million household electricity readings using preprocessing, time-based analysis, regression, clustering, classification and anomaly detection.",
    problem: "Large energy-consumption datasets can hide patterns and unusual readings. The project explored several ML approaches to understand usage and identify patterns in household electricity data.",
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Google Colab"],
    architecture: [
      "Data ingestion and preprocessing",
      "Time-based feature exploration",
      "Regression for consumption prediction",
      "K-Means clustering for usage patterns",
      "Isolation Forest anomaly detection and classification experiments"
    ],
    metrics: "The team reported 59.01% accuracy for next-hour consumption-level classification. This is a project result, not a production benchmark. My documented role included report writing and project documentation.",
    gallery: [
      "./energy-1.webp",
      "./energy-2.webp",
      "./energy-3.webp",
      "./energy-4.webp",
      "./energy-5.webp",
      "./energy-6.webp",
      "./energy-7.webp",
      "./energy-8.webp",
      "./energy-9.webp",
      "./energy-10.webp",
      "./energy-11.webp",
      "./energy-12.webp"
    ],
    galleryLabels: [
      "Hourly consumption trend",
      "Average daily usage",
      "Hourly profile",
      "Daily consumption",
      "Actual vs predicted",
      "Prediction comparison",
      "Consumption over time",
      "Classification confusion matrix",
      "Feature importance",
      "Feature importance detail",
      "Model comparison",
      "Sub-metering comparison"
    ],
    github: "https://github.com/Takhreem/Household-Energy-ML",
    demo: null,
    size: "large"
  },
  {
    id: "smartfix",
    name: "SMART FIX",
    type: "WEB APPLICATION",
    featured: "03",
    summary: "A civic issue reporting application for submitting and tracking local problems, with image uploads and user, worker and admin workflows.",
    problem: "Civic complaints can be difficult to track after submission. SMART FIX brings reporting, status tracking and issue-management workflows into one local web application.",
    stack: ["Python", "Flask", "SQLite", "HTML", "CSS", "JavaScript"],
    architecture: [
      "Flask application routes and server-side logic",
      "SQLite persistence for users and issue records",
      "Citizen complaint submission with image upload",
      "Worker and admin issue-management views",
      "Status tracking through the application"
    ],
    metrics: "Locally running academic application. Portfolio evidence includes the citizen dashboard, map view and leaderboard. No public deployment or live service metrics are claimed.",
    gallery: [
      "./smartfix-1.webp",
      "./smartfix-2.webp",
      "./smartfix-3.webp",
      "./smartfix-4.webp"
    ],
    galleryLabels: [
      "Citizen dashboard and issue-report form",
      "Issue map and heatmap view",
      "Citizen leaderboard",
      "SmartFix homepage — Report. Track. Fix."
    ],
    github: "https://github.com/Takhreem/SMART-FIX",
    demo: null,
    size: "small"
  },
  {
    id: "jobats",
    name: "JobATS",
    type: "FULL-STACK DEVELOPMENT",
    featured: "04",
    summary: "A job application management system with authentication, job postings, candidate applications and application tracking.",
    problem: "Applicants and job records need a structured place to manage the application process. JobATS models core job and application workflows in a full-stack web application.",
    stack: ["Node.js", "Express.js", "MongoDB", "Mongoose"],
    architecture: [
      "Express server and MVC-style structure",
      "Mongoose models for users, jobs and applications",
      "Authentication and role-aware routes",
      "Job posting and application workflows",
      "Application status tracking"
    ],
    metrics: "Academic portfolio project. Features and scope should be understood from the repository README and source. The visual in this case study is illustrative; it is not presented as a captured live interface.",
    gallery: [
      "./jobats-1-login.jpg",
      "./jobats-2-register.jpg",
      "./jobats-3-candidate-dashboard.jpg",
      "./jobats-4-browse-jobs.jpg",
      "./jobats-5-applications.jpg",
      "./jobats-6-recruiter-listings.jpg",
      "./jobats-7-applicants.jpg"
    ],
    galleryLabels: [
      "Login screen",
      "Candidate registration",
      "Candidate dashboard",
      "Browse available jobs",
      "My applications",
      "Recruiter job listings",
      "Applicants management"
    ],
    github: "https://github.com/Takhreem/JobATS-MERN",
    demo: null,
    size: "small"
  },
  {
    id: "hospital",
    name: "Hospital Appointment Manager",
    type: "JAVA DESKTOP · TEAM PROJECT",
    featured: "05",
    summary: "A desktop application for managing patient, doctor and appointment records through a Java Swing interface and MySQL database connectivity.",
    problem: "Clinic appointment records need a consistent workflow for creating, viewing and managing appointments.",
    stack: ["Java", "Swing", "JDBC", "MySQL", "Maven"],
    architecture: [
      "Java Swing desktop interface",
      "JDBC database connectivity",
      "MySQL patient and doctor records",
      "Appointment scheduling and cancellation workflows"
    ],
    metrics: "Academic team project. The repository is the source of truth for the final implementation.",
    gallery: [
      "./hospital-1.webp",
      "./hospital-2.webp",
      "./hospital-3.webp",
      "./hospital-4.webp",
      "./hospital-5.webp"
    ],
    galleryLabels: [
      "Admin login",
      "Application dashboard",
      "Patient management",
      "Doctor management",
      "Appointment management"
    ],
    github: "https://github.com/Takhreem/Hospital-Appointment-Management-System",
    demo: null,
    size: "small"
  }
];

const terminalHelp =
  "Available commands: about · projects · skills · achievements · contact · clear";

function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState([
    {
      kind: "system",
      text: "Takhreem OS [Version 2026.12] — interactive portfolio shell."
    },
    { kind: "system", text: terminalHelp }
  ]);
  const [activeProject, setActiveProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (terminalOpen) inputRef.current?.focus();
  }, [terminalOpen]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    let response = "";

    if (cmd === "help") response = terminalHelp;
    else if (cmd === "clear") {
      setHistory([]);
      setCommand("");
      return;
    } else if (cmd === "about") {
      response =
        "Shaik Takhreem — B.Tech Computer Science & Engineering, SRM University–AP. Exploring machine learning, generative AI and software engineering.";
    } else if (cmd === "projects") {
      response =
        "Featured work: FinServe AI · Household Energy Analysis · SMART FIX · JobATS · Hospital Appointment Manager. Scroll to #projects to explore architecture notes and repositories.";
      scrollTo("projects");
    } else if (cmd === "skills") {
      response =
        "Programming: Python, C, C++, Java, JavaScript, SQL. AI/data: ML, regression, classification, clustering, anomaly detection, Generative AI, TensorFlow (basic). Frameworks: React, Node.js, Express, Flask, FastAPI. Data: MongoDB, MySQL, SQLite.";
      scrollTo("stack");
    } else if (cmd === "achievements") {
      response =
        "Medical Image Analysis research internship at SRM University–AP; Flipkart GRiD — Round 2; participation in SIH, ISRO and Astra hackathons; NPTEL Psychology, Mental Health and Well-being — 100/100.";
      scrollTo("journey");
    } else if (cmd === "contact") {
      response = `Email: ${EMAIL} · LinkedIn and GitHub links are in the contact section.`;
      scrollTo("contact");
    } else {
      response = `Command not found: ${cmd}. Type "help" to see available commands.`;
    }

    setHistory((h) => [
      ...h,
      { kind: "input", text: "> " + raw },
      { kind: "output", text: response }
    ]);
    setCommand("");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setHistory((h) => [
        ...h,
        { kind: "system", text: "Email address copied to clipboard." }
      ]);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const featured = [projects[0], projects[1], projects[4]];

  return (
    <div className="app-shell">
      <div className="grid-bg" aria-hidden="true" />
      <div className="glow glow-one" />
      <div className="glow glow-two" />

      <header className="topbar">
        <a
          className="brand"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("home");
          }}
        >
          ST<span>_</span>
        </a>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <Menu size={19} />
        </button>

        <nav className={menuOpen ? "nav-links show" : "nav-links"}>
          <a onClick={() => scrollTo("projects")}>Projects</a>
          <a onClick={() => scrollTo("journey")}>Research & activity</a>
          <a onClick={() => scrollTo("stack")}>Tech stack</a>
          <a onClick={() => scrollTo("contact")}>Contact</a>
        </nav>

        <button className="terminal-nav" onClick={() => setTerminalOpen(true)}>
          <Terminal size={15} />
          <span>Open terminal</span>
          <kbd>⌘ K</kbd>
        </button>
      </header>

      <main id="home">
        <section className="hero section-wrap">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="eyebrow">
              <span className="pulse" />
              COMPUTER SCIENCE · AI & SOFTWARE
              <span className="eyebrow-line" />
            </div>

            <h1>
              Building with
              <br />
              <em>intelligence.</em>
              <br />
              Learning by doing<span className="cyan">.</span>
            </h1>

            <p className="hero-lede">
              I'm <b>Shaik Takhreem</b>, a Computer Science undergraduate
              exploring machine learning, generative AI and practical software
              engineering.
            </p>

            <div className="hero-ctas">
              <button className="btn-primary" onClick={() => scrollTo("projects")}>
                View engineering work <ArrowUpRight size={17} />
              </button>
              <a
                className="btn-secondary"
                href="./Takhreem_Shaik_Resume.pdf"
                download
              >
                <FileText size={16} /> Download resume
              </a>
            </div>

            <div className="hero-meta">
              <span>
                <i /> OPEN TO INTERNSHIP OPPORTUNITIES
              </span>
              <span>SRM UNIVERSITY–AP · CGPA 8.65/10</span>
            </div>
          </motion.div>

          <motion.aside
            className="profile-panel"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.18, duration: 0.7 }}
          >
            <div className="panel-top">
              <span>PROFILE / 001</span>
              <span className="live-dot">● AVAILABLE</span>
            </div>

            <div className="portrait-wrap">
              <img src="./portrait.webp" alt="Shaik Takhreem" />
              <div className="portrait-overlay">
                CS UNDERGRADUATE
                <br />
                AI / ML ENTHUSIAST
              </div>
            </div>

            <div className="profile-bottom">
              <div>
                <small>FOCUS</small>
                <b>AI · ML · SOFTWARE</b>
              </div>
              <div>
                <small>LOCATION</small>
                <b>INDIA</b>
              </div>
            </div>

            <div className="corner-mark">
              ST<span>+</span>
            </div>
          </motion.aside>

          <div className="hero-bottomline">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line" />
          </div>
        </section>

        <section className="stats-strip section-wrap">
          <div className="stat">
            <span className="stat-label">EDUCATION</span>
            <b>B.Tech · CSE</b>
            <small>2024 — 2028</small>
          </div>
          <div className="stat">
            <span className="stat-label">ACADEMIC SCORE</span>
            <b>
              8.65<span className="stat-unit">/10</span>
            </b>
            <small>CGPA</small>
          </div>
          <div className="stat">
            <span className="stat-label">PROJECT PORTFOLIO</span>
            <b>05</b>
            <small>Academic & team projects</small>
          </div>
          <div className="stat stat-github">
            <span className="stat-label">GITHUB ACTIVITY</span>
            <b>Live profile ↗</b>
            <small>Stats widget placeholder — no fabricated counts</small>
          </div>
        </section>

        <section className="content-section section-wrap" id="projects">
          <SectionHead
            number="01"
            kicker="SELECTED ENGINEERING WORK"
            title={
              <>
                Projects built to
                <br />
                <em>solve real problems.</em>
              </>
            }
            note="A selection of academic and collaborative work. Open each architecture panel for a concise view of the system design and project scope."
          />

          <div className="bento-grid">
            {featured.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                index={i}
                onOpen={() => setActiveProject(p)}
              />
            ))}
          </div>

          <div className="more-projects">
            <div className="more-label">
              MORE IN THE WORKBENCH <span>02 PROJECTS</span>
            </div>

            {[projects[2], projects[3]].map((p) => (
              <div className="more-row" key={p.id}>
                <div>
                  <span>
                    {p.featured} / {p.type}
                  </span>
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                </div>
                <button onClick={() => setActiveProject(p)}>
                  Architecture <ArrowUpRight size={16} />
                </button>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${p.name} GitHub`}
                >
                  <Github size={18} />
                </a>
              </div>
            ))}
          </div>
        </section>

        <section
          className="content-section timeline-section section-wrap"
          id="journey"
        >
          <SectionHead
            number="02"
            kicker="RESEARCH & RECOGNITION"
            title={
              <>
                Curiosity beyond
                <br />
                <em>the syllabus.</em>
              </>
            }
            note="Research exposure, competitive building experiences and continued learning."
          />

          <div className="achievement-ribbon">
            <div className="achievement-tile">
              <span>RESEARCH</span>
              <b>10</b>
              <small>papers reviewed</small>
            </div>
            <div className="achievement-tile">
              <span>HACKATHONS</span>
              <b>02</b>
              <small>Round 2 advances</small>
            </div>
            <div className="achievement-tile">
              <span>NPTEL</span>
              <b>100/100</b>
              <small>Psychology, Mental Health & Well-being</small>
            </div>
          </div>

          <div className="timeline">
            <TimelineItem
              date="JUN — JUL 2026"
              tag="RESEARCH INTERNSHIP"
              title="Medical Image Analysis"
              place="SRM University–AP"
              text="Reviewed and compared 10 research papers on AI and deep-learning applications in medical image analysis. Studied U-Net, Vision Transformers, foundation models, federated learning and SAM2; summarised findings in a technical presentation."
            />
            <TimelineItem
              date="ROUND 2"
              tag="HACKATHONS"
              title="Flipkart GRiD & hackathon participation"
              text="Reached Round 2 in Flipkart GRiD. Also participated in SIH, ISRO and Astra hackathons and the Google Gemini Quiz."
            />
            <TimelineItem
              date="CAMPUS"
              tag="LEADERSHIP & COMMUNITY"
              title="Core Member · Brain and Mind Strategic Games Club"
              text="Supported the organisation of club activities, events and strategic games."
            />
            <TimelineItem
              date="CERTIFICATIONS"
              tag="CONTINUOUS LEARNING"
              title="Learning with structure"
              text="MongoDB Associate Developer · NPTEL Psychology, Mental Health and Well-being (100/100) · Coursera Object-Oriented Programming with Java · Coursera Generative AI."
            />
          </div>
        </section>

        <section className="content-section stack-section section-wrap" id="stack">
          <SectionHead
            number="03"
            kicker="TECHNICAL TOOLKIT"
            title={
              <>
                The tools behind
                <br />
                <em>the work.</em>
              </>
            }
            note="Technologies explored through coursework and projects. Proficiency varies; currently strengthening core foundations."
          />

          <div className="stack-grid">
            <StackCard
              icon={<Code2 />}
              label="01 / LANGUAGES"
              items={["Python", "C", "C++", "Java", "JavaScript", "SQL"]}
            />
            <StackCard
              icon={<Cpu />}
              label="02 / FRAMEWORKS"
              items={[
                "React",
                "Node.js",
                "Express.js",
                "Flask",
                "FastAPI",
                "TensorFlow · basic"
              ]}
            />
            <StackCard
              icon={<Database />}
              label="03 / DATA & AI"
              items={[
                "Machine Learning",
                "Regression",
                "Classification",
                "Clustering",
                "Anomaly Detection",
                "Generative AI",
                "Pandas",
                "NumPy",
                "Scikit-learn"
              ]}
            />
            <StackCard
              icon={<Sparkles />}
              label="04 / TOOLS & DATABASES"
              items={[
                "MongoDB",
                "MySQL",
                "SQLite",
                "Git & GitHub",
                "VS Code",
                "Google Colab",
                "Postman"
              ]}
            />
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-card">
            <div className="eyebrow">04 / CONTACT</div>
            <h2>
              Have a challenge
              <br />
              worth <em>building for?</em>
            </h2>
            <p>
              I'm looking for internship opportunities and collaborative teams
              where I can learn, contribute and grow as an engineer.
            </p>
            <div className="contact-actions">
              <button className="btn-primary" onClick={copyEmail}>
                <Copy size={16} /> Copy email
              </button>
              <a href={`mailto:${EMAIL}`} className="btn-secondary">
                <Mail size={16} /> Send an email
              </a>
            </div>
            <div className="contact-socials">
              <a
                href="https://github.com/Takhreem"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={17} /> GitHub <ArrowUpRight size={13} />
              </a>
              <a
                href="https://www.linkedin.com/in/takhreem-shaik-09875a33b/"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          <div className="contact-aside">
            <span className="big-bracket">[</span>
            <span>
              LET'S
              <br />
              CONNECT
            </span>
            <span className="big-bracket">]</span>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home">
          ST<span>_</span>
        </a>
        <span>
          © {new Date().getFullYear()} SHAIK TAKHREEM · DESIGNED TO KEEP BUILDING
        </span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>

      <AnimatePresence>
        {terminalOpen && (
          <motion.div
            className="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setTerminalOpen(false);
            }}
          >
            <motion.div
              className="terminal-window"
              initial={{ y: 25, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 15, scale: 0.98 }}
            >
              <div className="terminal-title">
                <div className="traffic">
                  <i />
                  <i />
                  <i />
                </div>
                <span>
                  <Terminal size={14} /> takhreem@portfolio:~
                </span>
                <button
                  onClick={() => setTerminalOpen(false)}
                  aria-label="Close terminal"
                >
                  <X size={17} />
                </button>
              </div>

              <div
                className="terminal-body"
                onClick={() => inputRef.current?.focus()}
              >
                <div className="terminal-welcome">
                  Welcome to Takhreem's interactive portfolio.
                  <br />
                  Type <b>help</b> to explore available commands.
                </div>

                {history.map((h, i) => (
                  <div className={`term-line ${h.kind}`} key={i}>
                    {h.text}
                  </div>
                ))}

                <form
                  className="term-input"
                  onSubmit={(e) => {
                    e.preventDefault();
                    runCommand(command);
                  }}
                >
                  <span>visitor@takhreem:~$</span>
                  <input
                    ref={inputRef}
                    value={command}
                    onChange={(e) => setCommand(e.target.value)}
                    placeholder="type a command..."
                    autoComplete="off"
                  />
                  <button>ENTER</button>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeProject && (
          <ArchitectureModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function SectionHead({ number, kicker, title, note }) {
  return (
    <div className="section-heading">
      <div className="section-kicker">
        <span>{number}</span>
        {kicker}
      </div>
      <div className="heading-row">
        <h2>{title}</h2>
        <p>{note}</p>
      </div>
    </div>
  );
}

function ProjectCard({ project, index, onOpen }) {
  return (
    <motion.article
      className={`project-card card-${index + 1}`}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
    >
      <div className="card-top">
        <span>
          {project.featured} / {project.type}
        </span>
        <span className="card-status">CASE STUDY</span>
      </div>

      <div className="card-visual">
        {project.gallery?.length ? (
          <>
            <img
              className="project-cover"
              src={project.gallery[0]}
              alt={`${project.name} original project screenshot`}
            />
            <span className="visual-stamp">
              PROJECT SCREENSHOTS · {project.gallery.length} FRAMES
            </span>
          </>
        ) : (
          <div className={`visual-art art-${index + 1}`}>
            <div className="art-grid" />
            <div className="art-orbit orbit-a" />
            <div className="art-orbit orbit-b" />
            <div className="art-core">
              {index === 0 ? "AI" : index === 1 ? "ML" : "SYS"}
            </div>
            <span className="art-caption">SYSTEM OVERVIEW</span>
          </div>
        )}
      </div>

      <h3>{project.name}</h3>
      <p>{project.summary}</p>

      <div className="badges">
        {project.stack.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>

      <div className="card-actions">
        <button onClick={onOpen}>
          Architecture & metrics <ArrowUpRight size={15} />
        </button>
        <a href={project.github} target="_blank" rel="noreferrer">
          <Github size={16} /> Repository
        </a>
      </div>
    </motion.article>
  );
}

function ArchitectureModal({ project, onClose }) {
  const [activeImage, setActiveImage] = useState(0);

  return (
    <motion.div
      className="overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        className="architecture-modal"
        initial={{ y: 25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
      >
        <div className="modal-head">
          <div>
            <span>{project.featured} / PROJECT DEEP DIVE</span>
            <h3>{project.name}</h3>
          </div>
          <button onClick={onClose} aria-label="Close project">
            <X />
          </button>
        </div>

        <p className="modal-problem">{project.problem}</p>

        {project.gallery?.length > 0 && (
          <>
            <div className="modal-label">
              ORIGINAL PROJECT EVIDENCE · {project.gallery.length} SCREENSHOTS
            </div>

            <div className="gallery-main">
              <img
                src={project.gallery[activeImage]}
                alt={`${project.name}: ${
                  project.galleryLabels?.[activeImage] || "project screenshot"
                }`}
              />
              <span>
                {String(activeImage + 1).padStart(2, "0")} /{" "}
                {String(project.gallery.length).padStart(2, "0")} ·{" "}
                {project.galleryLabels?.[activeImage] || "Project screenshot"}
              </span>
            </div>

            <div className="gallery-thumbs">
              {project.gallery.map((src, i) => (
                <button
                  className={activeImage === i ? "active" : ""}
                  key={src}
                  onClick={() => setActiveImage(i)}
                  aria-label={`Show screenshot ${i + 1}`}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          </>
        )}

        <div className="modal-label">SYSTEM FLOW</div>

        <div className="architecture-flow">
          {project.architecture.map((step, i) => (
            <React.Fragment key={step}>
              <div className="flow-node">
                <span>0{i + 1}</span>
                {step}
              </div>
              {i < project.architecture.length - 1 && (
                <div className="flow-arrow">↓</div>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="modal-label">TECH STACK</div>

        <div className="badges">
          {project.stack.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>

        <div className="metrics-box">
          <span>METRICS / SCOPE NOTES</span>
          <p>{project.metrics}</p>
        </div>

        <a
          className="modal-repo"
          href={project.github}
          target="_blank"
          rel="noreferrer"
        >
          <Github size={16} /> Open GitHub repository <ExternalLink size={14} />
        </a>
      </motion.div>
    </motion.div>
  );
}

function TimelineItem({ date, tag, title, place, text }) {
  return (
    <motion.div
      className="timeline-item"
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
    >
      <div className="timeline-date">{date}</div>
      <div className="timeline-marker" />
      <div className="timeline-content">
        <span>{tag}</span>
        <h3>{title}</h3>
        {place && <b>{place}</b>}
        <p>{text}</p>
      </div>
    </motion.div>
  );
}

function StackCard({ icon, label, items }) {
  return (
    <div className="stack-card">
      <div className="stack-card-head">
        {icon}
        <span>{label}</span>
      </div>
      <div className="stack-pills">
        {items.map((i) => (
          <span key={i}>{i}</span>
        ))}
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
