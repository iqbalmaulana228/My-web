import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowUpRight, Code2, Link2, Pause, Play, SkipBack, SkipForward, Terminal, Workflow } from 'lucide-react';
import './DarkSidePortfolio.css';

const DarkSideCharacter = lazy(() => import('./DarkSideCharacter.jsx'));

const GITHUB = 'https://github.com/iqbalmaulana228';
const LINKEDIN = 'https://www.linkedin.com/in/muhammad-iqbal-maulana228';

const sections = [
  { id: 'profile', label: '01 Profile' },
  { id: 'stack', label: '02 Stack' },
  { id: 'projects', label: '03 Repos' },
  { id: 'journey', label: '04 Build Log' },
  { id: 'contact', label: '05 Connect' },
];
const sectionIds = sections.map(s => s.id);

const projects = [
  { id: 'docuflow', name: 'DocuFlow', kind: 'Document workspace', track: 'Web', url: GITHUB + '/DocuFlow', live: 'https://docuflow-document.hatchable.site', summary: 'Browser-local PDF and document workspace with merge, split, page organization, conversion, thumbnails, and live page reordering.', stack: ['PDF tools', 'Browser processing', 'JavaScript'] },
  { id: 'ourplans', name: 'OurPlans', kind: 'Full-stack workspace', track: 'Web', url: GITHUB + '/OurPlans', live: 'https://ourplans-git-main-iqbals-projects-2357f242.vercel.app', summary: 'Wedding-planning workspace and mobile-first guest concierge with checklist, budget, vendors, RSVP, seating, timeline, calendar, and Gemini-assisted planning.', stack: ['Supabase', 'PostgreSQL', 'Vercel Functions', 'Gemini'] },
  { id: 'gemclip', name: 'Gemclip', kind: 'AI media tool', track: 'Automation / AI', url: GITHUB + '/gemclip', summary: 'Local YouTube-to-short-clips workflow. Gemini selects highlights while OpenCV and FFmpeg render vertical, square, and landscape clips.', stack: ['Python', 'Gemini API', 'OpenCV', 'FFmpeg'] },
  { id: 'wa-extractor', name: 'WhatsApp Document Extractor', kind: 'Document automation', track: 'Automation / AI', url: GITHUB + '/wa-dokumen-extractor-bot', summary: 'WhatsApp bot that extracts structured data from Indonesian identity and education documents, with TXT and JSON output.', stack: ['Python', 'OCR', 'Google Apps Script', 'JSON'] },
  { id: 'finance', name: 'Daily Financial Tracker', kind: 'Mobile app', track: 'Mobile', url: GITHUB + '/daily-financial-tracker', summary: 'Offline-first finance app with transaction logs, spending charts, monthly budgets, savings goals, and local device storage.', stack: ['React Native', 'Expo', 'TypeScript', 'AsyncStorage'] },
  { id: 'handtracking', name: 'Hand Tracking Simulation', kind: 'Computer vision lab', track: 'Vision', url: GITHUB + '/handtrackingTest', summary: 'Real-time hand tracking and anti-gravity experiment using hand landmarks, rubber-band physics, and audiovisual effects.', stack: ['Python', 'OpenCV', 'MediaPipe', 'Pygame'] },
];

const stacks = {
  languages: ['JavaScript', 'TypeScript', 'Python', 'C++', 'SQL'],
  web: ['HTML', 'CSS', 'React', 'Node.js', 'Next.js'],
  tooling: ['Git', 'GitHub', 'VS Code', 'Vercel', 'MongoDB'],
};
const stackGroups = [
  { id: 'languages', label: 'Languages' },
  { id: 'web', label: 'Web' },
  { id: 'tooling', label: 'Tooling' },
];
const techItems = [...stacks.languages, ...stacks.web, ...stacks.tooling];

const trackRows = Object.entries(
  projects.reduce((acc, p) => ({ ...acc, [p.track]: (acc[p.track] || 0) + 1 }), {})
);

const commands = [
  { name: '/whoami', description: 'Show developer profile' },
  { name: '/projects', description: 'Jump to selected repositories' },
  { name: '/stack', description: 'Inspect the technology stack' },
  { name: '/journey', description: 'Open the learning log' },
  { name: '/github', description: 'Open GitHub profile' },
  { name: '/contact', description: 'Show contact links' },
  { name: '/help', description: 'List available commands' },
];
const commandSections = new Map([
  ['whoami', 'profile'],
  ['profile', 'profile'],
  ['projects', 'projects'],
  ['stack', 'stack'],
  ['journey', 'journey'],
  ['contact', 'contact'],
]);

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function useElapsed(running) {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  const pad = n => String(n).padStart(2, '0');
  return `${pad(Math.floor(seconds / 3600))}:${pad(Math.floor(seconds / 60) % 60)}:${pad(seconds % 60)}`;
}

function useTyped(text, active, speed = 55) {
  const [out, setOut] = useState('');
  useEffect(() => {
    if (!active) return undefined;
    if (prefersReducedMotion()) {
      setOut(text);
      return undefined;
    }
    let i = 0;
    setOut('');
    const id = setInterval(() => {
      i += 1;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, active, speed]);
  return out;
}

function useCountUp(target, active, duration = 1200) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return undefined;
    if (prefersReducedMotion()) {
      setValue(target);
      return undefined;
    }
    let raf = 0;
    const start = performance.now();
    const step = now => {
      const p = Math.min((now - start) / duration, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, active, duration]);
  return value;
}

function useActiveSection() {
  const [current, setCurrent] = useState('profile');
  useEffect(() => {
    const targets = sectionIds.map(id => document.getElementById('ds-' + id)).filter(Boolean);
    const io = new IntersectionObserver(entries => {
      const best = entries
        .filter(e => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (best) setCurrent(best.target.id.slice(3));
    }, { rootMargin: '-40% 0px -50% 0px' });
    targets.forEach(t => io.observe(t));
    return () => io.disconnect();
  }, []);
  return current;
}

function SectionHead({ code, title, text }) {
  return (
    <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <span className="zzz-code">{code}</span>
        <h2 className="zzz-section-title">{title}</h2>
      </div>
      <p className="max-w-sm text-sm text-zzz-muted">{text}</p>
    </div>
  );
}

function Stat({ value, label, active }) {
  const n = useCountUp(value, active);
  return (
    <div className="zzz-card px-4 py-3">
      <strong className="block font-zzz-display text-4xl leading-none text-zzz-lime">{String(n).padStart(2, '0')}</strong>
      <span className="zzz-serial mt-2 block text-[10px]">{label}</span>
    </div>
  );
}

function Nav({ active, current, onGo }) {
  const elapsed = useElapsed(active);
  return (
    <header className="zzz-nav">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between lg:px-10">
        <div className="flex items-center justify-between gap-4">
          <a href="#ds-profile" className="zzz-logo" onClick={e => { e.preventDefault(); onGo('profile'); }}>
            <span className="zzz-logo-mark">IM</span>
            <span>Iqbal<span className="zzz-code"> .exe</span></span>
          </a>
          <span className="flex items-center gap-2 font-zzz-mono text-xs md:hidden">
            <span className="zzz-rec-dot" />REC {elapsed}
          </span>
        </div>
        <nav aria-label="Dark side sections" className="zzz-tabs flex items-center gap-2 overflow-x-auto py-2 md:py-0">
          {sections.map(s => (
            <button
              key={s.id}
              type="button"
              className="zzz-tab"
              data-active={current === s.id}
              aria-current={current === s.id ? 'true' : undefined}
              onClick={() => onGo(s.id)}
            >
              <span>{s.label}</span>
            </button>
          ))}
        </nav>
        <div className="hidden items-center gap-3 font-zzz-mono text-[11px] uppercase tracking-[0.12em] text-zzz-muted md:flex">
          <span>SYS.ONLINE</span>
          <span className="text-zzz-text">//</span>
          <span className="flex items-center gap-2 text-zzz-text"><span className="zzz-rec-dot" />REC {elapsed}</span>
        </div>
      </div>
    </header>
  );
}

function Hero({ active, onGo }) {
  const typed = useTyped('I build tools that solve real problems.', active);
  return (
    <>
      <div className="zzz-card zzz-halftone-tile flex flex-col justify-between gap-7 p-6 lg:col-span-7 lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="zzz-serial">ID // 228-IQB</span>
          <div className="zzz-barcode" aria-hidden="true" />
        </div>
        <div>
          <p className="zzz-code">Hello, world_ // Developer profile</p>
          <h1 className="zzz-h1 mt-3">
            Iqbal<br />
            <span className="zzz-h1-outline">Maulana</span>
          </h1>
          <p className="mt-5 font-zzz-display text-xl uppercase tracking-wide">Muhammad Iqbal Maulana</p>
          <p className="mt-3 max-w-xl text-[15px] text-zzz-muted">
            Informatics Engineering student exploring software development, web applications, automation, OCR, and AI-assisted workflows. I build practical tools to turn everyday problems into usable software.
          </p>
          <p className="mt-4 font-zzz-mono text-sm">
            <span className="zzz-code">~/</span> {typed}
            <span className="ml-1 inline-block h-4 w-2 bg-zzz-lime align-middle" style={{ animation: 'zzz-blink 1s steps(2, start) infinite' }} />
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="zzz-tag">Web apps</span>
            <span className="zzz-tag zzz-tag-orange">Automation</span>
            <span className="zzz-tag">OCR</span>
            <span className="zzz-tag zzz-tag-ghost">AI workflows</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-4">
          <div className="zzz-btn-wrap">
            <button type="button" className="zzz-btn" onClick={() => onGo('projects')}>
              Explore repos <ArrowUpRight size={18} />
            </button>
          </div>
          <div className="zzz-btn-wrap">
            <a href={GITHUB} target="_blank" rel="noreferrer" className="zzz-btn zzz-btn-alt">
              GitHub profile <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <Stat value={projects.length} label="Selected builds" active={active} />
          <Stat value={stacks.languages.length} label="Languages" active={active} />
          <Stat value={Object.keys(stacks).length} label="Stack groups" active={active} />
        </div>
      </div>
    </>
  );
}

function Showcase({ active }) {
  return (
    <div className="zzz-cut-wrap lg:col-span-5 lg:row-span-2">
      <div className="zzz-cut zzz-cut-lime h-full">
        <div className="zzz-cut-inner relative flex h-full min-h-[520px] flex-col overflow-hidden">
          <div className="flex items-center justify-between px-5 pt-5">
            <span className="zzz-tag">Agent // 092</span>
            <span className="font-zzz-mono text-[11px] uppercase tracking-[0.08em] text-black">ID // 228-IQB</span>
          </div>
          <div className="zzz-stage zzz-stage-grid relative mx-3 mt-3 flex-1">
            <span aria-hidden="true" className="pointer-events-none absolute right-2 top-0 select-none font-zzz-display text-[132px] leading-none text-black/15">092</span>
            <Suspense fallback={<div className="absolute inset-0 grid place-items-center font-zzz-mono text-xs uppercase text-black">Loading agent…</div>}>
              <DarkSideCharacter active={active} />
            </Suspense>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-3 px-5 pb-5 pt-4">
            <span className="zzz-sticker">Iqbal // Informatics Eng.</span>
            <span className="font-zzz-mono text-[11px] uppercase tracking-[0.08em] text-black">Move the cursor</span>
          </div>
          <div className="zzz-caution" />
        </div>
      </div>
    </div>
  );
}

function MixPanel() {
  return (
    <div className="zzz-card zzz-halftone-tile flex flex-col gap-4 p-5 lg:col-span-4">
      <div className="flex items-center justify-between">
        <span className="zzz-serial">Build mix</span>
        <span className="zzz-serial">{projects.length} repos</span>
      </div>
      {trackRows.map(([label, count], i) => (
        <div key={label} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1">
          <span className="font-zzz-ui text-sm font-semibold uppercase tracking-wide">{label}</span>
          <span className="font-zzz-mono text-xs text-zzz-muted">{String(count).padStart(2, '0')}</span>
          <div className="zzz-bar-track col-span-2">
            <div
              className={i % 2 ? 'zzz-bar-fill zzz-bar-fill-orange' : 'zzz-bar-fill'}
              style={{ '--w': `${(count / projects.length) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function Cassette() {
  const [playing, setPlaying] = useState(false);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!playing) return undefined;
    const id = setInterval(() => setTick(t => t + 1), 1000);
    return () => clearInterval(id);
  }, [playing]);

  const mm = String(Math.floor(tick / 60) % 100).padStart(2, '0');
  const ss = String(tick % 60).padStart(2, '0');

  return (
    <div className={`zzz-cassette-shell shadow-[5px_5px_0_#000] lg:col-span-3 ${playing ? 'is-playing' : ''}`}>
      <div className="mb-3 flex items-center justify-between font-zzz-mono text-[10px] uppercase tracking-[0.12em] text-zzz-muted">
        <span>Side A // build_loop</span>
        <span>No audio</span>
      </div>
      <div className="zzz-cassette-window">
        <span className="zzz-reel" />
        <div className="zzz-eq" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => <i key={i} style={{ '--i': i }} />)}
        </div>
        <span className="zzz-reel zzz-reel-b" />
      </div>
      <div className="mt-4 flex items-center justify-between gap-2">
        <div className="flex gap-2">
          <button type="button" className="zzz-tape-btn" aria-label="Rewind" onClick={() => setTick(0)}><SkipBack size={16} /></button>
          <button type="button" className="zzz-tape-btn" data-on={playing} aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying(p => !p)}>
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <button type="button" className="zzz-tape-btn" aria-label="Skip forward" onClick={() => setTick(t => t + 30)}><SkipForward size={16} /></button>
        </div>
        <span className="font-zzz-mono text-sm text-zzz-lime">{mm}:{ss}</span>
      </div>
    </div>
  );
}

function Ticker({ text, outline = false, className = '' }) {
  const copy = Array.from({ length: 3 }, () => text).join(' ◆ ') + ' ◆ ';
  return (
    <div className={`zzz-marquee py-3 font-zzz-display uppercase ${className}`}>
      <div className="zzz-marquee-track">
        {[0, 1].map(k => (
          <span key={k} aria-hidden={k === 1 ? 'true' : undefined} className={outline ? 'zzz-h1-outline' : undefined}>{copy}</span>
        ))}
      </div>
    </div>
  );
}

function StackSection() {
  const [group, setGroup] = useState('languages');
  return (
    <section id="ds-stack" className="mx-auto max-w-[1320px] px-4 py-16 lg:px-10">
      <SectionHead code="02 / STACK.JSON" title="Tools of the trade" text="Technologies and platforms listed in my GitHub profile README." />
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <span className="zzz-serial mr-2">Select node</span>
        {stackGroups.map(g => (
          <button
            key={g.id}
            type="button"
            className="zzz-tab"
            data-active={group === g.id}
            aria-pressed={group === g.id}
            onClick={() => setGroup(g.id)}
          >
            <span>{g.label}</span>
          </button>
        ))}
      </div>
      <div key={group} className="flex flex-wrap gap-3">
        {stacks[group].map((item, i) => (
          <span key={item} className="zzz-chip zzz-chip-enter" style={{ '--i': i }}>{item}</span>
        ))}
      </div>
      <div className="mt-14 border-y-2 border-black bg-zzz-lime text-black">
        <Ticker text={techItems.join(' ◆ ')} className="text-2xl" />
      </div>
      <p className="mt-6 font-zzz-mono text-xs text-zzz-muted">
        <span className="zzz-code">package.json</span> // Familiar tools. New combinations. Constant iteration.
      </p>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="ds-projects" className="mx-auto max-w-[1320px] px-4 py-16 lg:px-10">
      <SectionHead code="03 / REPOSITORIES" title="Selected builds" text="A sample of public projects and experiments from my GitHub account." />
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((p, i) => (
          <article key={p.id} className="zzz-card zzz-lift flex flex-col gap-4 p-5">
            {i === 0 && <div className="zzz-caution -mx-5 -mt-5" />}
            <div className="flex items-center justify-between gap-3">
              <span className="zzz-serial">ID // {String(i + 1).padStart(2, '0')}-ZZZ</span>
              <span className="zzz-tag zzz-tag-orange">{p.kind}</span>
            </div>
            <h3 className="font-zzz-display text-4xl uppercase leading-[0.95] tracking-tight -skew-x-8">{p.name}</h3>
            <p className="text-sm text-zzz-muted">{p.summary}</p>
            <div className="flex flex-wrap gap-2">
              {p.stack.map(t => <span key={t} className="zzz-tag zzz-tag-ghost">{t}</span>)}
            </div>
            <div className="mt-auto flex flex-wrap gap-3 pt-2">
              <div className="zzz-btn-wrap">
                <a href={p.url} target="_blank" rel="noreferrer" className="zzz-btn zzz-btn-sm">
                  Source <ArrowUpRight size={15} />
                </a>
              </div>
              {p.live && (
                <div className="zzz-btn-wrap">
                  <a href={p.live} target="_blank" rel="noreferrer" className="zzz-btn zzz-btn-sm zzz-btn-alt">
                    Live build <ArrowUpRight size={15} />
                  </a>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
      <div className="mt-12 flex justify-center">
        <div className="zzz-btn-wrap">
          <a href={GITHUB + '?tab=repositories'} target="_blank" rel="noreferrer" className="zzz-btn zzz-btn-alt">
            Open all repositories <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

function JourneySection({ active }) {
  const typed = useTyped('build -> test -> iterate', active);
  const tracks = [
    { code: 'TRACK_01', title: 'Applications', text: 'Building browser-based tools, productivity apps, and full-stack workspaces.', tags: 'web / mobile / full-stack' },
    { code: 'TRACK_02', title: 'Automation', text: 'Reducing manual work through document processing, OCR, data transformation, and workflow automation.', tags: 'ocr / extraction / workflow' },
    { code: 'TRACK_03', title: 'AI experiments', text: 'Exploring AI-assisted media workflows, transcript processing, computer vision, and useful integrations.', tags: 'gemini / opencv / ai tools' },
  ];
  return (
    <section id="ds-journey" className="mx-auto max-w-[1320px] px-4 py-16 lg:px-10">
      <SectionHead code="04 / BUILD.LOG" title="Learning in public" text="Curiosity moves between application development, data, automation, and intelligent tools." />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {tracks.map(t => (
          <div key={t.code} className="zzz-card zzz-halftone-tile zzz-lift flex min-h-[220px] flex-col gap-3 p-5">
            <span className="zzz-code">{t.code}</span>
            <h3 className="font-zzz-display text-3xl uppercase">{t.title}</h3>
            <p className="text-sm text-zzz-muted">{t.text}</p>
            <code className="mt-auto font-zzz-mono text-xs text-zzz-lime">{t.tags}</code>
          </div>
        ))}
      </div>
      <div className="zzz-card mt-6 flex items-center gap-3 px-4 py-3 font-zzz-mono text-sm">
        <span className="zzz-code">~/build.log $</span>
        <span>{typed}</span>
        <span className="inline-block h-4 w-2 bg-zzz-lime" style={{ animation: 'zzz-blink 1s steps(2, start) infinite' }} />
      </div>
      <div className="mt-12 border-y-2 border-black">
        <Ticker text="Build / Test / Iterate" outline className="text-6xl" />
        <Ticker text="Documents / Automation / AI" className="text-zzz-text text-4xl" />
      </div>
      <div className="zzz-cut-wrap mt-12">
        <div className="zzz-cut zzz-cut-lime">
          <div className="zzz-cut-inner flex flex-col items-start gap-4 p-6 text-black sm:flex-row sm:items-center sm:gap-6 sm:p-8">
            <Workflow size={36} />
            <div>
              <strong className="font-zzz-display text-3xl uppercase">Build • Learn • Iterate</strong>
              <p className="mt-1 max-w-2xl text-sm">Start with a problem. Build a working version. Test it. Improve the next one.</p>
            </div>
            <span className="zzz-sticker sm:ml-auto">EOF</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection({ onGo }) {
  const [value, setValue] = useState('');
  const [output, setOutput] = useState('Type /help and press Enter to inspect available commands.');

  const run = raw => {
    const token = raw.trim().toLowerCase().split(/\s+/)[0].replace(/^\/+/, '');
    if (token === 'github' || token === 'gh') {
      setOutput('Opening github.com/iqbalmaulana228 ...');
      window.open(GITHUB, '_blank', 'noopener,noreferrer');
      return;
    }
    if (token === 'help') {
      setOutput('Commands: /whoami  /projects  /stack  /journey  /github  /contact');
      return;
    }
    if (commandSections.has(token)) {
      const target = commandSections.get(token);
      setOutput('OK: navigating to /ds-' + target);
      onGo(target);
      return;
    }
    setOutput('Command not found: ' + (token || '(empty)') + '. Try /help.');
  };

  const submit = e => {
    e.preventDefault();
    if (!value.trim()) return;
    run(value);
    setValue('');
  };

  return (
    <section id="ds-contact" className="mx-auto max-w-[1320px] px-4 pb-16 pt-16 lg:px-10">
      <SectionHead code="05 / ENDPOINTS" title="Connect to the repo" text="Open source work, technical discussions, or opportunities to build something useful." />
      <div className="grid gap-5 md:grid-cols-2">
        <a href={GITHUB} target="_blank" rel="noreferrer" className="zzz-card zzz-lift flex items-center gap-4 p-5">
          <span className="grid h-12 w-12 flex-none place-items-center border-2 border-black bg-zzz-lime text-black"><Code2 size={22} /></span>
          <span className="flex min-w-0 flex-col">
            <span className="zzz-serial">GitHub</span>
            <strong className="font-zzz-display text-2xl uppercase">iqbalmaulana228</strong>
          </span>
          <ArrowUpRight className="ml-auto flex-none text-zzz-lime" />
        </a>
        <a href={LINKEDIN} target="_blank" rel="noreferrer" className="zzz-card zzz-lift flex items-center gap-4 p-5">
          <span className="grid h-12 w-12 flex-none place-items-center border-2 border-black bg-zzz-orange text-black"><Link2 size={22} /></span>
          <span className="flex min-w-0 flex-col">
            <span className="zzz-serial">LinkedIn</span>
            <strong className="font-zzz-display text-2xl uppercase">Professional profile</strong>
          </span>
          <ArrowUpRight className="ml-auto flex-none text-zzz-lime" />
        </a>
      </div>

      <div className="zzz-card mt-6 p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="zzz-serial flex items-center gap-2"><Terminal size={14} /> Terminal // command palette</span>
          <span className="zzz-tag">● Online</span>
        </div>
        <div className="mb-4 flex flex-wrap gap-2">
          {commands.map(c => (
            <button key={c.name} type="button" className="zzz-tag zzz-tag-ghost zzz-tag-btn" title={c.description} onClick={() => run(c.name)}>
              {c.name}
            </button>
          ))}
        </div>
        <form onSubmit={submit} className="flex items-stretch gap-3">
          <label htmlFor="ds-terminal" className="sr-only">Enter a command</label>
          <span className="grid place-items-center font-zzz-mono text-zzz-lime">$</span>
          <input
            id="ds-terminal"
            className="zzz-terminal-input"
            value={value}
            onChange={e => setValue(e.target.value)}
            placeholder="Try /projects, /stack, /github..."
            autoComplete="off"
            spellCheck={false}
          />
          <div className="zzz-btn-wrap">
            <button type="submit" className="zzz-btn zzz-btn-sm">Run</button>
          </div>
        </form>
        <p className="mt-4 font-zzz-mono text-xs text-zzz-muted" role="status">
          <span className="zzz-code">↳</span> {output}
        </p>
      </div>
    </section>
  );
}

export default function DarkSidePortfolio({ active = true }) {
  const current = useActiveSection();
  const goTo = id => document.getElementById('ds-' + id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div className="dark-side-portfolio">
      <div className="zzz-halftone-bg" aria-hidden="true" />
      <div className="zzz-scanlines" aria-hidden="true" />
      <Nav active={active} current={current} onGo={goTo} />
      <main>
        <section id="ds-profile" className="mx-auto max-w-[1320px] px-4 pb-14 pt-8 lg:px-10">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <Hero active={active} onGo={goTo} />
            <Showcase active={active} />
            <MixPanel />
            <Cassette />
          </div>
        </section>
        <div className="border-y-2 border-black bg-zzz-lime text-black">
          <Ticker text="Build / Test / Iterate ◆ Web apps ◆ OCR ◆ AI workflows" className="text-2xl" />
        </div>
        <StackSection />
        <ProjectsSection />
        <JourneySection active={active} />
        <ContactSection onGo={goTo} />
      </main>
      <footer className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 border-t-2 border-black px-4 py-8 font-zzz-mono text-[11px] uppercase tracking-[0.1em] text-zzz-muted lg:px-10">
        <span>© {new Date().getFullYear()} Muhammad Iqbal Maulana</span>
        <span>Built with curiosity ◆ React · Tailwind · three.js</span>
        <a href={GITHUB} target="_blank" rel="noreferrer" className="zzz-link">GitHub ↗</a>
      </footer>
    </div>
  );
}