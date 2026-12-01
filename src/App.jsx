import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { THEMES } from './data/themes';
import { buildWhatsAppUrl } from './utils/whatsapp';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import MarqueeStrip from './components/MarqueeStrip';
import CollectionsGallery from './components/CollectionsGallery';
import DreamStudio from './components/DreamStudio';
import ArtisanStory from './components/ArtisanStory';
import PandalLegacy from './components/PandalLegacy';
import ContactFooter from './components/ContactFooter';

export default function App() {
  const [activeTheme, setActiveTheme] = useState(THEMES[0]);
  const [selectedCreation, setSelectedCreation] = useState(null);
  const [studioPreset, setStudioPreset] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const [showFloatingCta, setShowFloatingCta] = useState(false);

  const reduceMotion = useReducedMotion();
  const { scrollYProgress, scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on('change', (latest) => {
      setShowFloatingCta(latest > 420);
    });
  }, [scrollY]);
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const root = document.documentElement;
    Object.entries(activeTheme.vars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
    const metas = document.querySelectorAll('meta[name="theme-color"]');
    metas.forEach((meta) => {
      meta.setAttribute('content', activeTheme.vars['--bg']);
    });
  }, [activeTheme]);

  const showToast = useCallback((message) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 3000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  function handleSelectTheme(theme) {
    setActiveTheme(theme);
    showToast(`Theme switched to ${theme.name}`);
  }

  function handleCustomizeWithPreset(creation) {
    setStudioPreset({ ...creation, _ts: Date.now() });
    const target = document.getElementById('dream-studio');
    if (target) {
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    showToast(`Loaded "${creation.title}" into Dream Studio`);
  }

  return (
    <>
      <motion.div
        className="scroll-progress-bar"
        style={{ scaleX: reduceMotion ? scrollYProgress : scaleX }}
        aria-hidden="true"
      />

      <Navbar
        themes={THEMES}
        activeTheme={activeTheme}
        onSelectTheme={handleSelectTheme}
      />

      <main>
        <HeroBanner onInspectCreation={setSelectedCreation} />
        <MarqueeStrip />
        <CollectionsGallery
          selectedCreation={selectedCreation}
          onSelectCreation={setSelectedCreation}
          onCustomizeWithPreset={handleCustomizeWithPreset}
        />
        <DreamStudio
          key={studioPreset?._ts || 'default'}
          presetCreation={studioPreset}
          onShowToast={showToast}
        />
        <ArtisanStory />
        <PandalLegacy />
      </main>

      <ContactFooter />

      <AnimatePresence>
        {showFloatingCta && !selectedCreation && (
          <motion.a
            href={buildWhatsAppUrl(
              'Namaste Mahakal Creations! I would like to place a custom handmade order.'
            )}
            target="_blank"
            rel="noreferrer"
            className="floating-whatsapp"
            aria-label="Order or enquire on WhatsApp"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            <MessageCircle size={22} />
            <span className="floating-whatsapp-label">WhatsApp Order</span>
          </motion.a>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toastMessage && (
          <motion.div
            className="toast-pill"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, x: '-50%' }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            role="status"
            aria-live="polite"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
