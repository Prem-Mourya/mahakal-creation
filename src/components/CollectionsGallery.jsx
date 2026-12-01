import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Clock,
  Sparkles,
  MessageCircle,
  X,
  CheckCircle2,
  Play,
  Pause,
  ExternalLink,
} from 'lucide-react';
import { CATEGORIES, CREATIONS, BRAND } from '../data/creations';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function CollectionsGallery({
  selectedCreation,
  onSelectCreation,
  onCustomizeWithPreset,
}) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const filtered =
    activeCategory === 'all'
      ? CREATIONS
      : CREATIONS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape' && selectedCreation) {
        onSelectCreation(null);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCreation, onSelectCreation]);

  useEffect(() => {
    if (!selectedCreation) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedCreation]);

  function handleOpenCreation(item) {
    setIsPlaying(true);
    onSelectCreation(item);
  }

  function toggleReelPlayback() {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  }

  return (
    <section id="collections" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">Curated Showcase • {BRAND.instagramHandle}</div>
            <h2 className="section-title">Creations Built Around Devotion &amp; Milestones</h2>
          </div>
          <p className="section-desc">
            Every design shown here is from real Instagram reels &amp; posts. Click any card
            thumbnail to play the Reel inside the showcase or customize your own version.
          </p>
        </div>

        {/* Skiper UI style Shared layoutId Pill Filter */}
        <div className="filter-bar" role="tablist" aria-label="Filter creations by category">
          {CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-pill ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeCategoryPill"
                    className="filter-pill-bg"
                    transition={{ type: 'spring', duration: 0.36, bounce: 0.16 }}
                  />
                )}
                <span className="filter-pill-label">{category.label}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="creations-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.article
                key={item.id}
                layout
                className="creation-card"
                initial={false}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.24,
                  ease: [0.23, 1, 0.32, 1],
                }}
                onClick={() => handleOpenCreation(item)}
              >
                <div className="creation-media">
                  <img src={item.image} alt={item.title} />
                  <span className="creation-badge">{item.badge}</span>
                  {item.reelVideo && (
                    <>
                      <span className="reel-pill">
                        <Play size={10} fill="currentColor" />
                        <span>Reel</span>
                      </span>
                      <span className="reel-center-play" aria-hidden="true">
                        <Play size={20} fill="currentColor" style={{ marginLeft: 2 }} />
                      </span>
                    </>
                  )}
                </div>

                <div className="creation-body">
                  <div className="creation-meta">
                    <span>{item.categoryLabel}</span>
                    <span>{item.leadTime}</span>
                  </div>
                  <h3 className="creation-title">{item.title}</h3>
                  <p className="creation-summary">{item.summary}</p>
                  <div className="creation-footer">
                    <span>{item.reelVideo ? 'Watch Reel & Customize' : 'Inspect Craft & Customize'}</span>
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Centered Detail Modal with Live Reel Player */}
      <AnimatePresence>
        {selectedCreation && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => onSelectCreation(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedCreation.title}
          >
            <motion.div
              className="modal-card"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                onClick={() => onSelectCreation(null)}
                aria-label="Close creation details"
              >
                <X size={18} />
              </button>

              <div className="modal-media">
                <div className="ig-reel-overlay-top">
                  <a
                    href={selectedCreation.instagramUrl || 'https://www.instagram.com/_mahakal.creations/'}
                    target="_blank"
                    rel="noreferrer"
                    className="ig-handle-chip"
                  >
                    <span className="ig-avatar-dot">ॐ</span>
                    <span>{BRAND.instagramHandle}</span>
                  </a>
                </div>

                {selectedCreation.reelVideo ? (
                  <>
                    <video
                      key={selectedCreation.reelVideo}
                      ref={videoRef}
                      src={selectedCreation.reelVideo}
                      poster={selectedCreation.image}
                      autoPlay
                      loop
                      muted
                      playsInline
                      onClick={toggleReelPlayback}
                      style={{ cursor: 'pointer' }}
                    />
                    <div className="ig-reel-controls">
                      <button
                        type="button"
                        className="reel-control-btn"
                        onClick={toggleReelPlayback}
                      >
                        {isPlaying ? <Pause size={13} /> : <Play size={13} fill="currentColor" />}
                        <span>{isPlaying ? 'Pause Reel' : 'Play Reel'}</span>
                      </button>
                      <a
                        href={selectedCreation.instagramUrl || 'https://www.instagram.com/_mahakal.creations/'}
                        target="_blank"
                        rel="noreferrer"
                        className="reel-control-btn"
                      >
                        <span>View on Instagram</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </>
                ) : (
                  <>
                    <img src={selectedCreation.image} alt={selectedCreation.title} />
                    <div className="ig-reel-controls" style={{ justifyContent: 'flex-end' }}>
                      <a
                        href={selectedCreation.instagramUrl || 'https://www.instagram.com/_mahakal.creations/'}
                        target="_blank"
                        rel="noreferrer"
                        className="reel-control-btn"
                      >
                        <span>View on Instagram</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </>
                )}
              </div>

              <div className="modal-content">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    paddingRight: '2.2rem',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-hover)',
                  }}
                >
                  <span>{selectedCreation.categoryLabel}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Clock size={13} />
                    {selectedCreation.leadTime}
                  </span>
                </div>

                <h3
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.9rem',
                    lineHeight: 1.12,
                  }}
                >
                  {selectedCreation.title}
                </h3>

                <div
                  className="hindi"
                  style={{ fontSize: '0.98rem', color: 'var(--structure)', fontWeight: 600 }}
                >
                  {selectedCreation.hindiTitle}
                </div>

                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                  {selectedCreation.summary}
                </p>

                <div
                  style={{
                    padding: '0.85rem 1rem',
                    borderRadius: '0.9rem',
                    background: 'var(--surface-muted)',
                    fontSize: '0.84rem',
                  }}
                >
                  <strong>Craft Materials:</strong> {selectedCreation.materials}
                </div>

                <div>
                  <div
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: 'var(--text-muted)',
                      marginBottom: '0.45rem',
                    }}
                  >
                    What You Can Customize
                  </div>
                  <ul
                    style={{
                      margin: 0,
                      padding: 0,
                      listStyle: 'none',
                      display: 'grid',
                      gap: '0.4rem',
                    }}
                  >
                    {selectedCreation.customOptions.map((opt) => (
                      <li
                        key={opt}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.5rem',
                          fontSize: '0.88rem',
                        }}
                      >
                        <CheckCircle2
                          size={15}
                          style={{
                            color: 'var(--accent-hover)',
                            flexShrink: 0,
                            marginTop: '0.2rem',
                          }}
                        />
                        <span>{opt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginTop: '0.5rem' }}>
                  <a
                    href={buildWhatsAppUrl(
                      `Namaste Mahakal Creations! I would like to order/customize a design similar to "${selectedCreation.title}" (${selectedCreation.hindiTitle}). Please share pricing & timelines.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-tactile btn-primary"
                  >
                    <MessageCircle size={16} />
                    <span>Order Similar on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    className="btn-tactile btn-ghost"
                    onClick={() => {
                      onCustomizeWithPreset(selectedCreation);
                      onSelectCreation(null);
                    }}
                  >
                    <Sparkles size={15} />
                    <span>Open in Dream Studio</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
