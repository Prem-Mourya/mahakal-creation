import { motion, useReducedMotion } from 'motion/react';
import { Award, Quote } from 'lucide-react';
import { PANDAL_HIGHLIGHTS, TESTIMONIALS } from '../data/creations';

export default function PandalLegacy() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="pandal-legacy" className="section section-muted">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">Community &amp; Pandal Legacy</div>
            <h2 className="section-title">Trusted by Grand Mandals &amp; Families Across India</h2>
          </div>
          <p className="section-desc">
            Highlights directly from our Instagram showcase — from towering Sarvajanik Mata Rani
            and Ganpati idols in Gondia to custom deliveries across Maharashtra and India.
          </p>
        </div>

        <div className="pandal-grid">
          {PANDAL_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.name}
              className="pandal-card"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.23, 1, 0.32, 1] }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.73rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-hover)',
                  marginBottom: '0.55rem',
                }}
              >
                <Award size={14} />
                <span>{item.occasion}</span>
              </div>
              <h3
                style={{
                  margin: '0 0 0.4rem',
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.38rem',
                  lineHeight: 1.18,
                }}
              >
                {item.name}
              </h3>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="testimonial-grid">
          {TESTIMONIALS.map((t) => (
            <div key={t.author} className="testimonial-card">
              <Quote size={18} style={{ color: 'var(--accent)', marginBottom: '0.65rem' }} />
              <p style={{ margin: '0 0 1rem', fontSize: '0.96rem', fontStyle: 'italic' }}>
                &ldquo;{t.quote}&rdquo;
              </p>
              <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{t.author}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{t.context}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
