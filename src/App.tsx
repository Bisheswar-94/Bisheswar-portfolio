import { useEffect, useRef, useState, type HTMLAttributes, type PointerEvent as ReactPointerEvent } from 'react';

type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  details: string[];
  tags: string[];
  href: string;
  image: string;
};

const projects: Project[] = [
  {
    number: '01',
    title: 'Network Vulnerability Scanner',
    category: 'NETWORK SECURITY / PYTHON',
    description: 'A focused scanner for mapping reachable services, inspecting banners, and turning observations into useful findings.',
    details: ['Discovers exposed ports and common services.', 'Collects banners for manual review.', 'Exports structured TXT and JSON reports.'],
    tags: ['Python', 'TCP', 'Service discovery', 'JSON'],
    href: 'https://github.com/Bisheswar-94/Python-Network-Vulnerability-Scanner',
    image: '/assets/images/security-code.jpg',
  },
  {
    number: '02',
    title: 'ARP Network Mapper',
    category: 'LOCAL NETWORK / SCAPY',
    description: 'A small discovery tool that helps make the devices on a local network easier to see and understand.',
    details: ['Discovers active local hosts.', 'Maps IP and MAC address pairs.', 'Built around Scapy and clear terminal output.'],
    tags: ['Scapy', 'ARP', 'Python', 'LAN'],
    href: 'https://github.com/Bisheswar-94/Python-ARP-Network-Mapper',
    image: '/assets/images/network-switch.jpg',
  },
  {
    number: '03',
    title: 'HTTP Header Analyzer',
    category: 'WEB SECURITY / HTTP',
    description: 'A quick way to review defensive response headers and spot protections that need attention.',
    details: ['Checks common response security headers.', 'Highlights missing CSP and HSTS controls.', 'Keeps the findings readable and actionable.'],
    tags: ['HTTP', 'CSP', 'HSTS', 'Python'],
    href: 'https://github.com/Bisheswar-94/Python-HTTP-Header-Analyzer',
    image: '/assets/images/security-code.jpg',
  },
  {
    number: '04',
    title: 'Advanced Port Scanner',
    category: 'SECURITY AUTOMATION / TCP',
    description: 'A multithreaded workflow for exploring open TCP ports and collecting basic service evidence.',
    details: ['Scans TCP ports across a target range.', 'Attempts service detection and banner collection.', 'Uses concurrent workers for a faster review loop.'],
    tags: ['TCP', 'Threads', 'Python', 'Banners'],
    href: 'https://github.com/Bisheswar-94/Python-Advanced-Port-Scanner',
    image: '/assets/images/server-rack.jpg',
  },
];

const skillGroups = [
  { title: 'Programming', icon: '⌘', items: ['Python', 'JavaScript', 'HTML', 'CSS', 'SQL'] },
  { title: 'Network analysis', icon: '⌁', items: ['TCP/IP', 'DNS', 'Nmap', 'Wireshark', 'Scapy', 'tcpdump'] },
  { title: 'Security testing', icon: '✳', items: ['Web security', 'HTTP & TLS', 'Burp Suite', 'OWASP ZAP', 'Kali Linux'] },
  { title: 'Systems & tools', icon: '⌘', items: ['Linux', 'Git', 'GitHub', 'Docker', 'Automation'] },
];

const primaryNav = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Lab', href: '#expertise' },
];

const certificates = [
  { title: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy', detail: 'Completion certificate · Feb 2025', image: '', file: 'cybersecurity-certificate.pdf' },
  { title: 'MERN Stack Training', issuer: 'Topstack', detail: 'Professional training · 80 hours', image: '/assets/certificates/topstack-training.jpg', file: '' },
  { title: 'HACKRIT Participation', issuer: 'DevX 2.0 · GDG On Campus TIU', detail: '24-hour hackathon', image: '/assets/certificates/hackrit-participation.jpg', file: '' },
  { title: 'Hacktoberfest 2026', issuer: 'Hacktoberfest', detail: 'Open-source contribution', image: '', file: 'hacktoberfest-2026.pdf' },
  { title: 'Cyber Security and Privacy', issuer: 'NPTEL', detail: '12-week course · 68%', image: '', file: 'noc-2026.pdf' },
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" className="arrow-icon" viewBox="0 0 16 16" fill="none">
      {diagonal ? <path d="M4 12 12 4M5 4h7v7" /> : <path d="M2.5 8h10m-4-4 4 4-4 4" />}
    </svg>
  );
}

function usePortfolioMotion() {
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>('[data-reveal]');
    document.documentElement.classList.add('js-ready');

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((element) => revealObserver.observe(element));

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`);
      });
    }, { rootMargin: '-35% 0px -58% 0px' });
    document.querySelectorAll<HTMLElement>('main section[id]').forEach((section) => sectionObserver.observe(section));

    let frame = 0;
    const pointerMove = (event: PointerEvent) => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`);
        document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`);
        const target = event.target instanceof Element ? event.target.closest<HTMLElement>('.magnetic-target') : null;
        if (target) {
          const bounds = target.getBoundingClientRect();
          target.style.setProperty('--magnetic-x', `${(event.clientX - bounds.left - bounds.width / 2) * 0.16}px`);
          target.style.setProperty('--magnetic-y', `${(event.clientY - bounds.top - bounds.height / 2) * 0.2}px`);
        }
      });
    };
    const pointerOut = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>('.magnetic-target') : null;
      if (target && !target.contains(event.relatedTarget as Node | null)) {
        target.style.setProperty('--magnetic-x', '0px');
        target.style.setProperty('--magnetic-y', '0px');
      }
    };
    window.addEventListener('pointermove', pointerMove, { passive: true });
    window.addEventListener('pointerout', pointerOut, { passive: true });

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', pointerMove);
      window.removeEventListener('pointerout', pointerOut);
      revealObserver.disconnect();
      sectionObserver.disconnect();
      document.documentElement.classList.remove('js-ready');
    };
  }, []);

  return activeSection;
}

function Header({ activeSection }: { activeSection: string }) {
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="nav-pill" aria-label="Main navigation">
        {primaryNav.map((item) => (
          <a className={activeSection === item.href ? 'nav-active' : ''} key={item.href} href={item.href} onClick={() => setMoreOpen(false)}>
            {item.label}
          </a>
        ))}
        <div className="nav-more-wrap">
          <button type="button" className={moreOpen ? 'nav-active' : ''} aria-expanded={moreOpen} onClick={() => setMoreOpen((open) => !open)}>
            More <span className="nav-chevron">⌄</span>
          </button>
          {moreOpen && (
            <div className="nav-more-menu">
              <a href="#journey" onClick={() => setMoreOpen(false)}>Journey</a>
              <a href="#certificates" onClick={() => setMoreOpen(false)}>Certificates</a>
              <a href="#contact" onClick={() => setMoreOpen(false)}>Contact</a>
              <a href="https://github.com/Bisheswar-94?tab=repositories" target="_blank" rel="noreferrer" onClick={() => setMoreOpen(false)}>GitHub <ArrowIcon diagonal /></a>
            </div>
          )}
        </div>
      </nav>
      <button className="mobile-menu-button" type="button" aria-expanded={mobileOpen} aria-label="Toggle navigation" onClick={() => setMobileOpen((open) => !open)}>
        <span>{mobileOpen ? 'Close' : 'Menu'}</span><b>{mobileOpen ? '−' : '+'}</b>
      </button>
      {mobileOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {[...primaryNav, { label: 'Journey', href: '#journey' }, { label: 'Certificates', href: '#certificates' }, { label: 'Contact', href: '#contact' }].map((item) => (
            <a href={item.href} key={item.href} onClick={() => setMobileOpen(false)}>{item.label}<ArrowIcon diagonal /></a>
          ))}
        </nav>
      )}
    </header>
  );
}

function PointerCard({ children, className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  function trackPointer(event: ReactPointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
  }

  return <div {...props} className={`pointer-card ${className}`} onPointerMove={trackPointer}>{children}</div>;
}

function WandCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const cursor = cursorRef.current;
    if (!cursor) return;
    const move = (event: PointerEvent) => {
      cursor.style.transform = `translate3d(${event.clientX - 18}px, ${event.clientY - 18}px, 0)`;
      cursor.classList.add('wand-visible');
    };
    const target = (event: PointerEvent) => {
      const node = event.target instanceof Element ? event.target.closest('a,button,.pointer-card') : null;
      cursor.classList.toggle('wand-target', Boolean(node));
    };
    const hide = () => cursor.classList.remove('wand-visible');
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', target, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', target);
      document.documentElement.removeEventListener('pointerleave', hide);
    };
  }, []);

  return <div ref={cursorRef} className="wand-cursor" aria-hidden="true"><span>✳</span></div>;
}

function SoundEffects() {
  const [enabled, setEnabled] = useState(true);
  const enabledRef = useRef(true);
  const audioRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const playTone = (frequency: number, duration: number, volume: number, type: OscillatorType = 'sine') => {
      if (!enabledRef.current) return;
      if (!audioRef.current) audioRef.current = new AudioContext();
      const audio = audioRef.current;
      if (audio.state === 'suspended') void audio.resume();
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      const start = audio.currentTime;
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, start);
      oscillator.frequency.exponentialRampToValueAtTime(Math.max(55, frequency * 0.72), start + duration);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.start(start);
      oscillator.stop(start + duration + 0.02);
    };

    const onClick = (event: MouseEvent) => {
      if (!enabledRef.current || !(event.target instanceof Element) || event.target.closest('[data-sound-toggle]')) return;
      const interactive = event.target.closest('a, button, [role="button"]');
      if (interactive) playTone(interactive.matches('.button, .hero-announcement') ? 620 : 480, 0.075, 0.028);
    };

    let distance = 0;
    let lastY = window.scrollY;
    let lastDirection = 1;
    let lastTick = 0;
    const onScroll = () => {
      if (!enabledRef.current) { lastY = window.scrollY; return; }
      const y = window.scrollY;
      const delta = y - lastY;
      lastDirection = delta >= 0 ? 1 : -1;
      distance += Math.abs(delta);
      lastY = y;
      const now = performance.now();
      if (distance >= 135 && now - lastTick > 145) {
        playTone(lastDirection > 0 ? 210 : 270, 0.11, 0.012, 'triangle');
        distance = 0;
        lastTick = now;
      }
    };
    document.addEventListener('click', onClick);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('scroll', onScroll);
      void audioRef.current?.close();
      audioRef.current = null;
    };
  }, []);

  function toggleSound() {
    enabledRef.current = !enabledRef.current;
    setEnabled(enabledRef.current);
  }

  return <button className={`sound-control ${enabled ? 'sound-enabled' : ''}`} type="button" data-sound-toggle aria-pressed={enabled} onClick={toggleSound}>
    <span className="sound-indicator" aria-hidden="true">{enabled ? '♪' : '×'}</span>{enabled ? 'Sound on' : 'Sound off'}
  </button>;
}

function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-horizon" aria-hidden="true" />
      <div className="hero-content">
        <a className="hero-announcement magnetic-target" href="#work"><span>NEW</span> Explore my security projects <ArrowIcon diagonal /></a>
        <h1 id="hero-title">Understand where systems <span>break.</span><em>Build defenses that hold.</em></h1>
        <p className="hero-intro">
          <span>Hello, I’m Bisheswar Bhattacharjee</span>
          <span className="hero-avatar"><img src="/assets/images/profile.jpg" alt="" width="58" height="58" /></span>
          <span>a cybersecurity and networking learner</span>
        </p>
        <p className="hero-description">I explore network behavior, web security, and practical tools that make systems easier to understand and harder to break.</p>
        <div className="hero-actions">
          <a className="button button-soft magnetic-target" href="#contact">Let’s connect <span className="button-arrow"><ArrowIcon /></span></a>
          <a className="copy-email" href="mailto:bisheswarbhattacharjee@gmail.com"><span className="copy-glyph">↗</span> Email me</a>
        </div>
      </div>
      <div className="hero-scroll-hint"><span /> Scroll to explore</div>
    </section>
  );
}

function RingChain() {
  return (
    <div className="ring-chain" aria-hidden="true">
      {[-2.5, -1.5, -.5, .5, 1.5, 2.5].map((ring) => <span key={ring} style={{ left: `${50 + ring * 12.5}%` }} />)}
      <div className="ring-avatar"><img src="/assets/images/profile.jpg" alt="" width="120" height="120" /></div>
    </div>
  );
}

function SkillTicker() {
  const ticker = ['Python', 'Linux', 'Nmap', 'Wireshark', 'Burp Suite', 'Scapy', 'TCP/IP', 'OWASP ZAP', 'Git'];
  return (
    <div className="skill-ticker" aria-label="Python, Linux, Nmap, Wireshark, Burp Suite, Scapy, TCP/IP, OWASP ZAP, Git">
      <div className="ticker-row ticker-row-one">{[...ticker, ...ticker].map((skill, index) => <span key={`a-${index}`}><b>{index % 3 === 0 ? '⌘' : '◈'}</b>{skill}</span>)}</div>
      <div className="ticker-row ticker-row-two">{[...ticker.slice(3), ...ticker.slice(3)].map((skill, index) => <span key={`b-${index}`}><b>{index % 2 ? '⌁' : '◇'}</b>{skill}</span>)}</div>
    </div>
  );
}

function NetworkGlobe() {
  return (
    <div className="network-globe" aria-hidden="true">
      <div className="globe-sphere"><span className="globe-lat lat-a" /><span className="globe-lat lat-b" /><span className="globe-lat lat-c" /><span className="globe-lon lon-a" /><span className="globe-lon lon-b" />
        <i className="globe-pin pin-a" /><i className="globe-pin pin-b" /><i className="globe-pin pin-c" />
      </div>
      <svg className="globe-route" viewBox="0 0 260 120"><path d="M12 83 C55 10 112 110 166 53 S233 23 250 48" /></svg>
      <span className="globe-label label-a">NETWORK</span><span className="globe-label label-b">VISIBILITY</span>
    </div>
  );
}

function ToolNetwork() {
  return (
    <div className="tool-network" aria-hidden="true">
      <svg viewBox="0 0 360 170" preserveAspectRatio="xMidYMid meet"><path d="M180 85 55 35M180 85 75 130M180 85 290 36M180 85 300 130M180 85 178 18M180 85 175 153" /></svg>
      <span className="hub-node hub-center">BB</span><span className="hub-node hub-nmap">Nmap</span><span className="hub-node hub-scapy">Scapy</span><span className="hub-node hub-burp">Burp</span><span className="hub-node hub-linux">Linux</span><span className="hub-node hub-wire">Wireshark</span><span className="hub-node hub-python">Python</span>
    </div>
  );
}

function Bento() {
  return (
    <section className="bento-section page-frame" id="about" aria-label="About and cybersecurity toolkit">
      <div className="bento-grid">
        <PointerCard className="bento-card collaborate-card" data-reveal>
          <div className="ring-visual"><RingChain /></div>
          <div className="bento-copy bento-copy-center"><p className="eyebrow">LET’S BUILD A STRONGER BASELINE</p><h2>Understand the system.<br /><span>Reduce the risk.</span></h2><p>Clear thinking, careful testing, and security work you can explain.</p></div>
          <span className="corner-marker marker-top-left" /><span className="corner-marker marker-top-right" /><span className="corner-marker marker-bottom-left" /><span className="corner-marker marker-bottom-right" />
        </PointerCard>

        <PointerCard className="bento-card stack-card" data-reveal>
          <p className="eyebrow">CYBERSECURITY TOOLKIT</p><h2>The tools behind<br /><em>the investigation.</em></h2><SkillTicker />
          <span className="corner-marker marker-top-left" /><span className="corner-marker marker-top-right" /><span className="corner-marker marker-bottom-left" /><span className="corner-marker marker-bottom-right" />
        </PointerCard>

        <PointerCard className="bento-card practice-card" data-reveal>
          <p className="eyebrow">WHAT I PRACTICE</p><h3>Learn the signal.<br />Follow the evidence.</h3>
          <div className="packet-art" aria-hidden="true"><div className="packet-box"><span /><span /><span /><i>PACKET FLOW</i></div><div className="packet-orbit orbit-a" /><div className="packet-orbit orbit-b" /></div>
          <p className="bento-caption">Observe · test · document</p>
        </PointerCard>

        <PointerCard className="bento-card globe-card" data-reveal>
          <p className="eyebrow">NETWORKS HAVE SHAPE</p><h3>From local hosts<br />to the wider edge.</h3><NetworkGlobe /><p className="bento-caption">Trace the path. Understand the exposure.</p>
        </PointerCard>

        <PointerCard className="bento-card tools-card" data-reveal>
          <p className="eyebrow">TOOLS I REACH FOR</p><h3>Small tools.<br /><em>Clearer questions.</em></h3><ToolNetwork /><p className="bento-caption">Python · Linux · open-source tooling</p>
        </PointerCard>
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section className="expertise-section page-frame" id="expertise" aria-labelledby="expertise-title">
      <div className="section-heading" data-reveal><p className="eyebrow">MY CURRENT STACK</p><h2 id="expertise-title">Foundations for <em>defense.</em></h2><p>Concepts and tools I’m developing through hands-on projects, labs, and controlled practice.</p></div>
      <div className="expertise-grid">
        {skillGroups.map((group, index) => <PointerCard className={`expertise-card expertise-card-${index + 1}`} data-reveal key={group.title}>
          <div className="expertise-card-top"><span>{group.icon}</span><b>0{index + 1}</b></div><h3>{group.title}</h3><div className="expertise-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
        </PointerCard>)}
      </div>
    </section>
  );
}

function WorkShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const bannerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeProject = projects[activeIndex];

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const index = bannerRefs.current.indexOf(entry.target as HTMLDivElement);
        if (index !== -1) setActiveIndex(index);
      });
    }, { rootMargin: '-48% 0px -48% 0px', threshold: 0 });
    bannerRefs.current.forEach((banner) => { if (banner) observer.observe(banner); });
    return () => observer.disconnect();
  }, []);

  return (
    <section className="work-section" id="work" aria-labelledby="work-title">
      <div className="work-intro page-frame" data-reveal><p className="eyebrow">PROJECT NOTES / 04</p><h2 id="work-title">Selected <em>work.</em></h2><p>Tools built to turn curiosity into a repeatable investigation.</p></div>
      <div className="work-layout page-frame">
        <div className="work-visual-column">
          {projects.map((project, index) => <div className="work-project-row" key={project.number}>
            <div className="work-shot" ref={(node) => { bannerRefs.current[index] = node; }}>
              <img src={project.image} alt="" loading={index === 0 ? 'eager' : 'lazy'} />
              <div className="work-shot-shade" />
              <span className="work-shot-number">{project.number} / {project.category}</span>
              <span className="work-shot-title">{project.title}</span>
              <a className="work-shot-link magnetic-target" href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} repository`}><ArrowIcon diagonal /></a>
            </div>
            <div className="mobile-work-details"><ProjectDetails project={project} /></div>
          </div>)}
        </div>
        <aside className="work-details-sticky" aria-live="polite"><ProjectDetails project={activeProject} /></aside>
      </div>
      <div className="all-projects page-frame"><span className="corner-marker marker-bottom-left" /><span className="corner-marker marker-bottom-right" /><a href="https://github.com/Bisheswar-94?tab=repositories" target="_blank" rel="noreferrer">See all repositories <ArrowIcon diagonal /></a></div>
    </section>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  return <div className="project-writeup" key={project.number}>
    <p className="project-number-label">— {project.category}</p><h3>{project.title}</h3><p className="project-summary">{project.description}</p>
    <ul>{project.details.map((detail) => <li key={detail}><span>✦</span>{detail}</li>)}</ul>
    <div className="project-tech">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
    <a className="project-repo-link" href={project.href} target="_blank" rel="noreferrer">View repository <ArrowIcon diagonal /></a>
  </div>;
}

function FieldNotes() {
  return (
    <section className="field-notes page-frame" id="journey" aria-labelledby="field-notes-title">
      <div className="field-notes-heading" data-reveal><p className="eyebrow">THE PROCESS BEHIND THE PROJECTS</p><h2 id="field-notes-title">Observe. Explore. <em>Repeat.</em></h2><p>Building a cybersecurity foundation means making time to study how systems work before trying to change them.</p></div>
      <div className="notes-grid">
        <PointerCard className="note-card note-card-main" data-reveal><div className="note-art note-art-study"><span className="note-orbit" /><img src="/assets/images/profile.jpg" alt="Bisheswar Bhattacharjee" loading="lazy" /></div><div className="note-copy"><p className="eyebrow">01 / LEARN</p><h3>Computer Science<br />& Engineering</h3><p>Growing my grounding in programming, operating systems, and network fundamentals.</p></div></PointerCard>
        <PointerCard className="note-card" data-reveal><div className="note-art note-art-network"><img src="/assets/images/cyber-analyst.jpg" alt="Person working at a computer in a dim room" loading="lazy" /></div><div className="note-copy"><p className="eyebrow">02 / INSPECT</p><h3>Follow what the system is telling you.</h3><p>Read traffic, map relationships, and build a clear picture before drawing conclusions.</p></div></PointerCard>
        <PointerCard className="note-card" data-reveal><div className="note-art note-art-threshold"><img src="/assets/images/security-code.jpg" alt="Code displayed on a laptop in a dark workspace" loading="lazy" /></div><div className="note-copy"><p className="eyebrow">03 / BUILD</p><h3>Small experiments.<br />Useful evidence.</h3><p>Turn security concepts into simple tools that can be repeated and reviewed.</p></div></PointerCard>
      </div>
    </section>
  );
}

function Certificates() {
  return (
    <section className="certificates-section page-frame" id="certificates" aria-labelledby="certificates-title">
      <div className="field-notes-heading" data-reveal><p className="eyebrow">MILESTONES ALONG THE WAY</p><h2 id="certificates-title">Proof of <em>practice.</em></h2><p>A few things I have learned, built, and taken part in.</p></div>
      <div className="certificate-gallery" data-reveal>
        <div className="certificate-rope" aria-hidden="true" />
        {certificates.map((certificate, index) => {
          const card = <>
            <span className="certificate-string" aria-hidden="true" />
            <span className="certificate-pin" aria-hidden="true" />
            <div className="certificate-paper">
              {certificate.image ? <img src={certificate.image} alt={`${certificate.title} certificate`} loading="lazy" /> : <iframe src={`/assets/certificates/${certificate.file}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`} title={`${certificate.title} certificate preview`} loading="lazy" />}
            </div>
            <div className="certificate-caption"><span>0{index + 1} / CERTIFICATE</span><h3>{certificate.title}</h3><p>{certificate.issuer} · {certificate.detail}</p></div>
          </>;
          return certificate.file ? <a className={`certificate-hanger certificate-hanger-${index + 1}`} key={certificate.title} href={`/assets/certificates/${certificate.file}`} target="_blank" rel="noreferrer" aria-label={`Open ${certificate.title} PDF`}>{card}</a> : <div className={`certificate-hanger certificate-hanger-${index + 1}`} key={certificate.title}>{card}</div>;
        })}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section page-frame" id="contact" data-reveal>
      <div className="contact-panel"><span className="contact-glow" aria-hidden="true" /><p className="eyebrow">07 / OPEN CHANNEL</p><h2>Good questions<br />make <em>stronger systems.</em></h2><p>I’m open to conversations about cybersecurity, networking, and learning through real projects.</p><a className="button button-soft magnetic-target" href="mailto:bisheswarbhattacharjee@gmail.com">Start a conversation <span className="button-arrow"><ArrowIcon diagonal /></span></a></div>
    </section>
  );
}

export default function App() {
  const activeSection = usePortfolioMotion();

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="page-stripes" aria-hidden="true"><span /><span /></div>
    <WandCursor />
    <SoundEffects />
    <Header activeSection={activeSection} />
    <main id="main">
      <Hero />
      <Bento />
      <Expertise />
      <WorkShowcase />
      <FieldNotes />
      <Certificates />
      <Contact />
    </main>
    <footer className="site-footer page-frame"><a href="#home" className="footer-mark">BB</a><p>© {new Date().getFullYear()} Bisheswar Bhattacharjee · Built with curiosity and care.</p><a className="footer-top" href="#home">Back to top <ArrowIcon diagonal /></a></footer>
  </>;
}
