import { useEffect, useState, type HTMLAttributes, type PointerEvent as ReactPointerEvent } from 'react';

type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  href: string;
  image: string;
  featured?: boolean;
};

const projects: Project[] = [
  {
    number: '01',
    title: 'Network Vulnerability Scanner',
    category: 'NETWORK SECURITY / PYTHON',
    description: 'Maps reachable services, inspects banners, and writes clear TXT and JSON findings for review.',
    tags: ['Python', 'TCP', 'Service discovery'],
    href: 'https://github.com/Bisheswar-94/Python-Network-Vulnerability-Scanner',
    image: '/assets/images/network-hall.webp',
    featured: true,
  },
  {
    number: '02',
    title: 'ARP Network Mapper',
    category: 'NETWORK DISCOVERY',
    description: 'Finds active devices on a local network and maps their IP and MAC addresses.',
    tags: ['Scapy', 'ARP', 'Python'],
    href: 'https://github.com/Bisheswar-94/Python-ARP-Network-Mapper',
    image: '/assets/images/threshold.webp',
  },
  {
    number: '03',
    title: 'HTTP Header Analyzer',
    category: 'WEB SECURITY',
    description: 'Reviews response headers and flags protections such as CSP and HSTS when they are missing.',
    tags: ['HTTP', 'CSP', 'HSTS'],
    href: 'https://github.com/Bisheswar-94/Python-HTTP-Header-Analyzer',
    image: '/assets/images/network-hall.webp',
  },
  {
    number: '04',
    title: 'Advanced Port Scanner',
    category: 'SECURITY AUTOMATION',
    description: 'Combines TCP scanning, service detection, and banner collection in a multithreaded workflow.',
    tags: ['TCP', 'Threads', 'Python'],
    href: 'https://github.com/Bisheswar-94/Python-Advanced-Port-Scanner',
    image: '/assets/images/threshold.webp',
  },
];

const skillGroups = [
  { title: 'Languages & scripting', symbol: '</>', items: ['Python', 'JavaScript', 'HTML', 'CSS', 'SQL'] },
  { title: 'Networks', symbol: '↗', items: ['TCP/IP', 'DNS', 'Nmap', 'Wireshark', 'Scapy', 'tcpdump'] },
  { title: 'Security', symbol: '◇', items: ['Web security', 'HTTP & TLS', 'Burp Suite', 'OWASP ZAP', 'Kali Linux'] },
  { title: 'Systems & workflow', symbol: '⌘', items: ['Linux', 'Git', 'GitHub', 'Docker', 'Automation'] },
];

const navItems = [
  { label: 'Overview', href: '#overview' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projects', href: '#work' },
  { label: 'Journey', href: '#journey' },
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" className="arrow-icon" viewBox="0 0 16 16" fill="none">
      {diagonal ? <path d="M4 12 12 4M5 4h7v7" /> : <path d="M2.5 8h10m-4-4 4 4-4 4" />}
    </svg>
  );
}

function useRevealAndSectionSpy() {
  const [activeSection, setActiveSection] = useState('#overview');

  useEffect(() => {
    const revealTargets = document.querySelectorAll<HTMLElement>('[data-reveal]');
    document.documentElement.classList.add('js-ready');
    if (!('IntersectionObserver' in window)) {
      revealTargets.forEach((element) => element.classList.add('is-visible'));
      return;
    }
    const revealObserver = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
    );
    revealTargets.forEach((element) => revealObserver.observe(element));

    const sections = document.querySelectorAll<HTMLElement>('main section[id]');
    const sectionObserver = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`);
      }),
      { rootMargin: '-28% 0px -60% 0px' },
    );
    sections.forEach((section) => sectionObserver.observe(section));

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
      document.documentElement.classList.remove('js-ready');
    };
  }, []);

  return activeSection;
}

function SiteHeader({ activeSection }: { activeSection: string }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Bisheswar Bhattacharjee, back to top">
        <span className="brand-mark">BB</span>
        <span className="brand-name">Bisheswar Bhattacharjee</span>
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <a key={item.href} href={item.href} aria-current={activeSection === item.href ? 'location' : undefined}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="header-contact" href="#contact">Let’s talk <ArrowIcon diagonal /></a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="mobile-nav"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? 'Close' : 'Menu'} <span aria-hidden="true">{menuOpen ? '−' : '+'}</span>
      </button>
      {menuOpen && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
          ))}
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
      )}
    </header>
  );
}

function PointerCard({ children, className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  function moveLight(event: ReactPointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--light-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--light-y', `${event.clientY - rect.top}px`);
  }

  return <div {...props} className={`pointer-card ${className}`} onPointerMove={moveLight}>{children}</div>;
}

function NetworkOrb() {
  return (
    <div className="network-orb" aria-hidden="true">
      <div className="orb-core" />
      <div className="orb-latitude latitude-one" />
      <div className="orb-latitude latitude-two" />
      <div className="orb-latitude latitude-three" />
      <div className="orb-longitude longitude-one" />
      <div className="orb-longitude longitude-two" />
      <i className="orb-node orb-node-one" />
      <i className="orb-node orb-node-two" />
      <i className="orb-node orb-node-three" />
      <i className="orb-node orb-node-four" />
    </div>
  );
}

function Hero() {
  return (
    <section className="hero page-width" id="top" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow"><span className="live-dot" /> CYBERSECURITY · NETWORKING · CSE</p>
        <h1 id="hero-title">Curious about<br />how systems <span>break.</span></h1>
        <p className="hero-intro">
          I’m Bisheswar Bhattacharjee, a CSE student learning to understand networks, find weak spots, and build practical security tools.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">See what I’m building <ArrowIcon diagonal /></a>
          <a className="button button-secondary" href="/assets/resume/Bisheswar_Bhattacharjee_CV.pdf" download>Résumé <ArrowIcon /></a>
        </div>
        <div className="hero-note"><span className="note-line" /> Learning through labs, code, and careful testing.</div>
      </div>
      <PointerCard className="hero-portrait" data-reveal>
        <div className="portrait-topline"><span>FIELD NOTES / 2026</span><span className="availability"><i /> AVAILABLE TO CONNECT</span></div>
        <img src="/assets/images/profile.jpg" alt="Portrait of Bisheswar Bhattacharjee" width="700" height="850" fetchPriority="high" />
        <div className="portrait-caption"><strong>Bisheswar Bhattacharjee</strong><span>Security learner · Network explorer</span></div>
        <span className="portrait-index">BB / 01</span>
        <div className="portrait-float float-a">Python + security</div>
        <div className="portrait-float float-b">Build / test / learn</div>
      </PointerCard>
    </section>
  );
}

function Overview() {
  return (
    <section className="overview page-width" id="overview" aria-label="Portfolio overview">
      <PointerCard className="bento-card about-card" data-reveal>
        <div className="card-heading"><span className="card-index">01 / ABOUT</span><span className="mini-symbol">↗</span></div>
        <h2>Learn the system.<br /><span>Then secure it.</span></h2>
        <p>I learn by building small tools, exploring Linux, inspecting network traffic, and documenting what I find. My approach is practical: understand what a system does, look for what can go wrong, and make the evidence useful.</p>
        <a className="text-link" href="#journey">A little more about me <ArrowIcon diagonal /></a>
      </PointerCard>

      <PointerCard className="bento-card focus-card" data-reveal>
        <div className="card-heading"><span className="card-index">02 / CURRENT FOCUS</span><span className="focus-icon">⌁</span></div>
        <p className="focus-label">Studying the edges</p>
        <h3>Network defense<br />& web security</h3>
        <div className="focus-rule"><span /></div>
        <p className="card-muted">TCP/IP · HTTP · attack surface · mitigation</p>
      </PointerCard>

      <PointerCard className="bento-card globe-card" data-reveal>
        <div className="card-heading"><span className="card-index">03 / NETWORK VIEW</span><span className="card-muted">LOCAL ↔ GLOBAL</span></div>
        <NetworkOrb />
        <div className="globe-caption"><strong>Every packet has a path.</strong><span>Learning to read the signals.</span></div>
      </PointerCard>

      <PointerCard className="bento-card toolbox-card" data-reveal>
        <div className="card-heading"><span className="card-index">04 / TOOLKIT</span><span className="card-muted">IN PRACTICE</span></div>
        <div className="toolbox-cloud">
          {['Python', 'Linux', 'Nmap', 'Wireshark', 'Scapy', 'Burp Suite', 'TCP/IP', 'Git'].map((tool, index) => (
            <span className={`tool-chip tool-chip-${index % 4}`} key={tool}>{tool}</span>
          ))}
        </div>
        <p className="toolbox-note">Tools are useful when you know what question to ask.</p>
      </PointerCard>

      <PointerCard className="bento-card status-card" data-reveal>
        <div className="card-heading"><span className="card-index">05 / PRACTICE STATUS</span><span className="status-emblem">●</span></div>
        <div className="status-count">04</div>
        <h3>Security projects</h3>
        <p className="card-muted">Small, focused builds for learning how systems behave.</p>
        <a className="text-link" href="#work">Open project log <ArrowIcon diagonal /></a>
      </PointerCard>
    </section>
  );
}

function Expertise() {
  return (
    <section className="expertise page-width section-block" id="expertise" aria-labelledby="expertise-title">
      <div className="section-head" data-reveal>
        <div><p className="eyebrow">A PRACTICAL TOOLKIT</p><h2 id="expertise-title">Skills I’m <span>building.</span></h2></div>
        <p>Hands-on tools and concepts I’m developing through projects, labs, and controlled practice.</p>
      </div>
      <div className="skill-grid">
        {skillGroups.map((group, index) => (
          <PointerCard className={`skill-card skill-card-${index + 1}`} data-reveal key={group.title}>
            <div className="skill-card-top"><span className="skill-symbol">{group.symbol}</span><span className="card-index">0{index + 1}</span></div>
            <h3>{group.title}</h3>
            <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
          </PointerCard>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <a className={`project-card${project.featured ? ' project-featured' : ''}`} href={project.href} target="_blank" rel="noreferrer" data-reveal>
      <div className="project-image" style={{ backgroundImage: `url("${project.image}")` }} />
      <div className="project-image-shade" />
      <span className="project-number">{project.number}</span>
      <div className="project-details">
        <p className="eyebrow">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <span className="project-open">View repository <ArrowIcon diagonal /></span>
      </div>
    </a>
  );
}

function Work() {
  return (
    <section className="work page-width section-block" id="work" aria-labelledby="work-title">
      <div className="section-head" data-reveal>
        <div><p className="eyebrow">SELECTED CASEWORK / 04</p><h2 id="work-title">Built to <span>understand.</span></h2></div>
        <a className="text-link all-work-link" href="https://github.com/Bisheswar-94?tab=repositories" target="_blank" rel="noreferrer">All repositories <ArrowIcon diagonal /></a>
      </div>
      <div className="project-grid">{projects.map((project) => <ProjectCard key={project.number} project={project} />)}</div>
    </section>
  );
}

function Journey() {
  return (
    <section className="journey page-width section-block" id="journey" aria-labelledby="journey-title">
      <div className="journey-intro" data-reveal>
        <p className="eyebrow">THE LONG GAME</p>
        <h2 id="journey-title">Learning by<br /><span>doing.</span></h2>
        <p>Building a foundation one project and one lab at a time.</p>
      </div>
      <div className="journey-list">
        <PointerCard className="journey-item" data-reveal>
          <span className="journey-icon">01</span>
          <div><p className="card-index">EDUCATION / ONGOING</p><h3>Computer Science & Engineering</h3><p className="card-muted">Developing a foundation in systems, programming, networks, and security.</p></div>
          <span className="journey-arrow"><ArrowIcon diagonal /></span>
        </PointerCard>
        <PointerCard className="journey-item" data-reveal>
          <span className="journey-icon">02</span>
          <div><p className="card-index">PROJECT-BASED PRACTICE</p><h3>Independent security & network projects</h3><p className="card-muted">Writing small tools to explore how systems communicate and where they can be strengthened.</p></div>
          <span className="journey-arrow"><ArrowIcon diagonal /></span>
        </PointerCard>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact page-width" id="contact" aria-labelledby="contact-title" data-reveal>
      <div className="contact-inner">
        <p className="eyebrow">07 / OPEN CHANNEL</p>
        <h2 id="contact-title">Have a system<br />to <span>think through?</span></h2>
        <p className="contact-copy">I’m open to conversations about cybersecurity, networking, and learning through real projects.</p>
        <a className="button button-primary" href="mailto:bisheswarbhattacharjee@gmail.com">Start a conversation <ArrowIcon diagonal /></a>
        <div className="contact-links">
          <a href="mailto:bisheswarbhattacharjee@gmail.com">Email</a>
          <a href="https://github.com/Bisheswar-94" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/bisheswar-bhattacharjee-4810a1337/" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const activeSection = useRevealAndSectionSpy();

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <SiteHeader activeSection={activeSection} />
      <main id="main">
        <Hero />
        <Overview />
        <Expertise />
        <Work />
        <Journey />
        <Contact />
      </main>
      <footer className="site-footer page-width">
        <a className="brand footer-brand" href="#top"><span className="brand-mark">BB</span><span>Bisheswar Bhattacharjee</span></a>
        <p>© {new Date().getFullYear()} Bisheswar Bhattacharjee</p>
        <a className="back-to-top" href="#top">Back to top <ArrowIcon diagonal /></a>
      </footer>
    </>
  );
}
