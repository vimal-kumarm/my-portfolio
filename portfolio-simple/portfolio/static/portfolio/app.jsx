const { useState, useEffect } = React;

function useTyped(words) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    let w = 0, n = words[0].length, erasing = true, t;
    const tick = () => {
      n += erasing ? -1 : 1;
      if (erasing && n <= 0) { erasing = false; w = (w + 1) % words.length; n = 0; }
      if (!erasing && n >= words[w].length) { setText(words[w]); erasing = true; t = setTimeout(tick, 1400); return; }
      setText(words[w].slice(0, n));
      t = setTimeout(tick, erasing ? 35 : 70);
    };
    t = setTimeout(tick, 1400);
    return () => clearTimeout(t);
  }, []);
  return text;
}

const Head = ({ title, tag }) => (
  <div className="head"><div><h2><span className="slash">/</span>{title}</h2><small>{tag}</small></div></div>
);
const Ext = ({ href, className, children }) =>
  href ? <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a> : null;

function Header({ name, theme, toggle }) {
  const links = ["about", "skills", "projects", "experience", "certificates", "contact"];
  return (
    <header className="top">
      <nav className="navbar"><div className="container-xl nav-in d-flex align-items-center justify-content-between">
        <a className="navbar-brand logo" href="#home">&lt;{name.split(" ")[0].toLowerCase()}<span>/&gt;</span></a>
        <div className="d-flex align-items-center gap-3">
          {links.map(l => <a key={l} className="nav-link d-none d-lg-block" href={"#" + l}>{l[0].toUpperCase() + l.slice(1)}</a>)}
          <button className="theme" onClick={toggle} aria-label="Switch theme">{theme === "dark" ? "☀" : "☾"}</button>
        </div>
      </div></nav>
    </header>
  );
}

function Hero({ d }) {
  const role = useTyped(d.roles);
  const entries = Object.entries(d.console);
  const val = v => Array.isArray(v) ? "[" + v.map(x => JSON.stringify(x)).join(", ") + "]" : JSON.stringify(v);
  return (
    <section id="home" className="hero"><div className="container-xl pos"><div className="row g-5 align-items-center">
      <div className="col-lg-6">
        <div className="avatar"><img src={window.PHOTO} alt={d.name} width="112" height="112" /><i className="avatar-dot" /></div>
        <p className="eyebrow mt-3"><i className="pulse" />{d.availability}</p>
        <h1>Hi, I'm <em>{d.name}</em></h1>
        <p className="typed"><span className="prompt">&gt;</span> {role}<span className="caret" /></p>
        <p className="lede">{d.lede}</p>
        <div className="d-flex flex-wrap gap-2 mt-4">
          <a className="btn btn-accent" href="#projects">View My Projects</a>
          <Ext className="btn btn-ghost" href={d.github}>GitHub</Ext>
          <Ext className="btn btn-ghost" href={d.linkedin}>LinkedIn</Ext>
          <a className="btn btn-ghost" href="#contact">Contact Me</a>
        </div>
      </div>
      <div className="col-lg-6"><div className="console">
        <div className="console-bar"><span className="dots"><i /><i /><i /></span><span className="path">curl -s /api/portfolio/</span><span className="status">200 OK</span></div>
        <pre className="wrap">{"{\n"}{entries.map(([k, v], i) => <span className="json-line" key={k}><span className="k">"{k}"</span>: <span className={typeof v === "string" ? "s" : "b"}>{val(v)}</span>{i < entries.length - 1 && ","}</span>)}{"}"}</pre>
        <div className="console-foot"><span>application/json</span><span>Python · REST · React</span></div>
      </div></div>
    </div></div></section>
  );
}

const About = ({ d }) => (
  <section id="about"><div className="container-xl">
    <Head title="about" tag="WHO I AM" />
    <div className="row g-5">
      <div className="col-md-5 col-lg-4"><figure className="photo"><img src={window.PHOTO} alt={d.name} />
        <figcaption><b>{d.name}</b><span>{d.title}</span></figcaption></figure></div>
      <div className="col-md-7 col-lg-8">
        {d.about.map(t => <p className="body-lg" key={t}>{t}</p>)}
        <dl className="facts mt-4">{d.facts.map(f => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
      </div>
    </div>
    <div className="row g-3 mt-4">{d.stats.map(s => (
      <div className="col-6 col-lg-3" key={s.label}><div className="stat"><b>{s.value.toFixed(s.decimals)}{s.suffix}</b><span>{s.label}</span></div></div>
    ))}</div>
  </div></section>
);

const Skills = ({ d }) => (
  <section id="skills"><div className="container-xl">
    <Head title="skills" tag="TOOLS I BUILD WITH" />
    <div className="row g-3">{d.skills.map(g => (
      <div className="col-md-6 col-xl-4" key={g.name}><div className="skillbox"><h3>{g.name}</h3>
        <div className="chips">{g.items.map(s => <span key={s.name} className={"chip" + (s.hot ? " hot" : "")}>{s.name}</span>)}</div></div></div>
    ))}</div>
  </div></section>
);

function CallFlow({ steps }) {
  const [now, setNow] = useState(0);
  useEffect(() => { const t = setInterval(() => setNow(n => (n + 1) % steps.length), 1500); return () => clearInterval(t); }, []);
  return (
    <ol className="steps">{steps.map((s, i) => (
      <li key={s.title} className={i === now ? "live" : i < now ? "done" : ""}>
        <span className="node">{s.code}</span><div><b>{s.title}</b><span>{s.text}</span></div>
      </li>
    ))}</ol>
  );
}

function Projects({ d }) {
  const [filter, setFilter] = useState("All");
  const count = {};
  d.projects.forEach(p => p.tech.forEach(t => count[t] = (count[t] || 0) + 1));
  const filters = ["All", ...Object.keys(count).filter(t => count[t] > 1)];
  const shown = d.projects.filter(p => filter === "All" || p.tech.includes(filter));
  return (
    <section id="projects"><div className="container-xl">
      <Head title="projects" tag="PROOF OF WORK" />
      <div className="filters">{filters.map(f => <button key={f} className={"chip" + (filter === f ? " hot" : "")} onClick={() => setFilter(f)}>{f}</button>)}</div>
      {shown.filter(p => p.featured).map(p => (
        <article className="feature row g-0" key={p.title}>
          <div className="col-lg-7 fbody">
            <p className="tag">Featured project</p><h3>{p.title}</h3><p className="desc">{p.description}</p>
            <p className="result">{p.metrics.map((m, i) => <span className="metric" key={m.label}>{i > 0 && " · "}<b>{m.value}</b> {m.label}</span>)}</p>
            <ul className="feats">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
            <div className="stack">{p.tech.map(t => <span key={t}>{t}</span>)}</div>
            <div className="d-flex gap-2 mt-4"><Ext className="btn btn-accent" href={p.link}>View on GitHub</Ext><a className="btn btn-line" href="#contact">Ask for a demo</a></div>
          </div>
          <div className="col-lg-5 fflow"><h4>How one call flows</h4><CallFlow steps={p.flow} /></div>
        </article>
      ))}
      <div className="row g-3 mt-1">{shown.filter(p => !p.featured).map(p => (
        <div className="col-lg-4" key={p.title}><article className="pcard">
          <p className="tag">{p.category}</p><h3>{p.title}</h3><p className="pdesc">{p.description}</p>
          <div className="stack">{p.tech.map(t => <span key={t}>{t}</span>)}</div>
          <Ext className="more" href={p.link}>Source on GitHub →</Ext>
        </article></div>
      ))}</div>
    </div></section>
  );
}

const Experience = ({ d }) => (
  <section id="experience"><div className="container-xl">
    <Head title="experience" tag="INTERNSHIP AND EDUCATION" />
    <div className="row g-4">
      <div className="col-lg-7">{d.experience.map(e => (
        <article className="panel h-100" key={e.role}><h3>{e.role}</h3>
          <p className="meta"><span>{e.company}</span><span>{e.duration}</span></p>
          <ul>{e.points.map(p => <li key={p}>{p}</li>)}</ul></article>
      ))}</div>
      <div className="col-lg-5"><article className="panel h-100"><h3>Education</h3><div className="edu mt-3">
        {d.education.map(e => <div key={e.title}><span>{e.title}{e.institution && <small className="d-block">{e.institution}</small>}</span><b>{e.score}</b></div>)}
      </div></article></div>
    </div>
  </div></section>
);

const Certificates = ({ d }) => (
  <section id="certificates"><div className="container-xl">
    <Head title="certificates" tag="VERIFIED LEARNING" />
    <div className="row g-3">{d.certificates.map(c => (
      <div className="col-md-6 col-lg-4" key={c.name}><article className="cert"><span className="seal">✓</span>
        <h3>{c.name}</h3><p className="meta"><span>{c.provider}</span>{c.issued && <span>{c.issued}</span>}</p>
        <Ext href={c.url}>View certificate →</Ext></article></div>
    ))}</div>
    <Ext className="btn btn-line mt-4" href={d.credly}>View all on Credly</Ext>
  </section>
);

function Contact({ d }) {
  const [copied, setCopied] = useState("");
  const copy = (text, key) => navigator.clipboard.writeText(text).then(() => { setCopied(key); setTimeout(() => setCopied(""), 1500); });
  return (
    <section id="contact" className="contact"><div className="container-xl">
      <h2 className="big">{d.contact_heading}</h2><p className="sub">{d.contact_text}</p>
      {[["email", d.email], ["phone", d.phone]].map(([k, v]) => (
        <div className="d-flex flex-wrap gap-2 align-items-center mt-3" key={k}><code>{v}</code>
          <button className="btn btn-line" onClick={() => copy(v, k)}>{copied === k ? "Copied" : "Copy " + k}</button></div>
      ))}
      <div className="d-flex flex-wrap gap-2 mt-4">
        <a className="btn btn-accent" href={"mailto:" + d.email}>Send an email</a>
        <Ext className="btn btn-ghost" href={d.linkedin}>LinkedIn</Ext><Ext className="btn btn-ghost" href={d.github}>GitHub</Ext>
      </div>
    </div></section>
  );
}

function App() {
  const [data, setData] = useState(null);
  const [theme, setTheme] = useState(() => matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  useEffect(() => { fetch("/api/portfolio/").then(r => r.json()).then(setData); }, []);
  useEffect(() => { document.documentElement.dataset.theme = theme; document.documentElement.dataset.bsTheme = theme; }, [theme]);
  if (!data) return <div className="status-screen">Loading…</div>;
  return (
    <>
      <Header name={data.name} theme={theme} toggle={() => setTheme(theme === "dark" ? "light" : "dark")} />
      <main><Hero d={data} /><About d={data} /><Skills d={data} /><Projects d={data} /><Experience d={data} /><Certificates d={data} /><Contact d={data} /></main>
      <footer><div className="container-xl">© {new Date().getFullYear()} {data.name}</div></footer>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
