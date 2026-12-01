import { useState } from 'react';
import { Flame, MessageCircle } from 'lucide-react';
import { CRAFT_STEPS, BRAND } from '../data/creations';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function ArtisanStory() {
  const [activeStep, setActiveStep] = useState(0);
  const current = CRAFT_STEPS[activeStep];

  return (
    <section id="craft-story" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">Behind The Craft • {BRAND.founder}</div>
            <h2 className="section-title">From Studio Floor to Grand Pandals</h2>
          </div>
          <p className="section-desc">
            Every creation begins on Sonal&apos;s craft mat in Gondia — real peacock feathers, hand-cut
            velvet crests, and personal devotion before it ships across India.
          </p>
        </div>

        <div className="story-grid">
          <div className="story-photo-frame">
            {CRAFT_STEPS.map((step, idx) => {
              const isCurrent = idx === activeStep;
              return (
                <img
                  key={step.step}
                  src={step.image}
                  alt={step.title}
                  style={{
                    opacity: isCurrent ? 1 : 0,
                    transform: isCurrent ? 'scale(1)' : 'scale(1.02)',
                    pointerEvents: 'none',
                  }}
                />
              );
            })}
            <div className="story-photo-caption" style={{ zIndex: 2 }}>
              <div style={{ fontSize: '0.72rem', letterSpacing: '0.09em', textTransform: 'uppercase', opacity: 0.78 }}>
                Step {current.step} • {BRAND.instagramHandle}
              </div>
              <div style={{ fontWeight: 600, marginTop: '0.2rem' }}>{current.caption}</div>
            </div>
          </div>

          <div>
            {CRAFT_STEPS.map((item, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  className={`story-step-card ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveStep(idx)}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '0.35rem',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: 'var(--accent-hover)',
                      }}
                    >
                      Step {item.step} — {item.subtitle}
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.5rem',
                      fontWeight: 600,
                      lineHeight: 1.15,
                      marginBottom: '0.4rem',
                    }}
                  >
                    {item.title}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Peak Festival Pre-Booking Callout */}
        <div className="rush-banner">
          <div style={{ maxWidth: '62ch' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.76rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                opacity: 0.9,
                marginBottom: '0.45rem',
              }}
            >
              <Flame size={15} />
              <span>Navratri, Ganesh Chaturthi &amp; Wedding Season</span>
            </div>
            <h3
              style={{
                margin: '0 0 0.35rem',
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.65rem, 3vw, 2.25rem)',
                lineHeight: 1.12,
              }}
            >
              Reserve Your Festival &amp; Wedding Slot Early
            </h3>
            <p style={{ margin: 0, opacity: 0.88, fontSize: '0.95rem' }}>
              During peak festival weeks, handcrafted slots fill quickly and we handle urgent
              orders directly via WhatsApp &amp; calls on <strong>{BRAND.whatsappDisplay}</strong>.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(
              'Namaste Mahakal Creations! I want to reserve a custom handmade slot for an upcoming festival / wedding.'
            )}
            target="_blank"
            rel="noreferrer"
            className="btn-tactile btn-accent"
          >
            <MessageCircle size={17} />
            <span>Book Festival Slot</span>
          </a>
        </div>
      </div>
    </section>
  );
}
