import { useCallback, useEffect, useRef, useState } from 'react';
import { BankaiOverlay } from './components/BankaiOverlay';
import { BootScreen } from './components/BootScreen';
import { CharactersSection } from './components/CharactersSection';
import { DossierSection } from './components/DossierSection';
import { Footer } from './components/Footer';
import { HomeSection } from './components/HomeSection';
import { Navbar } from './components/Navbar';
import { ReishiCanvas } from './components/ReishiCanvas';
import { ServicesSection } from './components/ServicesSection';
import { Topbar } from './components/Topbar';
import { NAV_ITEMS } from './data/archiveData';
import type { PageId } from './types/archive';
import { playBankaiReleaseSound, playSealSound } from './utils/bankaiAudio';

const VALID_PAGES = new Set<string>(NAV_ITEMS.map((item) => item.id));
const SECRET_CODE = 'bankai';

function getPageFromHash(): PageId {
  const hash = window.location.hash.slice(1);
  return VALID_PAGES.has(hash) ? (hash as PageId) : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash());
  const [bankaiMode, setBankaiMode] = useState<boolean>(false);
  const [overlayPhase, setOverlayPhase] = useState<'idle' | 'unleash' | 'seal'>('idle');
  const [sequenceKey, setSequenceKey] = useState<number>(0);
  const [shaking, setShaking] = useState<boolean>(false);

  const keyBufferRef = useRef<string>('');
  const overlayTimerRef = useRef<number | undefined>(undefined);
  const shakeTimerRef = useRef<number | undefined>(undefined);

  const showPage = useCallback((page: PageId, updateHash = true) => {
    setActivePage(page);
    if (updateHash) {
      window.history.replaceState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleBankai = useCallback(() => {
    if (overlayTimerRef.current !== undefined) {
      window.clearTimeout(overlayTimerRef.current);
    }
    if (shakeTimerRef.current !== undefined) {
      window.clearTimeout(shakeTimerRef.current);
    }

    setBankaiMode((prev) => {
      const next = !prev;
      setSequenceKey((k) => k + 1);

      if (next) {
        playBankaiReleaseSound();
        setOverlayPhase('unleash');
        setShaking(true);
        shakeTimerRef.current = window.setTimeout(() => setShaking(false), 450);
        overlayTimerRef.current = window.setTimeout(() => setOverlayPhase('idle'), 1300);
      } else {
        playSealSound();
        setOverlayPhase('seal');
        setShaking(false);
        overlayTimerRef.current = window.setTimeout(() => setOverlayPhase('idle'), 700);
      }

      return next;
    });
  }, []);

  useEffect(() => {
    if (bankaiMode) {
      document.documentElement.dataset.theme = 'bankai';
    } else {
      delete document.documentElement.dataset.theme;
    }

    return () => {
      delete document.documentElement.dataset.theme;
    };
  }, [bankaiMode]);

  useEffect(() => {
    const handleHashChange = () => {
      const next = window.location.hash.slice(1);
      if (VALID_PAGES.has(next)) {
        showPage(next as PageId, false);
      }
    };

    const handleSecretKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }

      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key.length !== 1) return;

      const nextBuffer = (keyBufferRef.current + event.key.toLowerCase()).slice(-SECRET_CODE.length);
      keyBufferRef.current = nextBuffer;

      if (nextBuffer === SECRET_CODE) {
        keyBufferRef.current = '';
        toggleBankai();
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('keydown', handleSecretKey);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('keydown', handleSecretKey);
      if (overlayTimerRef.current !== undefined) {
        window.clearTimeout(overlayTimerRef.current);
      }
      if (shakeTimerRef.current !== undefined) {
        window.clearTimeout(shakeTimerRef.current);
      }
    };
  }, [showPage, toggleBankai]);

  return (
    <>
      <BootScreen />
      <ReishiCanvas bankaiMode={bankaiMode} />
      <BankaiOverlay phase={overlayPhase} sequenceKey={sequenceKey} />
      <div
        className={`relative z-0 mx-auto w-[min(1240px,92vw)] pt-7 pb-[70px] max-[600px]:w-[min(94vw,1240px)] max-[600px]:pt-[18px] ${
          shaking ? 'animate-bankai-shake' : ''
        }`}
      >
        <Topbar bankaiMode={bankaiMode} onToggleBankai={toggleBankai} />
        <Navbar activePage={activePage} onSelectPage={(page) => showPage(page)} />
        <main>
          {activePage === 'home' && (
            <HomeSection onJump={(page) => showPage(page)} bankaiMode={bankaiMode} />
          )}
          {activePage === 'dossier' && <DossierSection />}
          {activePage === 'characters' && <CharactersSection />}
          {activePage === 'services' && <ServicesSection />}
        </main>
        <Footer bankaiMode={bankaiMode} onToggleBankai={toggleBankai} />
      </div>
    </>
  );
}
