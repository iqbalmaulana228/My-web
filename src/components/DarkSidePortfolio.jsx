import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  AudioLines,
  Boxes,
  Braces,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Clapperboard,
  Code2,
  Cpu,
  FileText,
  Folder,
  Github,
  Hand,
  Linkedin,
  Music2,
  Pause,
  Play,
  ScanText,
  Terminal,
  Wallet,
  Workflow,
  Zap
} from 'lucide-react';
import DarkSideCharacter from './DarkSideCharacter.jsx';
import './DarkSidePortfolio.css';

const GITHUB = 'https://github.com/iqbalmaulana228';
const LINKEDIN = 'https://www.linkedin.com/in/muhammad-iqbal-maulana228';

const navItems = [
  { id: 'profile', label: 'PROFILE', number: '01' },
  { id: 'stack', label: 'LOADOUT', number: '02' },
  { id: 'projects', label: 'BUILDS', number: '03' },
  { id: 'journey', label: 'LOGBOOK', number: '04' },
  { id: 'contact', label: 'CONTACT', number: '05' }
];

const projects = [
  {
    id: 'docuflow',
    name: 'DocuFlow',
    kind: 'DOCUMENT WORKSPACE',
    icon: FileText,
    summary: 'Browser-local PDF and document workspace with merge, split, page organization, conversion, thumbnails, and live page reordering.',
    stack: ['PDF tools', 'Browser processing', 'JavaScript'],
    url: GITHUB + '/DocuFlow',
    live: 'https://docuflow-document.hatchable.site'
  },
  {
    id: 'ourplans',
    name: 'OurPlans',
    kind: 'FULL-STACK WORKSPACE',
    icon: Workflow,
    summary: 'Wedding-planning workspace and mobile-first guest concierge with checklist, budget, vendors, RSVP, seating, timeline, calendar, and Gemini-assisted planning.',
    stack: ['Supabase', 'PostgreSQL', 'Vercel Functions', 'Gemini'],
    url: GITHUB + '/OurPlans',
    live: 'https://ourplans-git-main-iqbals-projects-2357f242.vercel.app'
  },
  {
    id: 'gemclip',
    name: 'Gemclip',
    kind: 'AI MEDIA TOOL',
    icon: Clapperboard,
    summary: 'Local YouTube-to-short-clips workflow. Gemini selects highlights while OpenCV and FFmpeg render vertical, square, and landscape clips.',
    stack: ['Python', 'Gemini API', 'OpenCV', 'FFmpeg'],
    url: GITHUB + '/gemclip'
  },
  {
    id: 'wa-extractor',
    name: 'WhatsApp Document Extractor',
    kind: 'DOCUMENT AUTOMATION',
    icon: ScanText,
    summary: 'WhatsApp bot that extracts structured data from Indonesian identity and education documents, with TXT and JSON output.',
    stack: ['Python', 'OCR', 'Google Apps Script', 'JSON'],
    url: GITHUB + '/wa-dokumen-extractor-bot'
  },
  {
    id: 'finance',
    name: 'Daily Financial Tracker',
    kind: 'MOBILE APP',
    icon: Wallet,
    summary: 'Offline-first finance app with transaction logs, spending charts, monthly budgets, savings goals, and local device storage.',
    stack: ['React Native', 'Expo', 'TypeScript', 'AsyncStorage'],
    url: GITHUB + '/daily-financial-tracker'
  },
  {
    id: 'handtracking',
    name: 'Hand Tracking Simulation',
    kind: 'COMPUTER VISION LAB',
    icon: Hand,
    summary: 'Real-time hand tracking and anti-gravity experiment using hand landmarks, rubber-band physics, and audiovisual effects.',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'Pygame'],
    url: GITHUB + '/handtrackingTest'
  }
];

const stacks = {
  languages: ['JavaScript', 'TypeScript', 'Python', 'C++', 'SQL'],
  web: ['HTML', 'CSS', 'React', 'Node.js', 'Next.js'],
  tooling: ['Git', 'GitHub', 'VS Code', 'Vercel', 'MongoDB']
};

const stackLabels = {
  languages: 'LANGUAGE MODULES',
  web: 'INTERFACE MODULES',
  tooling: 'SYSTEM TOOLS'
};

const journey = [
  {
    number: '01',
    title: 'APPLICATIONS',
    text: 'Building browser-based tools, productivity apps, and full-stack workspaces.',
    tags: 'WEB / MOBILE / FULL-STACK',
    icon: Boxes
  },
  {
    number: '02',
    title: 'AUTOMATION',
    text: 'Reducing manual work through document processing, OCR, data transformation, and workflow automation.',
    tags: 'OCR / EXTRACTION / WORKFLOW',
    icon: Workflow
  },
  {
    number: '03',
    title: 'AI EXPERIMENTS',
    text: 'Exploring AI-assisted media workflows, transcript processing, computer vision, and useful integrations.',
    tags: 'GEMINI / OPENCV / AI TOOLS',
    icon: Cpu
  }
];

function scrollToSection(id) {
  document.getElementById('ds-' + id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function SectionHeading({ index, label, description }) {
  return (
    <div className="ds-section-heading">
      <div>
        <span className="ds-section-index">{index} <i>//</i> {label}</span>
        <h2>{label === 'LOADOUT' ? 'TOOLS THAT MOVE' : label === 'BUILDS' ? 'SELECTED BUILDS' : label === 'LOGBOOK' ? 'ALWAYS IN MOTION' : 'OPEN CHANNEL'}</h2>
      </div>
      <p>{description}</p>
    </div>
  );
}

function CassettePlayer({ playing, onToggle }) {
  return (
    <div className="ds-cassette-card">
      <div className="ds-card-topline">
        <span><AudioLines size={14} /> SIGNAL PLAYER</span>
        <b>VISUAL MODE</b>
      </div>
      <div className="ds-cassette-shell">
        <div className="ds-cassette-top">
          <span>IQB / 092</span>
          <span>CHROME TAPE · SIDE A</span>
          <span>90 MIN</span>
        </div>
        <div className="ds-cassette-window">
          <div className="ds-tape-reel ds-tape-reel--left"><i /></div>
          <div className="ds-tape-track"><i /></div>
          <div className="ds-tape-reel ds-tape-reel--right"><i /></div>
        </div>
        <div className="ds-cassette-label">
          <strong>BUILD / TEST / ITERATE</strong>
          <span>NO SKIP · NO SHORTCUT</span>
        </div>
        <div className="ds-cassette-bottom">
          <span>TYPE II / CHROME</span>
          <span>STEREO 02</span>
          <span>00:14 / ∞</span>
        </div>
      </div>
      <div className="ds-player-controls">
        <button type="button" className="ds-control-button" onClick={onToggle} aria-label={playing ? 'Pause visualizer' : 'Play visualizer'}>
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
        <div className={'ds-equalizer' + (playing ? ' is-playing' : '')} aria-label={playing ? 'Visualizer active' : 'Visualizer paused'}>
          {Array.from({ length: 20 }, (_, index) => <i key={index} style={{ '--bar-index': index }} />)}
        </div>
        <span className="ds-player-state">{playing ? 'SIGNAL ACTIVE' : 'STANDBY'}</span>
      </div>
    </div>
  );
}

export default function DarkSidePortfolio({ active = true }) {
  const [activeSection, setActiveSection] = useState('profile');
  const [stackGroup, setStackGroup] = useState('languages');
  const [selectedProject, setSelectedProject] = useState(null);
  const [command, setCommand] = useState('');
  const [commandOutput, setCommandOutput] = useState('READY. ENTER /HELP TO VIEW COMMANDS.');
  const [visualizerPlaying, setVisualizerPlaying] = useState(true);

  useEffect(() => {
    if (!active || !('IntersectionObserver' in window)) return undefined;

    const nodes = navItems
      .map((item) => document.getElementById('ds-' + item.id))
      .filter(Boolean);

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible[0]) setActiveSection(visible[0].target.id.replace('ds-', ''));
    }, { threshold: [0.2, 0.45, 0.7], rootMargin: '-18% 0px -42% 0px' });

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [active]);

  const navigate = (id) => {
    setActiveSection(id);
    scrollToSection(id);
  };

  const runCommand = () => {
    const token = command.trim().toLowerCase().split(/\s+/)[0].replace(/^\/+/, '');
    const sections = {
      whoami: 'profile',
      profile: 'profile',
      projects: 'projects',
      stack: 'stack',
      loadout: 'stack',
      journey: 'journey',
      logbook: 'journey',
      contact: 'contact'
    };

    if (token === 'help') {
      setCommandOutput('COMMANDS: /WHOAMI /PROJECTS /STACK /JOURNEY /GITHUB /CONTACT');
    } else if (token === 'github' || token === 'gh') {
      setCommandOutput('OPENING GITHUB / IQBALMAULANA228');
      window.open(GITHUB, '_blank', 'noopener,noreferrer');
    } else if (sections[token]) {
      setCommandOutput('ROUTE LOCKED: /DS-' + sections[token].toUpperCase());
      navigate(sections[token]);
    } else {
      setCommandOutput('UNKNOWN COMMAND. TRY /HELP.');
    }
  };

  return (
    <div className="dark-side-portfolio" data-active={active ? 'true' : 'false'}>
      <div className="ds-halftone" aria-hidden="true" />
      <div className="ds-scanlines" aria-hidden="true" />

      <header className="ds-topbar">
        <a className="ds-brand flex items-center gap-2" href="#ds-profile" onClick={(event) => { event.preventDefault(); navigate('profile'); }}>
          <span className="ds-brand-mark">IM<span>®</span></span>
          <span className="ds-brand-copy">IQBAL<span>.EXE</span></span>
        </a>

        <nav className="ds-nav" aria-label="Dark Side navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={'#ds-' + item.id}
              className={activeSection === item.id ? 'is-active' : ''}
              onClick={(event) => { event.preventDefault(); navigate(item.id); }}
            >
              <small>{item.number}</small>{item.label}
            </a>
          ))}
        </nav>

        <div className="ds-rec">
          <i />
          <span>REC</span>
          <b>00:14:22</b>
        </div>
      </header>

      <main className="ds-shell">
        <section className="ds-hero" id="ds-profile">
          <div className="ds-hero-copy">
            <div className="ds-hero-kicker">
              <span className="ds-kicker-pulse" />
              <span>ALTERNATE IDENTITY / SYSTEM 092</span>
              <b>ID // 092-ZZZ</b>
            </div>

            <div className="ds-hero-title-wrap">
              <span className="ds-hero-overline">THE DEVELOPER AFTER HOURS</span>
              <h1>MAKE<br /><em>NOISE.</em><br />MAKE <span>TOOLS.</span></h1>
              <div className="ds-title-mark">↘</div>
            </div>

            <div className="ds-nameplate">
              <span>OPERATOR / 001</span>
              <strong>MUHAMMAD IQBAL MAULANA</strong>
            </div>
            <p className="ds-hero-description">
              Informatics Engineering student turning everyday problems into usable software.
              Focused on web applications, automation, document intelligence, and practical AI workflows.
            </p>

            <div className="ds-hero-actions">
              <a className="ds-button ds-button--lime" href="#ds-projects" onClick={(event) => { event.preventDefault(); navigate('projects'); }}>
                VIEW BUILDS <ArrowDownRight size={17} />
              </a>
              <a className="ds-button ds-button--dark" href={GITHUB} target="_blank" rel="noreferrer">
                <Github size={16} /> GITHUB PROFILE <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="ds-hero-footnote">
              <span><i /> AVAILABLE FOR THE NEXT BUILD</span>
              <span>BUILD · LEARN · ITERATE</span>
            </div>
          </div>

          <div className="ds-hero-character">
            <div className="ds-character-frame">
              <div className="ds-character-frame-top">
                <span>3D AGENT / ACTIVE DISPLAY</span>
                <span>RENDER_001</span>
              </div>
              <div className="ds-character-backdrop">
                <div className="ds-character-scan" />
                <div className="ds-character-cross ds-character-cross--one" />
                <div className="ds-character-cross ds-character-cross--two" />
                <div className="ds-character-stamp">MOVE<br />FAST<br /><b>STAY<br />CURIOUS</b></div>
                <DarkSideCharacter active={active} />
                <div className="ds-character-id">092<br /><span>UNIT</span></div>
                <div className="ds-character-side-tag">URBAN COURIER / MK-II</div>
              </div>
              <div className="ds-character-frame-bottom">
                <span><i /> MODEL ONLINE</span>
                <span>ROTATE / POINTER CONTROL</span>
              </div>
            </div>
            <div className="ds-character-caption">
              <div><small>FIELD AGENT</small><strong>THE BUILDER</strong></div>
              <div><small>LOADOUT</small><strong>IDEAS → SYSTEMS</strong></div>
            </div>
            <div className="ds-caution-tape" aria-hidden="true">CAUTION / KEEP CREATING / CAUTION / KEEP CREATING /</div>
          </div>
        </section>

        <section className="ds-bento-grid" aria-label="Profile details">
          <article className="ds-bento-card ds-identity-card">
            <div className="ds-card-topline"><span><Braces size={14} /> IDENTITY FILE</span><b>FILE_001</b></div>
            <div className="ds-identity-main">
              <span>NOT A FINISHED PRODUCT.</span>
              <h2>STILL<br /><em>BUILDING.</em></h2>
            </div>
            <p>Learning by making real things. Shipping small systems, then improving the parts that matter.</p>
            <div className="ds-identity-bottom"><span>STATUS / ALWAYS LEARNING</span><span>↗ 01</span></div>
          </article>

          <CassettePlayer playing={visualizerPlaying} onToggle={() => setVisualizerPlaying((value) => !value)} />

          <article className="ds-bento-card ds-signal-card">
            <div className="ds-card-topline"><span><Zap size={14} /> CURRENT SIGNAL</span><b>SYS.ONLINE</b></div>
            <div className="ds-signal-code">0x092 / ACTIVE</div>
            <h3>TURNING<br />FRICTION INTO<br /><em>FLOW.</em></h3>
            <div className="ds-signal-metrics">
              <div><strong>{projects.length.toString().padStart(2, '0')}</strong><span>SELECTED BUILDS</span></div>
              <div><strong>{Object.keys(stacks).length.toString().padStart(2, '0')}</strong><span>STACK GROUPS</span></div>
            </div>
            <span className="ds-barcode" aria-label="Decorative barcode">|||| ||| || |||| |||</span>
          </article>
        </section>

        <section className="ds-section" id="ds-stack">
          <SectionHeading
            index="02"
            label="LOADOUT"
            description="Tools, languages, and platforms used across current experiments and shipped work."
          />
          <div className="ds-loadout-layout">
            <div className="ds-loadout-copy">
              <span className="ds-micro-label">SELECT EQUIPMENT / CATEGORY</span>
              <h3>THE RIGHT<br /><em>TOOLS</em><br />FOR THE JOB.</h3>
              <p>Different problems need different tools. The stack changes with the work.</p>
              <div className="ds-loadout-barcode">STACK // 092-DEV-01</div>
            </div>
            <div className="ds-loadout-panel">
              <div className="ds-loadout-tabs" role="tablist" aria-label="Technology categories">
                {Object.keys(stacks).map((group, index) => (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={stackGroup === group}
                    className={stackGroup === group ? 'is-active' : ''}
                    key={group}
                    onClick={() => setStackGroup(group)}
                  >
                    <small>0{index + 1}</small>{group.toUpperCase()}
                  </button>
                ))}
              </div>
              <div className="ds-loadout-title"><span>{stackLabels[stackGroup]}</span><b>PACKAGE // {stacks[stackGroup].length.toString().padStart(2, '0')}</b></div>
              <div className="ds-tech-grid" key={stackGroup}>
                {stacks[stackGroup].map((item, index) => (
                  <div className="ds-tech-chip" key={item} style={{ '--chip-index': index }}>
                    <span>{String(index + 1).padStart(2, '0')}</span>{item}<Check size={13} />
                  </div>
                ))}
              </div>
              <div className="ds-loadout-footer"><span>PACKAGE.JSON / VERIFIED STACK</span><span>BUILD · TEST · ITERATE</span></div>
            </div>
          </div>
        </section>

        <section className="ds-section" id="ds-projects">
          <SectionHeading
            index="03"
            label="BUILDS"
            description="Selected public projects and experiments. Each one started with a problem worth solving."
          />
          <div className="ds-project-intro">
            <div><span className="ds-micro-label">REPOSITORY INDEX</span><h3>WORK<br /><em>IN PROGRESS.</em></h3></div>
            <a className="ds-inline-link" href={GITHUB + '?tab=repositories'} target="_blank" rel="noreferrer">ALL REPOSITORIES <ArrowUpRight size={15} /></a>
          </div>

          <div className="ds-project-grid">
            {projects.map((project, index) => {
              const ProjectIcon = project.icon;
              return (
                <article className={'ds-project-card' + (selectedProject?.id === project.id ? ' is-selected' : '')} key={project.id} style={{ '--project-index': index }}>
                  <div className="ds-project-topline">
                    <span>PROJECT / {String(index + 1).padStart(2, '0')}</span>
                    <span className="ds-project-live"><i /> PUBLIC REPO</span>
                  </div>
                  <div className="ds-project-icon"><ProjectIcon size={21} strokeWidth={1.8} /></div>
                  <span className="ds-project-kind">{project.kind}</span>
                  <h3>{project.name}</h3>
                  <p>{project.summary}</p>
                  <div className="ds-project-tags">{project.stack.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <div className="ds-project-actions">
                    <button type="button" onClick={() => setSelectedProject(selectedProject?.id === project.id ? null : project)}>
                      {selectedProject?.id === project.id ? 'CLOSE NOTES' : 'PROJECT NOTES'} <ChevronRight size={13} />
                    </button>
                    <a href={project.url} target="_blank" rel="noreferrer" aria-label={'Open ' + project.name + ' source on GitHub'}><Github size={15} /><ArrowUpRight size={12} /></a>
                  </div>
                </article>
              );
            })}
          </div>

          {selectedProject && (
            <div className="ds-project-detail">
              <div>
                <span className="ds-micro-label">PROJECT FILE / {selectedProject.id.toUpperCase()}</span>
                <h3>{selectedProject.name}</h3>
                <p>{selectedProject.summary}</p>
              </div>
              <div className="ds-detail-actions">
                {selectedProject.live && <a href={selectedProject.live} target="_blank" rel="noreferrer">LIVE BUILD <ArrowUpRight size={14} /></a>}
                <a href={selectedProject.url} target="_blank" rel="noreferrer">SOURCE <ArrowUpRight size={14} /></a>
                <button type="button" onClick={() => setSelectedProject(null)} aria-label="Close project detail">×</button>
              </div>
            </div>
          )}
        </section>

        <section className="ds-section" id="ds-journey">
          <SectionHeading
            index="04"
            label="LOGBOOK"
            description="A few directions that keep the work moving: useful applications, less manual work, and better experiments."
          />
          <div className="ds-journey-heading">
            <span className="ds-micro-label">FIELD NOTES / 2026</span>
            <h3>NOT A STRAIGHT<br /><em>LINE.</em></h3>
            <span className="ds-journey-stamp">KEEP<br />MOVING ↗</span>
          </div>
          <div className="ds-journey-grid">
            {journey.map((item) => {
              const JourneyIcon = item.icon;
              return (
                <article className="ds-journey-card" key={item.number}>
                  <div className="ds-journey-card-top"><span>TRACK_{item.number}</span><JourneyIcon size={20} /></div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <div className="ds-journey-card-foot"><span>{item.tags}</span><b>↗</b></div>
                </article>
              );
            })}
          </div>
          <div className="ds-build-loop">
            <span>THE LOOP</span>
            <strong>BUILD <i>→</i> TEST <i>→</i> ITERATE <i>→</i> REPEAT</strong>
            <span>NO FINAL FORM</span>
          </div>
        </section>

        <section className="ds-section" id="ds-contact">
          <SectionHeading
            index="05"
            label="CONTACT"
            description="Open source work, technical discussions, or opportunities to build something useful."
          />
          <div className="ds-contact-layout">
            <div className="ds-contact-copy">
              <span className="ds-micro-label">OPEN CHANNEL / 24·7</span>
              <h3>LET'S MAKE<br /><em>SOMETHING.</em></h3>
              <p>Connect through GitHub or LinkedIn. The next interesting project usually starts with a conversation.</p>
              <div className="ds-contact-links">
                <a href={GITHUB} target="_blank" rel="noreferrer"><Github size={18} /><span><small>GITHUB</small><strong>@iqbalmaulana228</strong></span><ArrowUpRight size={16} /></a>
                <a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={18} /><span><small>LINKEDIN</small><strong>Professional profile</strong></span><ArrowUpRight size={16} /></a>
              </div>
            </div>
            <div className="ds-terminal-card">
              <div className="ds-terminal-head">
                <span><Terminal size={14} /> COMMAND DECK</span>
                <b><i /> SYS.ONLINE</b>
              </div>
              <div className="ds-terminal-screen">
                <span className="ds-terminal-prompt">iqbal@after-hours:~$</span>
                <p>{commandOutput}</p>
                <div className="ds-terminal-input-row">
                  <span>/</span>
                  <input
                    value={command}
                    onChange={(event) => setCommand(event.target.value)}
                    onKeyDown={(event) => { if (event.key === 'Enter') runCommand(); }}
                    placeholder="help, projects, stack..."
                    aria-label="Terminal command"
                  />
                  <button type="button" onClick={runCommand} aria-label="Run terminal command"><ArrowUpRight size={16} /></button>
                </div>
              </div>
              <div className="ds-terminal-foot"><span>TYPE /HELP FOR COMMANDS</span><span>EXIT CODE / 000</span></div>
            </div>
          </div>
        </section>

        <footer className="ds-footer">
          <span>© {new Date().getFullYear()} MUHAMMAD IQBAL MAULANA</span>
          <span>DESIGNED TO KEEP MOVING <b>◆</b> BUILT WITH REACT / THREE.JS</span>
          <a href={GITHUB} target="_blank" rel="noreferrer">SOURCE / GITHUB <ArrowUpRight size={13} /></a>
        </footer>
      </main>
    </div>
  );
}
