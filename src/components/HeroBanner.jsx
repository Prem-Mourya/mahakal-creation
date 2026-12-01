import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Sparkles, ArrowRight, MessageCircle, Heart, MapPin } from 'lucide-react';
import { BRAND, CREATIONS } from '../data/creations';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const HERO_CARDS = CREATIONS.filter((item) => item.featured);

export default function HeroBanner({ onInspectCreation }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (paused || reduceMotion) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_CARDS.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [paused, reduceMotion]);

  const currentCard = HERO_CARDS[activeIdx];
  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Namaste Mahakal Creations! I want to request a custom handmade creation.'
  );

  return (
    <section id="top" className="hero-section">
      {/* Vengence UI inspired Animated Rays + Fluted Glass Texture */}
      <div className="hero-rays" aria-hidden="true">
        <div className="ray-beam ray-beam-1" />
        <div className="ray-beam ray-beam-2" />
        <div className="ray-beam ray-beam-3" />
        <div className="hero-fluted-overlay" />
      </div>

      <div className="container hero-grid">
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="eyebrow-pill">
            <span className="eyebrow-dot" />
            <span>Handcrafted in Gondia • Delivered All Over India</span>
          </div>

          <h1 className="hero-title">
            You Dream It,
            <br />
            We <em>Handcraft</em> It.
          </h1>

          <p className="hero-hindi">{BRAND.hindiSub}</p>

          <p className="hero-lead">
            From majestic <strong>Morpankh &amp; Solah Shringar Malas</strong> for Mata Rani and
            Ganpati Mandals to personalized <strong>Bridal Entry Chadars</strong>,{' '}
            <strong>Note Malas</strong>, and <strong>Curated Gift Hampers</strong> — every piece
            is woven by hand around your names, colors, and devotion.
          </p>

          <div className="hero-ctas">
            <a href="#dream-studio" className="btn-tactile btn-primary">
              <Sparkles size={16} />
              <span>Design Your Custom Creation</span>
            </a>
            <a href="#collections" className="btn-tactile btn-ghost">
              <span>Explore Gallery</span>
              <ArrowRight size={16} />
            </a>
            <a
              href={heroWhatsAppUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-tactile btn-whatsapp"
            >
              <MessageCircle size={16} />
              <span>WhatsApp Order</span>
            </a>
          </div>

          <div className="hero-metrics">
            <div>
              <div className="metric-value">100%</div>
              <div className="metric-label">Handmade with Faith &amp; Velvet Craft</div>
            </div>
            <div>
              <div className="metric-value">3.6K+</div>
              <div className="metric-label">Community Love on Signature Malas</div>
            </div>
            <div>
              <div className="metric-value">Pan-India</div>
              <div className="metric-label">Safe Shipping from {BRAND.city}</div>
            </div>
          </div>
        </motion.div>

        {/* Skiper UI inspired Interactive 3D Card Stack */}
        <motion.div
          className="hero-stack-wrap"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="hero-card-stage">
            <div className="hero-floating-badge top-left">
              <Heart size={15} style={{ color: 'var(--accent-secondary)' }} />
              <span>{currentCard.badge}</span>
            </div>

            <div className="hero-floating-badge bottom-right">
              <MapPin size={15} style={{ color: 'var(--accent-hover)' }} />
              <span>Click card to inspect</span>
            </div>

            <AnimatePresence mode="popLayout">
              {HERO_CARDS.map((card, index) => {
                const offset = (index - activeIdx + HERO_CARDS.length) % HERO_CARDS.length;
                if (offset > 2) return null;

                const isFront = offset === 0;
                const rotate = reduceMotion ? 0 : offset === 0 ? 0 : offset === 1 ? 4.5 : -4;
                const translateX = reduceMotion ? 0 : offset * 14;
                const translateY = reduceMotion ? 0 : offset * 10;
                const scale = 1 - offset * 0.055;

                return (
                  <motion.div
                    key={card.id}
                    className="hero-stack-card"
                    style={{ zIndex: HERO_CARDS.length - offset }}
                    initial={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.94, x: 24, rotate: 4 }
                    }
                    animate={{
                      opacity: offset === 2 ? 0.72 : 1,
                      scale,
                      x: translateX,
                      y: translateY,
                      rotate,
                    }}
                    exit={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: -48, scale: 0.94, rotate: -6 }
                    }
                    whileHover={isFront && !reduceMotion ? { y: -4 } : undefined}
                    transition={{ type: 'spring', duration: 0.5, bounce: 0.18 }}
                    onClick={() => {
                      if (isFront) {
                        onInspectCreation(card);
                      } else {
                        setActiveIdx(index);
                      }
                    }}
                  >
                    <img src={card.image} alt={card.title} />
                    <div className="hero-card-caption">
                      <span className="hero-card-tag">{card.categoryLabel}</span>
                      <h2 className="hero-card-title">{card.title}</h2>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          <div className="stack-controls" aria-label="Hero creation stack controls">
            {HERO_CARDS.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                className={`stack-dot ${idx === activeIdx ? 'is-active' : ''}`}
                onClick={() => setActiveIdx(idx)}
                aria-label={`Show ${card.title}`}
              />
            ))}
            <button
              type="button"
              className="studio-chip"
              style={{ marginLeft: '0.5rem', padding: '0.32rem 0.8rem', fontSize: '0.76rem' }}
              onClick={() => setActiveIdx((prev) => (prev + 1) % HERO_CARDS.length)}
            >
              Next Creation →
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
