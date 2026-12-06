import { useEffect, useRef, useState } from "react";

const EMAIL = "Carldenver24@gmail.com"; // TODO: put your real email here

const PROJECTS = [
  { name: "PetCare+", type: "mobile", tags: ["Flutter", "Dart", "Group project"],
    blurb: "A Flutter app for a veterinary clinic, built as a two-person group project for my App Development course.",
    more: "Covers the core screens a clinic’s pet owners need. We split the work between two members, from layout to logic." },
  { name: "My Personal Quote Collection", type: "mobile", tags: ["Flutter", "Dart", "Class activity"],
    blurb: "A small Flutter app for saving and browsing quotes you like.",
    more: "Built for Activity 8. It was my practice ground for Flutter widgets, lists, and app state." },
  { name: "Utilities App", type: "desktop", tags: ["Python", "Tkinter", "Database"],
    blurb: "A Python desktop app with a login screen and a URL shortener, built for my SIA 2 lab final term.",
    more: "Group project split into separate modules for the interface, the database, and the URL shortener logic." },
];

const SKILLS = [
  { name: "Flutter & Dart", note: "Mobile apps", level: 65 },
  { name: "Python", note: "Desktop apps, databases", level: 70 },
  { name: "HTML & CSS", note: "Web pages", level: 75 },
  { name: "Cybersecurity", note: "Penetration testing basics", level: 40 },
  { name: "Remote work", note: "Virtual Assistance, Communication", level: 85 },
];

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("portfolio-theme"); } catch { return null; }
  });
  useEffect(() => {
    if (theme) {
      document.documentElement.setAttribute("data-theme", theme);
      try { localStorage.setItem("portfolio-theme", theme); } catch {}
    }
  }, [theme]);
  const toggle = () => {
    const cur = theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setTheme(cur === "dark" ? "light" : "dark");
  };
  return toggle;
}

function IdCard() {
  const ref = useRef(null);
  const reduce = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const move = (e) => {
    if (reduce) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 16}deg)`;
  };
  return (
    <div className="scene">
      <div className="card" ref={ref} onPointerMove={move}
           onPointerLeave={() => (ref.current.style.transform = "")}
           aria-label="Student card for Carl Denver M. Enao">
        <div className="top"><span>Student profile</span><span>IT</span></div>
        <div className="body">
          <div className="avatar" aria-hidden="true">CE</div>
          <h2>Carl Denver M. Enao</h2>
          <dl>
            <dt>Program</dt><dd>Information Technology</dd>
            <dt>Year</dt><dd>3rd year</dd>
            <dt>Focus</dt><dd>Apps &amp; cybersecurity</dd>
            <dt>Work</dt><dd>Virtual assistant</dd>
          </dl>
        </div>
        <div className="stripe" />
      </div>
    </div>
  );
}

function Project({ p }) {
  const [open, setOpen] = useState(false);
  return (
    <article className={"proj" + (open ? " open" : "")}>
      <h3>{p.name}</h3>
      <p>{p.blurb}</p>
      <div className="tags">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
      <div className="more">{p.more}</div>
      <button className="toggle" type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Hide details" : "Show details"}
      </button>
    </article>
  );
}

function Skills() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return setOn(true);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div className="skills" ref={ref}>
      {SKILLS.map((s, i) => (
        <div className={"skill" + (on ? " on" : "")} key={s.name}>
          <h3>{s.name}</h3><p>{s.note}</p>
          <div className="meter"><i style={{ "--w": s.level + "%", transitionDelay: i * 120 + "ms" }} /></div>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const toggleTheme = useTheme();
  const [filter, setFilter] = useState("all");
  const [toast, setToast] = useState("");

  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setToast("Email copied."); }
    catch { setToast("Copy failed. Select the email and copy it."); }
  };

  return (
    <>
      <header className="nav"><div className="wrap">
        <a className="logo" href="#top">Carl Enao</a>
        <a className="l" href="#about">About</a>
        <a className="l" href="#projects">Projects</a>
        <a className="l" href="#skills">Skills</a>
        <a className="l" href="#contact">Contact</a>
        <button className="icon-btn" type="button" onClick={toggleTheme} aria-label="Switch light or dark theme">Theme</button>
      </div></header>

      <main id="top" className="wrap">
        <div className="hero">
          <div>
            <h1>Carl Denver M. Enao</h1>
            <p className="lead">Third-year Information Technology student who builds mobile and desktop apps, and is learning how to break and secure them. I also work remotely as a home-based virtual assistant.</p>
            <div className="btns"><a className="btn p" href="#projects">See my projects</a><a className="btn" href="#contact">Get in touch</a></div>
          </div>
          <IdCard />
        </div>

        <section id="about">
          <h2 className="t">About me</h2>
          <p className="sub">I learn by building things, then improving them.</p>
          <div className="about">
            <div>
              <p>I’m an Information Technology student working toward a career in software development and security. In class I’ve built a Flutter mobile app and a Python desktop utilities app, mostly in small teams.</p>
              <p>Outside school I work as a home-based virtual assistant, so I’m used to managing my own time, communicating clearly, and delivering on deadlines. I’m also teaching myself the basics of penetration testing.</p>
            </div>
            <div className="facts">
              <p><strong>Studying:</strong> BS Information Technology, 3rd year</p>
              <p><strong>Working as:</strong> Home-based virtual assistant</p>
              <p><strong>Learning:</strong> Flutter, Python, web development, penetration testing</p>
              <p><strong>Languages:</strong> English and Filipino</p>
            </div>
          </div>
        </section>

        <section id="projects">
          <h2 className="t">Projects</h2>
          <p className="sub">School projects I’ve built. Filter by type, and open a card for details.</p>
          <div className="chips" role="group" aria-label="Filter projects">
            {["all", "mobile", "desktop"].map((f) => (
              <button key={f} type="button" className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {f[0].toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <div className="grid">
            {PROJECTS.filter((p) => filter === "all" || p.type === filter).map((p) => <Project p={p} key={p.name} />)}
          </div>
        </section>

        <section id="skills">
          <h2 className="t">Skills</h2>
          <p className="sub">Where I am today. The bars show how comfortable I feel, not a test score.</p>
          <Skills />
        </section>

        <section id="contact" className="contact">
          <h2 className="t">Let’s work together</h2>
          <p className="sub">Open to internships, class collaborations, and freelance work.</p>
          <button className="mail" type="button" onClick={copy}>{EMAIL} <span>Copy</span></button>
          <div className="toast" role="status">{toast}</div>
        </section>
      </main>
      <footer>© {new Date().getFullYear()} Carl Denver M. Enao</footer>
    </>
  );
}
