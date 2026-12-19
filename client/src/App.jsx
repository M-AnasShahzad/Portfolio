import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Instagram, Mail, MapPin, Menu, X } from 'lucide-react';
import { profile, skills, projects, timeline, services } from './data.js';

const BASE = import.meta.env.BASE_URL;
const API = import.meta.env.VITE_API_URL || '';
const NAV = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
const ICONS = { GitHub: Github, LinkedIn: Linkedin, Instagram };
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const touch = () => window.matchMedia('(hover: none)').matches;

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      { threshold: 0.15 }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

function Preloader({ done }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setN((v) => (v >= 100 ? 100 : v + 4)), 40);
    return () => clearInterval(t);
  }, []);
  useEffect(() => { if (n >= 100) { const t = setTimeout(done, 350); return () => clearTimeout(t); } }, [n, done]);
  return (
    <div className="preloader" aria-hidden="true">
      <div className="mono">AS</div>
      <div className="count">{n}%</div>
      <div className="bar"><span style={{ width: n + '%' }} /></div>
    </div>
  );
}

function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    if (touch() || reduced()) return;
    const el = ref.current; let x = 0, y = 0, cx = 0, cy = 0, raf;
    const move = (e) => { x = e.clientX; y = e.clientY; el.classList.toggle('big', !!e.target.closest('a,button,input,textarea,select,.hoverable')); };
    const loop = () => { cx += (x - cx) * 0.18; cy += (y - cy) * 0.18; el.style.transform = `translate(${cx}px,${cy}px)`; raf = requestAnimationFrame(loop); };
    window.addEventListener('mousemove', move); loop(); el.style.opacity = 1;
    return () => { window.removeEventListener('mousemove', move); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} className="cursor" aria-hidden="true" />;
}

function Magnetic({ as: Tag = 'a', children, ...p }) {
  const ref = useRef(null);
  const mv = (e) => {
    if (touch() || reduced()) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
  };
  return <Tag ref={ref} onMouseMove={mv} onMouseLeave={() => (ref.current.style.transform = '')} {...p} className={'btn ' + (p.className || '')}>{children}</Tag>;
}

function Nav({ active }) {
  const [open, setOpen] = useState(false);
  return (
    <nav className="nav" aria-label="Primary">
      <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X size={18} /> : <Menu size={18} />}</button>
      <ul className={open ? 'open' : ''}>
        {NAV.map((id) => (
          <li key={id}><a href={'#' + id} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>{id}</a></li>
        ))}
      </ul>
    </nav>
  );
}

function Hero() {
  const stage = useRef(null);
  const onMove = (e) => {
    if (reduced() || touch()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    stage.current.style.transform = `translate(${px * -18}px,${py * -12}px) scale(1.04)`;
  };
  return (
    <header id="home" className="hero" onMouseMove={onMove}>
      <div className="hero-media">
        <div ref={stage} className="stage">
          <video src={BASE + "media/hero.webm"} poster={BASE + "media/hero-poster.jpg"} autoPlay loop muted playsInline preload="auto" aria-label="Animated portrait of Anas Shahzad" />
        </div>
        <div className="vignette" />
      </div>
      <div className="hero-copy">
        <p className="mono-label">Hello, I'm</p>
        <h1><span>Anas</span><span className="outline">Shahzad</span></h1>
        <p className="role">{profile.title}</p>
        <p className="tag">I create digital experiences that matter.</p>
        <p className="intro">{profile.bio}</p>
        <div className="cta">
          <Magnetic href="#projects">View my work <ArrowUpRight size={16} /></Magnetic>
          <Magnetic href="#contact" className="ghost">Let's talk</Magnetic>
        </div>
        <p className="status"><i /> Open to opportunities · {profile.location}</p>
      </div>
      <a href="#about" className="scroll" aria-label="Scroll down"><ArrowDownRight size={16} /> Scroll</a>
    </header>
  );
}

function About() {
  return (
    <section id="about" className="sec about">
      <h2 className="reveal big-title">About<br />me</h2>
      <div className="about-grid">
        <img className="reveal portrait" src={BASE + "media/portrait.jpg"} alt="Portrait of Anas Shahzad" loading="lazy" />
        <div className="reveal">
          <p className="lead">{profile.bio}</p>
          <p className="muted">Based in {profile.location}. Currently studying Computer Science at Virtual University (2024 – 2028) while working full-stack.</p>
          <p className="muted">Add your philosophy, interests and personality here — in <code>src/data.js</code> or directly in <code>About.jsx</code>.</p>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="sec">
      <h2 className="reveal big-title">Skills</h2>
      <div className="skill-grid">
        {skills.map((g) => (
          <div key={g.group} className="reveal skill-card hoverable">
            <h3>{g.group}</h3>
            <div className="chips">{g.items.map((s) => <span key={s}>{s}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Tilt({ children, className }) {
  const ref = useRef(null);
  const mv = (e) => {
    if (touch() || reduced()) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  };
  return <div ref={ref} className={className} onMouseMove={mv} onMouseLeave={() => (ref.current.style.transform = '')}>{children}</div>;
}

function Projects() {
  return (
    <section id="projects" className="sec">
      <h2 className="reveal big-title">Selected<br />work</h2>
      <div className="proj-list">
        {projects.map((p, i) => (
          <Tilt key={p.title} className={'reveal proj hoverable' + (p.placeholder ? ' dim' : '')}>
            <span className="idx">0{i + 1}</span>
            <p className="mono-label">{p.category}</p>
            <h3>{p.title}</h3>
            <p className="muted">{p.description}</p>
            <div className="chips">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
            <div className="links">
              {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live project <ArrowUpRight size={14} /></a>}
              {p.code && <a href={p.code} target="_blank" rel="noreferrer">Source code <ArrowUpRight size={14} /></a>}
            </div>
          </Tilt>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="sec">
      <h2 className="reveal big-title">Journey</h2>
      <ol className="timeline">
        {timeline.map((t) => (
          <li key={t.what} className="reveal">
            <span className="when">{t.when}</span>
            <h3>{t.what}</h3>
            <p className="mono-label">{t.where} · {t.type}</p>
            {t.points && <ul>{t.points.map((p) => <li key={p}>{p}</li>)}</ul>}
          </li>
        ))}
      </ol>
    </section>
  );
}

// Signature section: an "AS" monogram built from particles that scatter away from the cursor.
function Beyond() {
  const cv = useRef(null);
  useEffect(() => {
    const c = cv.current, ctx = c.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const small = window.innerWidth < 700;
    let W, H, pts = [], mouse = { x: -999, y: -999 }, raf, vis = true;
    const build = () => {
      W = c.clientWidth; H = c.clientHeight; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const o = document.createElement('canvas'); o.width = W; o.height = H; const g = o.getContext('2d');
      g.fillStyle = '#fff'; g.font = `700 ${Math.min(W * 0.5, 320)}px "Space Grotesk", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('AS', W / 2, H / 2);
      const d = g.getImageData(0, 0, W, H).data, step = small ? 8 : 6; pts = [];
      for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) if (d[(y * W + x) * 4 + 3] > 128) pts.push({ hx: x, hy: y, x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0 });
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (const p of pts) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 9000) { const f = (1 - d2 / 9000) * 3; p.vx += (dx / Math.sqrt(d2 + 1)) * f; p.vy += (dy / Math.sqrt(d2 + 1)) * f; }
        p.vx += (p.hx - p.x) * 0.04; p.vy += (p.hy - p.y) * 0.04; p.vx *= 0.86; p.vy *= 0.86; p.x += p.vx; p.y += p.vy;
        ctx.fillStyle = '#b6ff3c'; ctx.fillRect(p.x, p.y, 2, 2);
      }
      if (vis) raf = requestAnimationFrame(draw);
    };
    const mv = (e) => { const r = c.getBoundingClientRect(); const t = e.touches ? e.touches[0] : e; mouse = { x: t.clientX - r.left, y: t.clientY - r.top }; };
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; cancelAnimationFrame(raf); if (vis) draw(); });
    build(); io.observe(c); window.addEventListener('resize', build);
    c.addEventListener('mousemove', mv); c.addEventListener('touchmove', mv, { passive: true });
    if (reduced()) { pts.forEach((p) => { p.x = p.hx; p.y = p.hy; }); }
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', build); };
  }, []);
  return (
    <section className="sec beyond" aria-label="Beyond the screen">
      <p className="mono-label reveal">Beyond the screen</p>
      <canvas ref={cv} role="img" aria-label="Interactive particle monogram AS" />
      <p className="muted center">Move your cursor through it. Everything returns to form.</p>
    </section>
  );
}

function Services() {
  return (
    <section className="sec">
      <h2 className="reveal big-title">What I<br />do</h2>
      <div className="skill-grid">
        {services.map((s) => (
          <div key={s.title} className="reveal skill-card hoverable">
            <h3>{s.title}</h3><p className="muted">{s.text}</p>
            <div className="chips">{s.caps.map((c) => <span key={c}>{c}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="sec">
      <h2 className="reveal big-title">Kind<br />words</h2>
      <blockquote className="reveal placeholder">
        Placeholder — add real testimonials to <code>src/data.js</code>. None are invented here.
      </blockquote>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', type: 'Web application', message: '', website: '' });
  const [state, setState] = useState({ s: 'idle', msg: '' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setState({ s: 'loading', msg: '' });
    try {
      const r = await fetch(API + "/api/contact", { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || 'Something went wrong.');
      setState({ s: 'ok', msg: 'Thank you — your message has been sent.' });
      setForm({ name: '', email: '', type: 'Web application', message: '', website: '' });
    } catch (err) {
      setState({ s: 'err', msg: err.message === 'Failed to fetch' ? 'Cannot reach the server. Is it running?' : err.message });
    }
  };
  return (
    <section id="contact" className="sec contact">
      <h2 className="reveal big-title">Have something<br />amazing in mind?</h2>
      <div className="contact-grid">
        <form onSubmit={submit} className="reveal" noValidate>
          <label>Name<input required value={form.name} onChange={set('name')} autoComplete="name" /></label>
          <label>Email<input type="email" required value={form.email} onChange={set('email')} autoComplete="email" /></label>
          <label>Project type
            <select value={form.type} onChange={set('type')}>
              {['Web application', 'Website', 'API / Backend', 'Other'].map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
          <label>Message<textarea required rows="5" value={form.message} onChange={set('message')} /></label>
          <input className="hp" tabIndex="-1" autoComplete="off" aria-hidden="true" value={form.website} onChange={set('website')} />
          <Magnetic as="button" type="submit" disabled={state.s === 'loading'}>{state.s === 'loading' ? 'Sending…' : 'Send message'} <ArrowUpRight size={16} /></Magnetic>
          <p role="status" className={'feedback ' + state.s}>{state.msg}</p>
        </form>
        <div className="reveal info">
          <a href={'mailto:' + profile.email}><Mail size={16} /> {profile.email}</a>
          <p><MapPin size={16} /> {profile.location}</p>
          <div className="socials">
            {Object.entries(profile.socials).filter(([, u]) => u).map(([k, u]) => {
              const I = ICONS[k]; return <a key={k} href={u} target="_blank" rel="noreferrer" aria-label={k}><I size={18} /></a>;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <span className="pulse">● Built with MongoDB · Express · React · Node</span>
      <a href="#home">Back to top ↑</a>
    </footer>
  );
}

export default function App() {
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState('home');
  useReveal();
  useEffect(() => {
    document.body.style.overflow = ready ? '' : 'hidden';
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    NAV.forEach((id) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => io.disconnect();
  }, [ready]);
  return (
    <>
      {!ready && <Preloader done={() => setReady(true)} />}
      <Cursor />
      <Nav active={active} />
      <main className={ready ? 'ready' : ''}>
        <Hero /><About /><Skills /><Projects /><Experience /><Beyond /><Services /><Testimonials /><Contact />
      </main>
      <Footer />
    </>
  );
}
