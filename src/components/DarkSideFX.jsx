import { lazy, Suspense, useEffect, useState } from 'react';
import { Code2, FolderGit2, Layers, Radio, ScrollText, UserRound, Zap, ZapOff } from 'lucide-react';
import Noise from './reactbits/Noise.jsx';
import FuzzyText from './reactbits/FuzzyText.jsx';
import DecryptedText from './reactbits/DecryptedText.jsx';

const FaultyTerminal = lazy(() => import('./reactbits/FaultyTerminal.jsx'));
const SplashCursor = lazy(() => import('./reactbits/SplashCursor.jsx'));
const TargetCursor = lazy(() => import('./reactbits/TargetCursor.jsx'));
const Dock = lazy(() => import('./reactbits/Dock.jsx'));

const LEBAY_KEY = 'iqbal-darkside-lebay';

const query = q => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(q) : null);

function useMedia(q) {
  const [match, setMatch] = useState(() => Boolean(query(q)?.matches));
  useEffect(() => {
    const mq = query(q);
    if (!mq) return undefined;
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener?.('change', on);
    return () => mq.removeEventListener?.('change', on);
  }, [q]);
  return match;
}

export const useFinePointer = () => useMedia('(hover: hover) and (pointer: fine)');
export const useWide = () => useMedia('(min-width: 900px)');

/** "Lebay" level: true = MAXIMUM chaos, false = chill mode for weak devices / reduced motion. */
export function useLebay() {
  const [lebay, setLebay] = useState(() => {
    try {
      const saved = window.localStorage.getItem(LEBAY_KEY);
      if (saved) return saved === 'max';
    } catch {
      // storage unavailable — fall through to the motion preference
    }
    return !query('(prefers-reduced-motion: reduce)')?.matches;
  });
  useEffect(() => {
    try {
      window.localStorage.setItem(LEBAY_KEY, lebay ? 'max' : 'chill');
    } catch {
      // ignore
    }
  }, [lebay]);
  return [lebay, setLebay];
}

/** Full-page layers: CRT terminal background, film grain, fluid cursor and the target cursor. */
export function DarkSideBackdrop({ active, lebay }) {
  const fine = useFinePointer();
  if (!active) return null;
  return (
    <>
      {lebay && (
        <div className="ds-terminal-bg" aria-hidden="true">
          <Suspense fallback={null}>
            <FaultyTerminal
              tint="#d4ff00"
              glyphs="characters"
              scale={2.1}
              gridMul={[2, 1]}
              digitSize={1.25}
              timeScale={0.55}
              scanlineIntensity={0.55}
              glitchAmount={1.4}
              flickerAmount={1}
              noiseAmp={1}
              chromaticAberration={1.2}
              curvature={0.18}
              brightness={0.75}
              glow={0.6}
              mouseReact
              mouseStrength={0.35}
              mouseGlow={0.9}
              vignette={0.55}
              clickEffect="glitch"
              dpr={1}
            />
          </Suspense>
        </div>
      )}
      <Noise fixed opacity={lebay ? 0.09 : 0.05} fps={lebay ? 24 : 12} scratches={lebay ? 0.25 : 0} dust={lebay ? 0.3 : 0} blendMode="screen" zIndex={46} />
      {lebay && fine && (
        <Suspense fallback={null}>
          <SplashCursor
            colors={['#d4ff00', '#ff5500', '#86c9fc']}
            rainbow={false}
            colorSpeed={1.4}
            intensity={0.75}
            size={0.9}
            swirl={6}
            trail={1.1}
            glow={0.35}
            quality="medium"
            intro
            zIndex={44}
          />
        </Suspense>
      )}
      {fine && (
        <Suspense fallback={null}>
          <TargetCursor
            cursorColor="#d4ff00"
            cursorColorOnTarget="#ff5500"
            spinDuration={lebay ? 1.2 : 3}
            size={34}
            cornerSize={12}
            thickness={3}
            padding={8}
            matchRadius={false}
            blendMode="normal"
          />
        </Suspense>
      )}
    </>
  );
}

/** Over-the-top boot screen shown each time the Dark Side opens (MAX mode only). Click / key to skip. */
export function BootSequence({ onDone }) {
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    let doneTimer;
    const finish = () => {
      setLeaving(true);
      doneTimer = window.setTimeout(onDone, 420);
    };
    const auto = window.setTimeout(finish, 2700);
    const skip = () => {
      window.clearTimeout(auto);
      finish();
    };
    window.addEventListener('keydown', skip, { once: true });
    return () => {
      window.clearTimeout(auto);
      window.clearTimeout(doneTimer);
      window.removeEventListener('keydown', skip);
    };
  }, [onDone]);

  return (
    <div
      className={`ds-boot ${leaving ? 'is-leaving' : ''}`}
      role="dialog"
      aria-label="Dark side is booting. Click to skip."
      onClick={() => {
        setLeaving(true);
        window.setTimeout(onDone, 420);
      }}
    >
      <div className="ds-boot-inner">
        <span className="ds-boot-code">// ALT_PROFILE v2.0 — LEBAY PROTOCOL ENGAGED</span>
        <FuzzyText
          fontSize="clamp(3.4rem, 15vw, 11rem)"
          fontWeight={400}
          fontFamily="Anton"
          color="#d4ff00"
          trigger="always"
          baseIntensity={0.22}
          hoverIntensity={0.6}
          glitchMode
          glitchInterval={700}
          glitchDuration={160}
          colorSplit={0.9}
          intro
          introDuration={900}
          letterSpacing={4}
        >
          DARK SIDE
        </FuzzyText>
        <DecryptedText
          text="INITIALIZING MAXIMUM LEBAY MODE..."
          animateOn="view"
          sequential
          speed={28}
          revealDirection="start"
          className="ds-boot-line"
          encryptedClassName="ds-boot-line ds-boot-line-enc"
          parentClassName="ds-boot-decrypt"
        />
        <div className="ds-boot-bar" aria-hidden="true"><i /></div>
        <span className="ds-boot-skip">click / press any key to skip</span>
      </div>
    </div>
  );
}

/** Floating macOS-style dock, re-skinned in ZZZ lime. Desktop only. */
export function DarkSideDock({ active, current, onGo, lebay, onToggleLebay, github }) {
  const wide = useWide();
  if (!active || !wide) return null;
  const items = [
    { icon: <UserRound size={22} />, label: 'Profile', onClick: () => onGo('profile'), active: current === 'profile' },
    { icon: <Layers size={22} />, label: 'Stack', onClick: () => onGo('stack'), active: current === 'stack' },
    { icon: <FolderGit2 size={22} />, label: 'Repos', onClick: () => onGo('projects'), active: current === 'projects', badge: 6 },
    { icon: <ScrollText size={22} />, label: 'Build log', onClick: () => onGo('journey'), active: current === 'journey' },
    { icon: <Radio size={22} />, label: 'Connect', onClick: () => onGo('contact'), active: current === 'contact' },
    { separator: true },
    { icon: lebay ? <Zap size={22} /> : <ZapOff size={22} />, label: lebay ? 'Lebay: MAX' : 'Lebay: chill', onClick: onToggleLebay, badge: lebay ? '!' : undefined },
    { icon: <Code2 size={22} />, label: 'GitHub', onClick: () => window.open(github, '_blank', 'noopener,noreferrer') },
  ];
  return (
    <div className="ds-dock-host">
      <Suspense fallback={null}>
        <Dock
          items={items}
          baseItemSize={46}
          magnification={78}
          distance={180}
          panelHeight={62}
          roundness={0.15}
          accentColor="#d4ff00"
          badgeColor="#ff5500"
          className="ds-dock"
        />
      </Suspense>
    </div>
  );
}
