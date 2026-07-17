import { useEffect, useRef, useState } from 'react';
import { Activity, ArrowDown, ArrowLeft, ArrowUpRight, BrainCircuit, Check, Copy, Cpu, Eye, EyeOff, FileDown, Mail, Menu, Pause, Play, Radio, Search, ShieldAlert, ShieldCheck, X } from 'lucide-react';
import { FaGithub as Github, FaLinkedinIn as Linkedin } from 'react-icons/fa';
import './App.css';

const projects = [
  {
    number: '01', title: 'CampusTrade', subtitle: 'Secure student marketplace',
    description: 'A peer-to-peer marketplace built with identity security at its core: .edu-only registration, JWT authentication, bcrypt hashing, rate limiting, security headers, audit logs, and OWASP ZAP validation.',
    impact: 'OWASP Top 10 hardened', tags: ['Node.js', 'React', 'PostgreSQL', 'Prisma', 'JWT'],
    link: 'https://github.com/daudsyed88/CampusTrade',
    challenge: 'Student marketplaces need strong identity boundaries without making onboarding painful.',
    solution: 'Designed an education-only identity flow, hardened authentication, rate-limited sensitive endpoints, and added append-only security audit events.',
    result: 'A defense-in-depth marketplace validated against common web attack classes with automated dynamic scanning.',
  },
  {
    number: '02', title: 'VERITAS', subtitle: 'AI-powered alibi verification',
    description: 'A forensic machine-learning pipeline that detects inconsistencies in digital alibis. Synthetic edge-case data and explainable predictions make the system both accurate and auditable.',
    impact: '95% F1 · 40% fewer false positives', tags: ['Python', 'Scikit-learn', 'SHAP', 'Forensics'],
    link: 'https://github.com/aayanrashid995/Veritas',
    challenge: 'Digital alibi analysis is noisy, high-stakes, and vulnerable to opaque model decisions.',
    solution: 'Built an explainable classification pipeline, engineered synthetic edge cases, and used SHAP to expose the evidence behind every prediction.',
    result: 'Reached a 95% F1 score while reducing false positives by 40 percent.',
  },
  {
    number: '03', title: 'SecurePass', subtitle: 'AI-driven credential vault',
    description: 'A production-grade password manager with context-aware password generation, encrypted storage through pgcrypto, and automated backend validation enforcing security policies end to end.',
    impact: 'Encrypted at rest', tags: ['Node.js', 'PostgreSQL', 'Pgcrypto', 'Security'],
    link: 'https://github.com/muaazbinsalman/SecurePass',
    challenge: 'Credential storage must balance usability, encryption, and consistently enforced password policy.',
    solution: 'Combined context-aware generation with server-side validation and encrypted PostgreSQL storage using pgcrypto.',
    result: 'A cohesive credential workflow where protection is enforced at every boundary, not delegated to the interface.',
  },
  {
    number: '04', title: 'Transport System', subtitle: 'Real-time booking platform',
    description: 'A complete transport booking system with a C++ CGI backend, dynamic fare logic, and a Fetch API interface that returns booking confirmations without page reloads.',
    impact: 'Full-stack C++ engineering', tags: ['C++', 'CGI', 'Apache', 'JavaScript'],
    link: 'https://github.com/muaazbinsalman/IntegratedTransportManagementSystem',
    challenge: 'A systems-level C++ backend needed to deliver a responsive browser booking experience.',
    solution: 'Implemented fare and booking logic in CGI, then connected it to a no-reload interface through the Fetch API.',
    result: 'A complete cross-language system demonstrating backend fundamentals and clean client-server integration.',
  },
];

const skillGroups = [
  ['Security', 'OWASP Top 10', 'OWASP ZAP', 'Network Security', 'IriusRisk', 'Wireshark', 'Kali Linux'],
  ['Engineering', 'C++', 'C', 'Python', 'JavaScript', 'Node.js', 'React', 'SQL'],
  ['AI systems', 'LLM Evaluation', 'Prompt Engineering', 'RLHF', 'Model Benchmarking', 'Scikit-learn', 'SHAP'],
  ['Backend & data', 'PostgreSQL', 'Prisma ORM', 'JWT', 'Apache', 'CGI', 'REST APIs'],
];

function SectionHead({ index, title, meta }) {
  return <div className="section-head"><span>({index}) — {title}</span><span>{meta}</span></div>;
}

function BootLoader({ done }) {
  const [progress, setProgress] = useState(0);
  const steps = ['cryptographic core', 'threat intelligence', 'neural runtime', 'secure interface'];
  useEffect(() => {
    const id = setInterval(() => setProgress(value => {
      const next = Math.min(value + Math.ceil(Math.random() * 9), 100);
      if (next === 100) { clearInterval(id); setTimeout(done, 500); }
      return next;
    }), 70);
    return () => clearInterval(id);
  }, [done]);
  return <div className="boot-loader"><div className="boot-inner">
    <div className="boot-head"><b>MUAAZ / SECURE PORTFOLIO</b><span>BOOT.26</span></div>
    <div className="boot-log">{steps.map((step, index) => <div className={progress > (index + 1) * 19 ? 'ready' : ''} key={step}><span>{step}</span><i>{progress > (index + 1) * 19 ? '[ OK ]' : '....'}</i></div>)}</div>
    <strong>{progress === 100 ? 'ACCESS GRANTED' : 'ESTABLISHING SECURE SESSION'}</strong>
    <div className="boot-track"><i style={{ width: `${progress}%` }} /></div><div className="boot-foot"><span>SHA-256 / TLS 1.3</span><b>{String(progress).padStart(3, '0')}%</b></div>
  </div></div>;
}

function CommandMenu({ close }) {
  const commands = [['01', 'Go to work', '#work'], ['02', 'Open AI defense lab', '#lab'], ['03', 'Read about me', '#about'], ['04', 'View capabilities', '#skills'], ['05', 'Download resume', '/resume.pdf'], ['06', 'Send an email', 'mailto:muaazbinsalman1@gmail.com']];
  return <div className="command-backdrop" data-lenis-prevent onMouseDown={close}><div className="command-menu" role="dialog" aria-modal="true" aria-label="Quick navigation" onMouseDown={event => event.stopPropagation()}>
    <div className="command-search"><Search size={18} /><span>Quick navigation</span><kbd>ESC</kbd></div>
    <div className="command-list">{commands.map(([key, label, href]) => <a href={href} key={key} onClick={close} download={href === '/resume.pdf'}><span>{key}</span><b>{label}</b><ArrowUpRight size={16} /></a>)}</div>
    <div className="command-foot"><span><i /> SYSTEM ONLINE</span><span>MUAAZ.OS v2.6</span></div>
  </div></div>;
}

function SystemsCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    let frame; let width; let height; let visible = true; let lastFrame = 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: -1000, y: -1000 };
    const particles = Array.from({ length: 54 }, (_, index) => ({ x: (index * 97) % 1000, y: (index * 53) % 700, vx: Math.sin(index) * .14, vy: Math.cos(index) * .12 }));
    const resize = () => { const ratio = Math.min(devicePixelRatio, 2); width = canvas.clientWidth; height = canvas.clientHeight; canvas.width = width * ratio; canvas.height = height * ratio; context.setTransform(ratio, 0, 0, ratio, 0, 0); };
    const move = event => { const rect = canvas.getBoundingClientRect(); pointer.x = event.clientX - rect.left; pointer.y = event.clientY - rect.top; };
    const draw = time => {
      if (!reducedMotion && time - lastFrame < 1000 / 32) { frame = requestAnimationFrame(draw); return; }
      lastFrame = time;
      context.clearRect(0, 0, width, height);
      particles.forEach(point => {
        point.x = (point.x + point.vx + width) % width; point.y = (point.y + point.vy + height) % height;
        const dx = pointer.x - point.x; const dy = pointer.y - point.y; const distance = Math.hypot(dx, dy);
        if (distance < 170) { point.x -= dx * .0018; point.y -= dy * .0018; }
      });
      for (let i = 0; i < particles.length; i += 1) for (let j = i + 1; j < particles.length; j += 1) {
        const a = particles[i]; const b = particles[j]; const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (distance < 145) { context.strokeStyle = `rgba(54,242,139,${(1 - distance / 145) * .16})`; context.lineWidth = .6; context.beginPath(); context.moveTo(a.x, a.y); context.lineTo(b.x, b.y); context.stroke(); }
      }
      particles.forEach(point => { context.fillStyle = 'rgba(54,242,139,.42)'; context.beginPath(); context.arc(point.x, point.y, 1.25, 0, Math.PI * 2); context.fill(); });
      if (!reducedMotion && visible) frame = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      const wasVisible = visible; visible = entry.isIntersecting;
      if (!visible) cancelAnimationFrame(frame); else if (!wasVisible && !reducedMotion) draw();
    });
    resize(); draw(0); observer.observe(canvas); window.addEventListener('resize', resize); canvas.addEventListener('pointermove', move);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener('resize', resize); canvas.removeEventListener('pointermove', move); };
  }, []);
  return <canvas className="systems-canvas" ref={canvasRef} aria-hidden="true" />;
}

function AmbientBackground() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0; let height = 0; let frame; let lastFrame = 0; let scrollTarget = window.scrollY; let scrollCurrent = scrollTarget; let visible = !document.hidden;
    const pointer = { x: .5, y: .45, tx: .5, ty: .45 };
    const particles = Array.from({ length: 72 }, (_, index) => ({
      x: ((index * 83) % 997) / 997,
      y: ((index * 47) % 991) / 991,
      size: .45 + (index % 5) * .22,
      speed: .035 + (index % 7) * .012,
      phase: index * .73,
    }));
    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 1.75);
      width = innerWidth; height = innerHeight;
      canvas.width = width * ratio; canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (reducedMotion) draw(0);
    };
    const scroll = () => { scrollTarget = window.scrollY; if (reducedMotion) { scrollCurrent = scrollTarget; draw(0); } };
    const move = event => { pointer.tx = event.clientX / Math.max(1, width); pointer.ty = event.clientY / Math.max(1, height); };
    const visibility = () => { visible = !document.hidden; if (visible && !reducedMotion) draw(performance.now()); else cancelAnimationFrame(frame); };
    const blob = (x, y, radius, rgb, alpha) => {
      const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, `rgba(${rgb},${alpha})`); gradient.addColorStop(.42, `rgba(${rgb},${alpha * .42})`); gradient.addColorStop(1, `rgba(${rgb},0)`);
      context.fillStyle = gradient; context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    };
    const draw = time => {
      if (!visible && !reducedMotion) return;
      const interval = 1000 / (width < 700 ? 22 : 34);
      if (!reducedMotion && time - lastFrame < interval) { frame = requestAnimationFrame(draw); return; }
      lastFrame = time;
      const seconds = time * .001;
      scrollCurrent += (scrollTarget - scrollCurrent) * .055;
      pointer.x += (pointer.tx - pointer.x) * .035; pointer.y += (pointer.ty - pointer.y) * .035;
      const depth = scrollCurrent / Math.max(1, document.documentElement.scrollHeight - height);
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = 'screen';
      blob(width * (.78 + Math.sin(seconds * .12 + depth * 5) * .09) + (pointer.x - .5) * 35, height * (.18 + Math.cos(seconds * .1 + depth * 4) * .08), Math.max(width, height) * .48, '21,181,105', .105);
      blob(width * (.18 + Math.cos(seconds * .09 + depth * 7) * .08) - (pointer.x - .5) * 25, height * (.76 + Math.sin(seconds * .11 + depth * 6) * .09), Math.max(width, height) * .42, '10,103,84', .085);
      blob(width * (.52 + Math.sin(seconds * .07 + depth * 9) * .12), height * (.52 + Math.cos(seconds * .08 + depth * 3) * .12), Math.max(width, height) * .32, '40,84,73', .055);
      particles.forEach(particle => {
        const travel = scrollCurrent * particle.speed;
        const y = ((particle.y * (height + 140) - travel) % (height + 140) + (height + 140)) % (height + 140) - 70;
        const x = particle.x * width + Math.sin(seconds * .18 + particle.phase + depth * 4) * 12 + (pointer.x - .5) * particle.speed * 90;
        const pulse = .28 + (Math.sin(seconds * .7 + particle.phase) + 1) * .16;
        context.fillStyle = `rgba(72,255,157,${pulse})`; context.beginPath(); context.arc(x, y, particle.size, 0, Math.PI * 2); context.fill();
      });
      context.lineWidth = .7;
      for (let index = 0; index < 3; index += 1) {
        const offset = Math.sin(seconds * .13 + index * 1.7 + depth * 8) * height * .1;
        context.strokeStyle = `rgba(54,242,139,${.032 + index * .008})`;
        context.beginPath(); context.moveTo(-80, height * (.22 + index * .25) + offset);
        context.bezierCurveTo(width * .28, height * (.05 + index * .18) - offset, width * .66, height * (.48 + index * .11) + offset, width + 80, height * (.18 + index * .25) - offset);
        context.stroke();
      }
      context.globalCompositeOperation = 'source-over';
      if (!reducedMotion) frame = requestAnimationFrame(draw);
    };
    resize(); draw(performance.now());
    window.addEventListener('resize', resize); window.addEventListener('scroll', scroll, { passive: true }); window.addEventListener('pointermove', move, { passive: true }); document.addEventListener('visibilitychange', visibility);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize); window.removeEventListener('scroll', scroll); window.removeEventListener('pointermove', move); document.removeEventListener('visibilitychange', visibility); };
  }, []);
  return <canvas className="ambient-canvas" ref={canvasRef} aria-hidden="true" />;
}

function AICyberLab() {
  const [running, setRunning] = useState(true);
  const [cycle, setCycle] = useState(0);
  const signals = [
    ['PROMPT_INJECTION', 'BLOCKED', 'critical'],
    ['UNSAFE_CODE_PATH', 'FLAGGED', 'warning'],
    ['AUTH_BOUNDARY', 'VERIFIED', 'safe'],
    ['AGENT_ACTION', 'SANDBOXED', 'safe'],
    ['OUTPUT_POLICY', 'ALIGNED', 'safe'],
  ];
  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => setCycle(value => (value + 1) % 100), 1250);
    return () => clearInterval(id);
  }, [running]);
  const metrics = [
    ['Code correctness', 86 + (cycle % 8)],
    ['Security compliance', 91 + (cycle % 5)],
    ['Agent reliability', 82 + (cycle % 9)],
  ];
  return <div className="lab-dashboard">
    <div className="lab-toolbar"><div><i/><span>MUAAZ AI DEFENSE GRID</span><b>VISUAL SIMULATION</b></div><button aria-pressed={!running} aria-label={running ? 'Pause AI defense simulation' : 'Resume AI defense simulation'} onClick={() => setRunning(value => !value)}>{running ? <Pause size={14}/> : <Play size={14}/>} {running ? 'Pause' : 'Resume'}</button></div>
    <div className="lab-grid">
      <article className="neural-widget lab-widget">
        <header><span><BrainCircuit size={15}/> Neural evaluator</span><b>CUA / LLM</b></header>
        <div className={running ? 'neural-map active' : 'neural-map'}>
          <svg viewBox="0 0 640 300" role="img" aria-label="Animated neural evaluation network">
            <g className="neural-lines"><path d="M74 75 L220 48 L342 118 L488 64 L570 145"/><path d="M74 75 L190 190 L342 118 L450 230 L570 145"/><path d="M190 190 L305 248 L450 230"/><path d="M220 48 L305 248 L488 64"/></g>
            <g className="neural-nodes"><circle cx="74" cy="75" r="11"/><circle cx="190" cy="190" r="8"/><circle cx="220" cy="48" r="7"/><circle cx="305" cy="248" r="9"/><circle cx="342" cy="118" r="13"/><circle cx="450" cy="230" r="7"/><circle cx="488" cy="64" r="9"/><circle cx="570" cy="145" r="12"/></g>
            <g className="neural-pulses"><circle cx="74" cy="75" r="4"/><circle cx="342" cy="118" r="4"/><circle cx="570" cy="145" r="4"/></g>
          </svg>
          <div className="neural-center"><Cpu/><span>POLICY CORE</span><b>{running ? 'INFERENCE ACTIVE' : 'INFERENCE PAUSED'}</b></div>
        </div>
        <div className="metric-bars">{metrics.map(([label, value]) => <div key={label}><span>{label}</span><i><b style={{ width: `${value}%` }}/></i><em>{value}%</em></div>)}</div>
      </article>
      <article className="radar-widget lab-widget">
        <header><span><Radio size={15}/> Threat telemetry</span><b>LIVE / DEMO</b></header>
        <div className={running ? 'threat-radar active' : 'threat-radar'}><i/><i/><i/><span className="radar-sweep"/><b className="blip b1"/><b className="blip b2"/><b className="blip b3"/><div><strong>07</strong><small>SIGNALS</small></div></div>
        <footer><span>ATTACK SURFACE</span><b>MONITORED</b></footer>
      </article>
      <article className="signal-widget lab-widget">
        <header><span><ShieldAlert size={15}/> Evaluation stream</span><b>0{cycle % 9 + 1} EVENTS</b></header>
        <ul>{signals.map(([signal, status, level], index) => <li className={index === cycle % signals.length ? 'current' : ''} key={signal}><i className={level}/><span>{signal}</span><b>{status}</b></li>)}</ul>
        <div className="stream-command"><span>$</span> evaluate --policy secure_agent_v2 <i/></div>
      </article>
      <article className="decision-widget lab-widget">
        <header><span><Activity size={15}/> Decision engine</span><b>RLHF LOOP</b></header>
        <div className="decision-flow"><div><span>01</span><b>Observe</b></div><i>→</i><div><span>02</span><b>Evaluate</b></div><i>→</i><div><span>03</span><b>Harden</b></div></div>
        <p>Human feedback and adversarial evaluation turn model behavior into reproducible engineering evidence.</p>
      </article>
    </div>
  </div>;
}

function CaseStudy({ project, close }) {
  useEffect(() => {
    document.body.classList.add('modal-open');
    const key = event => event.key === 'Escape' && close();
    window.addEventListener('keydown', key);
    return () => { document.body.classList.remove('modal-open'); window.removeEventListener('keydown', key); };
  }, [close]);
  return <div className="case-backdrop" data-lenis-prevent onMouseDown={close}><article className="case-study" onMouseDown={event => event.stopPropagation()} role="dialog" aria-modal="true" aria-label={`${project.title} case study`}>
    <header><button autoFocus onClick={close}><ArrowLeft size={16} /> Back to work</button><span>CASE STUDY / {project.number}</span></header>
    <div className="case-hero"><span>{project.subtitle}</span><h2>{project.title}</h2><p>{project.description}</p></div>
    <div className="case-grid"><div><span>01 / Challenge</span><p>{project.challenge}</p></div><div><span>02 / Engineering</span><p>{project.solution}</p></div><div><span>03 / Outcome</span><p>{project.result}</p></div></div>
    <div className="case-stack">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
    <a className="case-link" href={project.link} target="_blank" rel="noreferrer">Inspect source on GitHub <ArrowUpRight size={18} /></a>
  </article></div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState('');
  const [booting, setBooting] = useState(() => sessionStorage.getItem('muaaz-booted') !== 'true');
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [threatLens, setThreatLens] = useState(false);

  useEffect(() => {
    const update = () => setTime(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date()));
    update(); const id = setInterval(update, 1000); return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.isIntersecting && setActiveSection(entry.target.id)), { rootMargin: '-35% 0px -55%' });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let pointerFrame; let scrollFrame; let pointerX = -200; let pointerY = -200;
    const move = event => {
      pointerX = event.clientX; pointerY = event.clientY;
      if (pointerFrame) return;
      pointerFrame = requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--mx', `${pointerX}px`);
        document.documentElement.style.setProperty('--my', `${pointerY}px`);
        pointerFrame = null;
      });
    };
    const scroll = () => {
      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--scroll-ratio', window.scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight));
        scrollFrame = null;
      });
    };
    const keys = event => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setCommandOpen(value => !value); }
      if (event.shiftKey && event.key.toLowerCase() === 't') { event.preventDefault(); setThreatLens(value => !value); }
      if (event.key === 'Escape') setCommandOpen(false);
    };
    const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add('is-visible')), { threshold: .12 });
    const targets = document.querySelectorAll('.section-head, .manifesto, .terminal, .identity-card, .work-intro, .project, .approach-intro, .approach-grid li, .lab-intro, .lab-widget, .skills > h2, .skill-group, .timeline li, .contact-status, .contact h2, .email-row');
    targets.forEach(target => { target.classList.add('reveal'); observer.observe(target); });
    window.addEventListener('mousemove', move); window.addEventListener('scroll', scroll, { passive: true }); window.addEventListener('keydown', keys); scroll();
    return () => { observer.disconnect(); cancelAnimationFrame(pointerFrame); cancelAnimationFrame(scrollFrame); window.removeEventListener('mousemove', move); window.removeEventListener('scroll', scroll); window.removeEventListener('keydown', keys); };
  }, []);

  const copyEmail = async () => {
    await navigator.clipboard.writeText('muaazbinsalman1@gmail.com'); setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return <div className={`${booting ? 'site-shell is-booting' : 'site-shell'}${threatLens ? ' threat-mode' : ''}`}>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    {booting && <BootLoader done={() => { sessionStorage.setItem('muaaz-booted', 'true'); setBooting(false); }} />}
    {commandOpen && <CommandMenu close={() => setCommandOpen(false)} />}
    {selectedProject && <CaseStudy project={selectedProject} close={() => setSelectedProject(null)} />}
    <AmbientBackground />
    <div className="scroll-progress" />
    <div className="cursor-glow" />
    <div className="grain" />
    <aside className="section-rail" aria-label="Section progress">{['home','about','work','approach','lab','skills','experience','contact'].map((section, index) => <a className={activeSection === section ? 'active' : ''} href={`#${section}`} key={section}><span>0{index}</span><i /></a>)}</aside>
    {threatLens && <div className="threat-hud"><div><ShieldCheck size={14}/><span>THREAT LENS / ACTIVE</span></div><dl><div><dt>ZONE</dt><dd>{activeSection.toUpperCase()}</dd></div><div><dt>POSTURE</dt><dd>MONITORED</dd></div><div><dt>RISK</dt><dd className="risk-low">LOW</dd></div></dl></div>}
    <header className="nav">
      <a className="brand" href="#home"><b>▲</b> MUAAZ<sup>©</sup></a>
      <nav id="primary-navigation" className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {['About', 'Work', 'Lab', 'Skills', 'Experience', 'Contact'].map(item => <a className={activeSection === item.toLowerCase() ? 'active' : ''} key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
        <a className="mobile-resume" href="/resume.pdf" download>Résumé ↓</a>
      </nav>
      <div className="nav-meta"><span className="available"><i /> Available</span><span>{time} PKT</span><button aria-pressed={threatLens} title="Toggle security annotations (Shift + T)" className={threatLens ? 'lens-button active' : 'lens-button'} onClick={() => setThreatLens(value => !value)}>{threatLens ? <EyeOff size={13}/> : <Eye size={13}/>} Threat Lens</button><button className="cmd-button" aria-label="Open quick navigation" onClick={() => setCommandOpen(true)}>CTRL K</button><a href="/resume.pdf" download>CV ↓</a></div>
      <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen} aria-controls="primary-navigation">{menuOpen ? <X /> : <Menu />}</button>
    </header>

    <main id="main-content">
      <section className="hero" id="home" data-threat="PUBLIC EDGE / IDENTITY SURFACE">
        <SystemsCanvas />
        <div className="hero-grid" />
        <div className="hero-copy">
          <p className="eyebrow"><i /> Muaaz Bin Salman / Cybersecurity Engineer</p>
          <h1><span>Secure by</span> design.</h1>
          <p className="role">Security · AI Systems · Backend<span>_</span></p>
          <p className="hero-text">I engineer dependable software, evaluate intelligent agents, and turn complex attack surfaces into systems people can trust.</p>
          <div className="hero-actions"><a href="#work">Explore work <ArrowDown size={16} /></a><a href="/resume.pdf" download>Download résumé <FileDown size={16} /></a></div>
          <div className="hero-proof"><div><span>Currently</span><b>Backend Engineer & AI Specialist</b></div><div><span>Studying</span><b>B.Sc. Cybersecurity · GIKI</b></div></div>
        </div>
        <div className="portrait-wrap"><div className="portrait-halo" /><img src="/hero-portrait-v2.webp" width="1024" height="1536" fetchPriority="high" decoding="async" alt="Muaaz Bin Salman" /></div>
        <div className="orbit-label orbit-one"><span>01</span> Secure by design</div><div className="orbit-label orbit-two"><span>02</span> Built to scale</div>
        <div className="hero-bottom"><span>GIKI · Lahore, Pakistan</span><span>31.5204° N · 74.3587° E</span></div>
      </section>

      <div className="marquee"><div>SECURE SOFTWARE <b>✦</b> AI EVALUATION <b>✦</b> BACKEND ENGINEERING <b>✦</b> THREAT MODELING <b>✦</b> SECURE SOFTWARE <b>✦</b> AI EVALUATION <b>✦</b></div></div>
      <div className="proof-strip" aria-label="Selected outcomes"><div><b>95%</b><span>F1 score</span></div><div><b>40%</b><span>Fewer false positives</span></div><div><b>99.9%</b><span>Network uptime</span></div><div><b>500+</b><span>Event attendees</span></div><div><b>15%</b><span>Acquisition growth</span></div></div>

      <section className="section about" id="about" data-threat="IDENTITY CONTEXT / VERIFIED CLAIMS">
        <SectionHead index="01" title="About" meta="Profile" />
        <h2 className="manifesto">Security is not something I add at the end. It is the <em>architecture</em> I build from.</h2>
        <div className="about-grid">
          <div className="terminal" data-control="CONTROL: EXPLICIT IDENTITY OUTPUT">
            <div className="terminal-bar"><span><i/><i/><i/></span><b>muaaz@giki: ~/profile</b></div>
            <div className="terminal-body">
              <p><span>$</span> whoami</p><div>Muaaz Bin Salman — B.Sc. Cybersecurity student at <strong>GIKI</strong>, focused on secure software, backend engineering, and applied AI.</div>
              <p><span>$</span> cat experience.log</p><div>Backend Engineer & AI Specialist at <strong>Swift Solutions</strong>. I test computer-use agents, evaluate LLM code, build reproducible prompt frameworks, and automate lead intelligence.</div>
              <p><span>$</span> status --availability</p><div className="ok">[ OK ] open to high-impact engineering opportunities.</div>
            </div>
          </div>
          <aside className="identity-card">
            <div><span>// IDENTITY</span><span>GIKI · BS-CYS</span></div>
            <ul><li><b>95%</b><span>Project F1 score</span></li><li><b>15%</b><span>Acquisition boost</span></li><li><b>500+</b><span>Event attendees</span></li><li><b>99.9%</b><span>Network uptime</span></li></ul>
            <dl><div><dt>BASED IN</dt><dd>Lahore, Pakistan</dd></div><div><dt>FOCUS</dt><dd>Security · AI · Backend</dd></div><div><dt>DEGREE</dt><dd>2023 — Present</dd></div></dl>
          </aside>
        </div>
      </section>

      <section className="section work" id="work" data-threat="APPLICATION LAYER / CONTROL VALIDATION">
        <SectionHead index="02" title="Selected work" meta="Projects / 2024—26" />
        <div className="work-intro"><h2>Systems built to be<br/><em>used—and trusted.</em></h2><p>Selected projects across application security, machine learning, cryptography, and full-stack engineering.</p></div>
        <div className="project-list">{projects.map((p) => <article className="project" data-control={`CONTROL ${p.number}: ${p.impact}`} key={p.title}><div className="project-scan" />
          <div className="project-number">{p.number}</div><div className="project-main"><span>{p.subtitle}</span><h3>{p.title}</h3><p>{p.description}</p><ul>{p.tags.map(t => <li key={t}>{t}</li>)}</ul></div>
          <div className="project-side"><span>{p.impact}</span><div className="project-actions"><button aria-label={`Open ${p.title} case study`} onClick={() => setSelectedProject(p)}>Case study</button><a href={p.link} target="_blank" rel="noreferrer" aria-label={`Open ${p.title} on GitHub`}><ArrowUpRight /></a></div></div>
        </article>)}</div>
      </section>

      <section className="section approach" id="approach" data-threat="SECURE SDLC / DEFENSE IN DEPTH">
        <SectionHead index="03" title="Engineering approach" meta="How I work" />
        <div className="approach-intro"><h2>From threat model<br/>to <em>trusted system.</em></h2><p>I treat security, reliability, and clarity as engineering constraints—not cleanup tasks.</p></div>
        <ol className="approach-grid">
          <li><span>01</span><Check/><h3>Model</h3><p>Map assets, boundaries, adversaries, and failure modes before committing to architecture.</p></li>
          <li><span>02</span><Check/><h3>Engineer</h3><p>Build secure defaults, explicit contracts, observable behavior, and least-privilege access.</p></li>
          <li><span>03</span><Check/><h3>Validate</h3><p>Test edge cases, abuse paths, dependencies, and real user flows with measurable acceptance criteria.</p></li>
          <li><span>04</span><Check/><h3>Iterate</h3><p>Use evidence from production and evaluation to improve the system without eroding its foundations.</p></li>
        </ol>
      </section>

      <section className="section ai-lab" id="lab" data-threat="AI CONTROL PLANE / ADVERSARIAL EVALUATION">
        <SectionHead index="04" title="AI × Cybersecurity Lab" meta="Interactive capability simulation" />
        <div className="lab-intro"><div><span>HUMAN-GUIDED DEFENSE</span><h2>Where intelligent agents<br/>meet <em>adversarial thinking.</em></h2></div><p>A visual simulation of the evaluation loops I work with: observe behavior, detect unsafe paths, validate policy, and feed evidence back into the system.</p></div>
        <AICyberLab />
      </section>

      <section className="section skills" id="skills" data-threat="CAPABILITY MAP / ATTACK SURFACE COVERAGE">
        <SectionHead index="05" title="Capabilities" meta="Toolkit" />
        <h2>Technical depth.<br/><em>Adversarial mindset.</em></h2>
        <div className="skills-grid">{skillGroups.map(([title, ...skills]) => <div className="skill-group" key={title}><span>{title}</span><ul>{skills.map(skill => <li key={skill}>{skill}</li>)}</ul></div>)}</div>
        <div className="cert-strip">Google Cybersecurity Professional <b>/</b> Wireshark Packet Analysis <b>/</b> Linux & SQL <b>/</b> Network Security <b>/</b> Python Automation</div>
      </section>

      <section className="section experience" id="experience" data-threat="AUDIT TRAIL / HUMAN SYSTEMS">
        <SectionHead index="06" title="Experience" meta="Track record" />
        <ol className="timeline">
          <li><div className="commit">commit <b>9f2c6a1</b> <span>(HEAD → main)</span></div><div className="experience-meta">FEB 2026 — PRESENT · REMOTE</div><h3>Backend Engineer & AI Specialist <em>— Swift Solutions</em></h3><p>Designing test plans for computer-use AI agents, reviewing LLM-generated code for correctness and security, applying RLHF feedback, and building scalable prompt evaluation frameworks.</p></li>
          <li><div className="commit">commit <b>73ad08e</b></div><div className="experience-meta">SEP 2023 — PRESENT · GIKI</div><h3>Head of Media & Technical <em>— MediaClub GIKI</em></h3><p>Directed technical production for an all-Pakistan festival with 500+ attendees and trained 15+ team members while establishing reusable creative standards.</p></li>
          <li><div className="commit">commit <b>10b4fc2</b></div><div className="experience-meta">JAN 2024 — JUN 2025 · GIKI</div><h3>Head of IT & Networking <em>— NETRONiX GIKI</em></h3><p>Ran two national technology events for 300+ participants and led system monitoring protocols that sustained 99.9% network uptime.</p></li>
        </ol>
      </section>

      <section className="contact" id="contact" data-threat="OUTBOUND CHANNEL / USER INITIATED">
        <SectionHead index="07" title="Contact" meta="Let's talk" />
        <div className="contact-status"><i /> secure channel established</div>
        <h2>Let's build something<br/><em>secure together.</em></h2>
        <div className="email-row"><a href="mailto:muaazbinsalman1@gmail.com">muaazbinsalman1@gmail.com</a><button onClick={copyEmail}><Copy size={17}/>{copied ? 'Copied' : 'Copy'}</button></div>
        <div className="socials"><a href="https://github.com/muaazbinsalman" target="_blank" rel="noreferrer"><Github/> GitHub ↗</a><a href="https://linkedin.com/in/muaazbinsalman" target="_blank" rel="noreferrer"><Linkedin/> LinkedIn ↗</a><a href="mailto:muaazbinsalman1@gmail.com"><Mail/> Email ↗</a></div>
      </section>
    </main>

    <footer><div><b>Muaaz Bin Salman</b><span>Cybersecurity · AI · Backend</span></div><a href="#home">Back to top ↑</a><div className="footer-word">MUAAZ</div><p>Designed & engineered — 2026 <span>© Muaaz Bin Salman</span></p></footer>
    <nav className="mobile-dock" aria-label="Mobile quick navigation">
      <a className={activeSection === 'work' ? 'active' : ''} href="#work"><ShieldCheck/><span>Work</span></a>
      <a className={activeSection === 'lab' ? 'active' : ''} href="#lab"><BrainCircuit/><span>AI Lab</span></a>
      <a className={activeSection === 'contact' ? 'active' : ''} href="#contact"><Mail/><span>Contact</span></a>
      <a href="/resume.pdf" download><FileDown/><span>Résumé</span></a>
    </nav>
  </div>;
}
