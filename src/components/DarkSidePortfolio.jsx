import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Code2, Link2, Pause, Play, SkipBack, SkipForward, Terminal, Workflow, Zap, ZapOff } from 'lucide-react';
import './DarkSidePortfolio.css';
import './DarkSideLebay.css';
import { BootSequence, DarkSideBackdrop, DarkSideDock, useLebay, useWide } from './DarkSideFX.jsx';
import ClickSpark from './reactbits/ClickSpark.jsx';
import GlitchText from './reactbits/GlitchText.jsx';
import ShinyText from './reactbits/ShinyText.jsx';
import RotatingText from './reactbits/RotatingText.jsx';
import Counter from './reactbits/Counter.jsx';
import CircularText from './reactbits/CircularText.jsx';
import Magnet from './reactbits/Magnet.jsx';
import DecryptedText from './reactbits/DecryptedText.jsx';
import PixelCard from './reactbits/PixelCard.jsx';
import GlareHover from './reactbits/GlareHover.jsx';
import ScrollVelocity from './reactbits/ScrollVelocity.jsx';
import ScrambledText from './reactbits/ScrambledText.jsx';
import StarBorder from './reactbits/StarBorder.jsx';
import FuzzyText from './reactbits/FuzzyText.jsx';

const DarkSideCharacter = lazy(() => import('./DarkSideCharacter.jsx'));
const ElectricBorder = lazy(() => import('./reactbits/ElectricBorder.jsx'));
const FallingText = lazy(() => import('./reactbits/FallingText.jsx'));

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

// Pixel palettes alternate per card: lime / orange / ice.
const pixelPalettes = [
  ['#d4ff00', '#b8dd00', '#f4f4f6'],
  ['#ff5500', '#ff8a4c', '#d4ff00'],
  ['#86c9fc', '#d4ff00', '#f4f4f6'],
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
  { name: '/party', description: 'You know you want to' },
  { name: '/lebay', description: 'Toggle MAXIMUM LEBAY MODE' },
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

const rotatingLines = [
  'tools that solve real problems.',
  'web apps.',
  'automation bots.',
  'OCR pipelines.',
  'AI workflows.',
  'bugs. then fix them.',
];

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
        <DecryptedText text={code} animateOn="view" sequential speed={35} className="zzz-code" encryptedClassName="zzz-code ds-enc" />
        <h2 className="zzz-section-title">
          <GlitchText mode="slices" trigger="hover" intensity={0.8} offset={14} shadowColors={['#ff5500', '#86c9fc']} className="ds-glitch">
            {title}
          </GlitchText>
        </h2>
      </div>
      <p className="max-w-sm text-sm text-zzz-muted">{text}</p>
    </div>
  );
}

function Stat({ value, label, active }) {
  return (
    <div className="zzz-card cursor-target px-4 py-3" data-cursor-label={label}>
      <Counter value={active ? value : 0} minDigits={2} duration={1.1} stagger={0.12} fontSize={40} textColor="#d4ff00" className="ds-counter" bounce={0.45} />
      <span className="zzz-serial mt-2 block text-[10px]">{label}</span>
    </div>
  );
}

function LebaySwitch({ lebay, onToggle, compact = false }) {
  return (
    <button
      type="button"
      className={`ds-lebay-switch cursor-target ${lebay ? 'is-max' : ''}`}
      data-cursor-label={lebay ? 'Turn it down' : 'Unleash chaos'}
      aria-pressed={lebay}
      onClick={onToggle}
    >
      {lebay ? <Zap size={14} /> : <ZapOff size={14} />}
      <span>{compact ? (lebay ? 'MAX' : 'CHILL') : `Lebay: ${lebay ? 'MAX' : 'chill'}`}</span>
    </button>
  );
}

function Nav({ active, current, onGo, lebay, onToggleLebay }) {
  const elapsed = useElapsed(active);
  return (
    <header className="zzz-nav">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between lg:px-10">
        <div className="flex items-center justify-between gap-4">
          <a href="#ds-profile" className="zzz-logo cursor-target" onClick={e => { e.preventDefault(); onGo('profile'); }}>
            <span className="zzz-logo-mark">IM</span>
            <span>
              <ShinyText text="Iqbal" color="#f4f4f6" shineColor="#d4ff00" speed={1.6} glow={0.6} />
              <span className="zzz-code"> .exe</span>
            </span>
          </a>
          <span className="flex items-center gap-2 font-zzz-mono text-xs md:hidden">
            <LebaySwitch lebay={lebay} onToggle={onToggleLebay} compact />
            <span className="zzz-rec-dot" />REC {elapsed}
          </span>
        </div>
        <nav aria-label="Dark side sections" className="zzz-tabs flex items-center gap-2 overflow-x-auto py-2 md:py-0">
          {sections.map(s => (
            <button
              key={s.id}
              type="button"
              className="zzz-tab cursor-target"
              data-active={current === s.id}
              aria-current={current === s.id ? 'true' : undefined}
              onClick={() => onGo(s.id)}
            >
              <span>{s.label}</span>
            </button>
          ))}
        </nav>
        <div className="hidden items-center gap-3 font-zzz-mono text-[11px] uppercase tracking-[0.12em] text-zzz-muted md:flex">
          <LebaySwitch lebay={lebay} onToggle={onToggleLebay} />
          <span className="text-zzz-text">//</span>
          <span className="flex items-center gap-2 text-zzz-text"><span className="zzz-rec-dot" />REC {elapsed}</span>
        </div>
      </div>
    </header>
  );
}

function Hero({ active, onGo, lebay }) {
  const wide = useWide();
  return (
    <div className="zzz-card zzz-halftone-tile ds-hero-card flex flex-col justify-between gap-7 p-6 lg:col-span-7 lg:p-8">
      <div className="ds-hero-badge" aria-hidden="true">
        <CircularText
          text="LEBAY MODE ✦ DARK SIDE ✦ AGENT 092 ✦ "
          spinDuration={lebay ? 7 : 22}
          onHover="goBonkers"
          size={118}
          fontSize={12}
          letterSpacing={1}
          color="#d4ff00"
          ring
          ringColor="#000"
          tilt={10}
          hoverTilt={25}
        >
          <Zap size={26} color="#ff5500" fill="#ff5500" />
        </CircularText>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="zzz-serial">ID // 228-IQB</span>
        <div className="zzz-barcode" aria-hidden="true" />
      </div>
      <div>
        <p className="zzz-code">Hello, world_ // Developer profile</p>
        <h1 className="zzz-h1 mt-3">
          <GlitchText
            mode="slices"
            intensity={lebay ? 0.85 : 0.35}
            speed={lebay ? 0.9 : 0.4}
            offset={lebay ? (wide ? 18 : 9) : 6}
            flicker={lebay}
            shadowColors={['#ff5500', '#86c9fc']}
            className="ds-glitch"
          >
            Iqbal
          </GlitchText>
          <span className="zzz-h1-outline ds-outline-pulse">Maulana</span>
        </h1>
        <p className="mt-5 font-zzz-display text-xl uppercase tracking-wide">
          <ShinyText text="Muhammad Iqbal Maulana" color="#f4f4f6" shineColor="#d4ff00" speed={2.4} bands={2} glow={0.4} />
        </p>
        <p className="mt-3 max-w-xl text-[15px] text-zzz-muted">
          Informatics Engineering student exploring software development, web applications, automation, OCR, and AI-assisted workflows. I build practical tools to turn everyday problems into usable software.
        </p>
        <div className="ds-rotator mt-4 flex flex-wrap items-center gap-2 font-zzz-mono text-sm">
          <span className="zzz-code">~/</span>
          <span>I build</span>
          <RotatingText
            texts={rotatingLines}
            effect="slide"
            direction="up"
            highlight
            highlightColor="#d4ff00"
            staggerDuration={0.018}
            staggerFrom="last"
            rotationInterval={2200}
            auto={active}
            mainClassName="ds-rotating"
          />
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <span className="zzz-tag">Web apps</span>
          <span className="zzz-tag zzz-tag-orange">Automation</span>
          <span className="zzz-tag">OCR</span>
          <span className="zzz-tag zzz-tag-ghost">AI workflows</span>
        </div>
      </div>
      <div className="flex flex-wrap gap-4">
        <Magnet padding={70} magnetStrength={3} tilt={8} scale={1.06}>
          <div className="zzz-btn-wrap">
            <button type="button" className="zzz-btn cursor-target" data-cursor-label="Let's gooo" onClick={() => onGo('projects')}>
              Explore repos <ArrowUpRight size={18} />
            </button>
          </div>
        </Magnet>
        <Magnet padding={70} magnetStrength={3} tilt={-8} scale={1.06}>
          <div className="zzz-btn-wrap">
            <a href={GITHUB} target="_blank" rel="noreferrer" className="zzz-btn zzz-btn-alt cursor-target" data-cursor-label="github.com">
              GitHub profile <ArrowUpRight size={18} />
            </a>
          </div>
        </Magnet>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <Stat value={projects.length} label="Selected builds" active={active} />
        <Stat value={stacks.languages.length} label="Languages" active={active} />
        <Stat value={Object.keys(stacks).length} label="Stack groups" active={active} />
      </div>
    </div>
  );
}

function Showcase({ active, lebay }) {
  const card = (
    <div className="zzz-cut-wrap h-full">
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
            <span className="zzz-sticker ds-wobble">Iqbal // Informatics Eng.</span>
            <span className="font-zzz-mono text-[11px] uppercase tracking-[0.08em] text-black">Move the cursor</span>
          </div>
          <div className="zzz-caution ds-caution-run" />
        </div>
      </div>
    </div>
  );
  return (
    <div className="ds-showcase lg:col-span-5 lg:row-span-2">
      {lebay && active ? (
        <Suspense fallback={card}>
          <ElectricBorder
            color="#d4ff00"
            glowColor="#ff5500"
            speed={1.3}
            chaos={0.75}
            thickness={2}
            strands={4}
            glow={0.9}
            intensity={1}
            arcs={3}
            flicker={0.7}
            borderRadius={2}
            offset={4}
            className="h-full"
          >
            {card}
          </ElectricBorder>
        </Suspense>
      ) : card}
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
          <DecryptedText text={label} animateOn="hover" className="font-zzz-ui text-sm font-semibold uppercase tracking-wide" encryptedClassName="font-zzz-ui text-sm font-semibold uppercase tracking-wide text-zzz-orange" />
          <span className="font-zzz-mono text-xs text-zzz-muted">{String(count).padStart(2, '0')}</span>
          <div className="zzz-bar-track col-span-2">
            <div
              className={i % 2 ? 'zzz-bar-fill zzz-bar-fill-orange ds-bar-run' : 'zzz-bar-fill ds-bar-run'}
              style={{ '--w': `${(count / projects.length) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function Cassette({ onParty }) {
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
    <div className={`zzz-cassette-shell shadow-[5px_5px_0_#000] lg:col-span-3 ${playing ? 'is-playing ds-bass' : ''}`}>
      <div className="mb-3 flex items-center justify-between font-zzz-mono text-[10px] uppercase tracking-[0.12em] text-zzz-muted">
        <span>Side A // build_loop</span>
        <span>{playing ? 'Vibing' : 'No audio'}</span>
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
          <button type="button" className="zzz-tape-btn cursor-target" aria-label="Rewind" onClick={() => setTick(0)}><SkipBack size={16} /></button>
          <button
            type="button"
            className="zzz-tape-btn cursor-target"
            data-on={playing}
            data-cursor-label={playing ? 'Pause' : 'Drop the beat'}
            aria-label={playing ? 'Pause' : 'Play'}
            onClick={() => {
              if (!playing) onParty?.(6);
              setPlaying(p => !p);
            }}
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <button type="button" className="zzz-tape-btn cursor-target" aria-label="Skip forward" onClick={() => setTick(t => t + 30)}><SkipForward size={16} /></button>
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

function VelocityBand({ texts, variant = 'lime', velocity = 70 }) {
  return (
    <div className={`ds-velocity ds-velocity-${variant}`}>
      <ScrollVelocity
        texts={texts}
        velocity={velocity}
        numCopies={5}
        skewWithVelocity={12}
        scaleWithVelocity={0.25}
        outlineAlternate
        separator=" ◆ "
        gap={28}
        parallaxClassName="ds-parallax"
        scrollerClassName="ds-scroller"
        draggable
      />
    </div>
  );
}

function StackSection({ active }) {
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
            className="zzz-tab cursor-target"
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
          <Magnet key={item} padding={40} magnetStrength={2.5} tilt={10}>
            <span className="zzz-chip zzz-chip-enter cursor-target" style={{ '--i': i }}>{item}</span>
          </Magnet>
        ))}
      </div>

      <div className="ds-physics zzz-card mt-10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-black px-4 py-3">
          <span className="zzz-serial flex items-center gap-2"><span className="zzz-rec-dot" /> physics.exe // gravity: ON</span>
          <span className="zzz-tag zzz-tag-orange">Hover to drop · drag to throw</span>
        </div>
        <div className="ds-physics-stage">
          {active && (
            <Suspense fallback={<div className="grid h-full place-items-center font-zzz-mono text-xs uppercase text-zzz-muted">Loading gravity…</div>}>
              <FallingText
                text={techItems.join(' ') + ' Gemini OpenCV FFmpeg Supabase'}
                highlightWords={['React', 'Python', 'JavaScript', 'Gemini', 'Vercel', 'TypeScript']}
                trigger="hover"
                variant="tiles"
                gravity={0.9}
                bounciness={0.55}
                scatter={0.8}
                cursorPush={0.9}
                restoreDelay={9}
                fontSize="clamp(15px, 2vw, 22px)"
                accentColor="#d4ff00"
                theme="dark"
                className="ds-falling"
              />
            </Suspense>
          )}
        </div>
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
          <PixelCard
            key={p.id}
            colors={pixelPalettes[i % pixelPalettes.length]}
            glowColor={pixelPalettes[i % pixelPalettes.length][0]}
            gap={6}
            speed={45}
            pixelSize={3}
            shape={i % 3 === 1 ? 'diamond' : 'square'}
            origin="pointer"
            spotlight={0.7}
            glow={0.8}
            opacity={0.7}
            radius={0}
            noFocus
            className="ds-pixel-card zzz-lift cursor-target"
          >
            <article className="ds-pixel-content flex h-full flex-col gap-4 p-5" data-cursor-label={`repo #${i + 1}`}>
              {i === 0 && <div className="zzz-caution ds-caution-run -mx-5 -mt-5" />}
              <div className="flex items-center justify-between gap-3">
                <span className="zzz-serial">ID // {String(i + 1).padStart(2, '0')}-ZZZ</span>
                <span className="zzz-tag zzz-tag-orange">{p.kind}</span>
              </div>
              <h3 className="font-zzz-display text-4xl uppercase leading-[0.95] tracking-tight -skew-x-8">
                <DecryptedText text={p.name} animateOn="inViewHover" sequential speed={30} encryptedClassName="text-zzz-lime" />
              </h3>
              <p className="text-sm text-zzz-muted">{p.summary}</p>
              <div className="flex flex-wrap gap-2">
                {p.stack.map(t => <span key={t} className="zzz-tag zzz-tag-ghost">{t}</span>)}
              </div>
              <div className="mt-auto flex flex-wrap gap-3 pt-2">
                <div className="zzz-btn-wrap">
                  <a href={p.url} target="_blank" rel="noreferrer" className="zzz-btn zzz-btn-sm cursor-target" data-cursor-label="view source">
                    Source <ArrowUpRight size={15} />
                  </a>
                </div>
                {p.live && (
                  <div className="zzz-btn-wrap">
                    <a href={p.live} target="_blank" rel="noreferrer" className="zzz-btn zzz-btn-sm zzz-btn-alt cursor-target" data-cursor-label="it's live!">
                      Live build <ArrowUpRight size={15} />
                    </a>
                  </div>
                )}
              </div>
            </article>
          </PixelCard>
        ))}
      </div>
      <div className="mt-12 flex justify-center">
        <Magnet padding={90} magnetStrength={2.5} tilt={6} scale={1.08}>
          <div className="zzz-btn-wrap">
            <a href={GITHUB + '?tab=repositories'} target="_blank" rel="noreferrer" className="zzz-btn zzz-btn-alt cursor-target" data-cursor-label="40+ repos inside">
              Open all repositories <ArrowUpRight size={18} />
            </a>
          </div>
        </Magnet>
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
        {tracks.map((t, i) => (
          <GlareHover
            key={t.code}
            width="100%"
            height="100%"
            background="transparent"
            borderRadius="0px"
            glareColor={i === 1 ? '#ff5500' : '#d4ff00'}
            glareOpacity={0.55}
            glareSize={45}
            variant="streak"
            mode="loop"
            interval={2.4 + i * 0.7}
            className="ds-glare zzz-lift cursor-target"
          >
            <div className="zzz-card zzz-halftone-tile flex h-full min-h-[220px] flex-col gap-3 p-5">
              <span className="zzz-code">{t.code}</span>
              <h3 className="font-zzz-display text-3xl uppercase">{t.title}</h3>
              <p className="text-sm text-zzz-muted">{t.text}</p>
              <code className="mt-auto font-zzz-mono text-xs text-zzz-lime">{t.tags}</code>
            </div>
          </GlareHover>
        ))}
      </div>
      <div className="zzz-card mt-6 flex items-center gap-3 px-4 py-3 font-zzz-mono text-sm">
        <span className="zzz-code">~/build.log $</span>
        <span>{typed}</span>
        <span className="inline-block h-4 w-2 bg-zzz-lime" style={{ animation: 'zzz-blink 1s steps(2, start) infinite' }} />
      </div>
      <div className="zzz-card ds-scramble-card mt-6 p-5">
        <span className="zzz-serial">brain.dump // hover to scramble</span>
        <ScrambledText
          radius={110}
          duration={1.1}
          speed={0.6}
          scrambleChars="01#$%&*/<>"
          scrambleColor="#d4ff00"
          trail={0.8}
          className="ds-scramble"
        >
          Move your cursor across this paragraph. Every character you touch scrambles itself, which is basically my brain at 2 AM, five minutes before a deploy, when the console finally says zero errors and I do not trust it one bit.
        </ScrambledText>
      </div>
      <div className="mt-12 border-y-2 border-black">
        <VelocityBand texts={['Build / Test / Iterate', 'Documents / Automation / AI']} variant="dark" velocity={55} />
      </div>
      <div className="zzz-cut-wrap mt-12">
        <div className="zzz-cut zzz-cut-lime">
          <div className="zzz-cut-inner flex flex-col items-start gap-4 p-6 text-black sm:flex-row sm:items-center sm:gap-6 sm:p-8">
            <Workflow size={36} />
            <div>
              <strong className="font-zzz-display text-3xl uppercase">Build • Learn • Iterate</strong>
              <p className="mt-1 max-w-2xl text-sm">Start with a problem. Build a working version. Test it. Improve the next one.</p>
            </div>
            <span className="zzz-sticker ds-wobble sm:ml-auto">EOF</span>
          </div>
        </div>
      </div>
      <div className="ds-fuzzy-banner mt-12" aria-label="404: sleep not found">
        <FuzzyText
          fontSize="clamp(2.4rem, 8vw, 7rem)"
          fontWeight={400}
          fontFamily="Anton"
          color="#ff5500"
          baseIntensity={0.12}
          hoverIntensity={0.55}
          fuzzRange={40}
          colorSplit={0.8}
          clickEffect
          glitchMode
          glitchInterval={2600}
          letterSpacing={2}
        >
          404: SLEEP NOT FOUND
        </FuzzyText>
      </div>
    </section>
  );
}

function ContactSection({ onGo, lebay, onToggleLebay, onParty }) {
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
      setOutput('Commands: /whoami  /projects  /stack  /journey  /github  /contact  /party  /lebay  /sudo');
      return;
    }
    if (token === 'party') {
      setOutput('🎉 PARTY MODE: sparks deployed, screen shaken, dignity lost.');
      onParty(28);
      return;
    }
    if (token === 'lebay' || token === 'chill') {
      const next = token === 'chill' ? false : !lebay;
      onToggleLebay(next);
      setOutput(next ? 'LEBAY MODE: MAXIMUM. Your GPU has been notified.' : 'Chill mode on. Effects dialed down. Your fans say thanks.');
      return;
    }
    if (token === 'sudo') {
      setOutput('Nice try. This incident will be reported to /dev/null.');
      return;
    }
    if (token === 'coffee') {
      setOutput('☕ Brewing… ERROR 418: I am a teapot.');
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
        <StarBorder
          as="a"
          href={GITHUB}
          target="_blank"
          rel="noreferrer"
          color="#d4ff00"
          trailColor="#ff5500"
          stars={3}
          sparkle
          duration={3}
          thickness={2}
          radius={0}
          glow={0.9}
          backgroundColor="#181a1e"
          textColor="#f4f4f6"
          borderColor="#000"
          className="ds-star-card zzz-lift cursor-target"
          data-cursor-label="follow me"
        >
          <span className="grid h-12 w-12 flex-none place-items-center border-2 border-black bg-zzz-lime text-black"><Code2 size={22} /></span>
          <span className="flex min-w-0 flex-col">
            <span className="zzz-serial">GitHub</span>
            <strong className="font-zzz-display text-2xl uppercase">iqbalmaulana228</strong>
          </span>
          <ArrowUpRight className="ml-auto flex-none text-zzz-lime" />
        </StarBorder>
        <StarBorder
          as="a"
          href={LINKEDIN}
          target="_blank"
          rel="noreferrer"
          color="#ff5500"
          trailColor="#d4ff00"
          stars={3}
          sparkle
          duration={3.6}
          direction="counterclockwise"
          thickness={2}
          radius={0}
          glow={0.9}
          backgroundColor="#181a1e"
          textColor="#f4f4f6"
          borderColor="#000"
          className="ds-star-card zzz-lift cursor-target"
          data-cursor-label="let's connect"
        >
          <span className="grid h-12 w-12 flex-none place-items-center border-2 border-black bg-zzz-orange text-black"><Link2 size={22} /></span>
          <span className="flex min-w-0 flex-col">
            <span className="zzz-serial">LinkedIn</span>
            <strong className="font-zzz-display text-2xl uppercase">Professional profile</strong>
          </span>
          <ArrowUpRight className="ml-auto flex-none text-zzz-lime" />
        </StarBorder>
      </div>

      <div className="zzz-card mt-6 p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="zzz-serial flex items-center gap-2"><Terminal size={14} /> Terminal // command palette</span>
          <span className="zzz-tag">● Online</span>
        </div>
        <div className="mb-4 flex flex-wrap gap-2">
          {commands.map(c => (
            <button key={c.name} type="button" className="zzz-tag zzz-tag-ghost zzz-tag-btn cursor-target" title={c.description} data-cursor-label={c.description} onClick={() => run(c.name)}>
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
            placeholder="Try /party, /lebay, /projects..."
            autoComplete="off"
            spellCheck={false}
          />
          <div className="zzz-btn-wrap">
            <button type="submit" className="zzz-btn zzz-btn-sm cursor-target">Run</button>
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
  const [lebay, setLebay] = useLebay();
  const [booting, setBooting] = useState(false);
  const [shaking, setShaking] = useState(false);
  const sparkRef = useRef(null);
  const rootRef = useRef(null);
  const goTo = useCallback(id => document.getElementById('ds-' + id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), []);

  // Boot screen every time the Dark Side is opened in MAX mode.
  useEffect(() => {
    if (active && lebay) setBooting(true);
    if (!active) setBooting(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const toggleLebay = useCallback(next => setLebay(v => (typeof next === 'boolean' ? next : !v)), [setLebay]);

  const party = useCallback(count => {
    const reduce = prefersReducedMotion();
    const n = reduce ? 3 : count;
    for (let i = 0; i < n; i += 1) {
      window.setTimeout(() => {
        const x = window.innerWidth * (0.1 + Math.random() * 0.8);
        const y = window.innerHeight * (0.15 + Math.random() * 0.7);
        const host = rootRef.current?.firstElementChild;
        if (!host || !sparkRef.current) return;
        const r = host.getBoundingClientRect();
        sparkRef.current.spark(x - r.left, y - r.top);
      }, i * 45);
    }
    if (!reduce && n > 10) {
      setShaking(true);
      window.setTimeout(() => setShaking(false), 650);
    }
  }, []);

  return (
    <div ref={rootRef} className={`dark-side-portfolio ${lebay ? 'ds-lebay-max' : 'ds-lebay-chill'}`}>
      <ClickSpark
        ref={sparkRef}
        sparkColor={['#d4ff00', '#ff5500', '#86c9fc', '#f4f4f6']}
        sparkSize={lebay ? 18 : 12}
        sparkRadius={lebay ? 56 : 30}
        sparkCount={lebay ? 14 : 8}
        sparkWidth={3}
        duration={lebay ? 650 : 450}
        shape={lebay ? 'star' : 'line'}
        randomness={0.6}
        gravity={lebay ? 0.6 : 0}
        glow={lebay ? 0.8 : 0.2}
        ring={lebay}
        style={{ height: 'auto' }}
      >
        <div className="zzz-halftone-bg" aria-hidden="true" />
        <div className="zzz-scanlines" aria-hidden="true" />
        <DarkSideBackdrop active={active} lebay={lebay} />
        <Nav active={active} current={current} onGo={goTo} lebay={lebay} onToggleLebay={() => toggleLebay()} />
        <main className={shaking ? 'ds-shake' : undefined}>
          <section id="ds-profile" className="mx-auto max-w-[1320px] px-4 pb-14 pt-8 lg:px-10">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <Hero active={active} onGo={goTo} lebay={lebay} />
              <Showcase active={active} lebay={lebay} />
              <MixPanel />
              <Cassette onParty={party} />
            </div>
          </section>
          <div className="border-y-2 border-black">
            <VelocityBand texts={['Build / Test / Iterate ◆ Web apps ◆ OCR ◆ AI workflows', 'Lebay mode ◆ No bugs ◆ Only features ◆ Iqbal.exe']} variant="lime" velocity={65} />
          </div>
          <StackSection active={active} />
          <ProjectsSection />
          <JourneySection active={active} />
          <ContactSection onGo={goTo} lebay={lebay} onToggleLebay={toggleLebay} onParty={party} />
        </main>
        <footer className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 border-t-2 border-black px-4 py-8 font-zzz-mono text-[11px] uppercase tracking-[0.1em] text-zzz-muted lg:px-10">
          <span>© {new Date().getFullYear()} Muhammad Iqbal Maulana</span>
          <ShinyText text="Built with curiosity ◆ React · React Bits · three.js · way too many effects" color="#8a8f98" shineColor="#d4ff00" speed={3} />
          <a href={GITHUB} target="_blank" rel="noreferrer" className="zzz-link cursor-target">GitHub ↗</a>
        </footer>
        <DarkSideDock active={active} current={current} onGo={goTo} lebay={lebay} onToggleLebay={() => toggleLebay()} github={GITHUB} />
      </ClickSpark>
      {active && booting && <BootSequence onDone={() => setBooting(false)} />}
    </div>
  );
}
