import { Phone, MessageCircle, MapPin, Truck } from 'lucide-react';
import { BRAND } from '../data/creations';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const CURRENT_YEAR = new Date().getFullYear();

function InstagramIcon({ size = 15 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ color: 'var(--accent-hover)', flexShrink: 0 }}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function ContactFooter() {
  const whatsappUrl = buildWhatsAppUrl(
    'Namaste Mahakal Creations! I would like to connect for a custom handmade order.'
  );

  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-lockup" style={{ marginBottom: '0.9rem' }}>
              <span className="brand-emblem" aria-hidden="true">
                ॐ
              </span>
              <div>
                <div className="brand-name">{BRAND.name}</div>
                <div className="brand-sub">{BRAND.tagline}</div>
              </div>
            </div>
            <p style={{ margin: '0 0 1rem', color: 'var(--text-secondary)', maxWidth: '42ch', fontSize: '0.92rem' }}>
              Handcrafted devotional malas, Morpankh &amp; Solah Shringar garlands, bridal entry
              chadars, note malas, and celebration hampers crafted with devotion by {BRAND.founder}.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <MapPin size={14} /> {BRAND.city}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Truck size={14} /> {BRAND.delivery}
              </span>
            </div>
          </div>

          <div>
            <h4 style={{ margin: '0 0 0.85rem', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              Direct Order Desk
            </h4>
            <div style={{ display: 'grid', gap: '0.65rem', fontSize: '0.92rem' }}>
              <a
                href={`tel:+91${BRAND.phone}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}
              >
                <Phone size={15} style={{ color: 'var(--accent-hover)' }} />
                <span>{BRAND.whatsappDisplay}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}
              >
                <MessageCircle size={15} style={{ color: '#1B8A4B' }} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div>
            <h4 style={{ margin: '0 0 0.85rem', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              Instagram Showcase
            </h4>
            <div style={{ display: 'grid', gap: '0.65rem', fontSize: '0.92rem' }}>
              <a
                href="https://www.instagram.com/_mahakal.creations"
                target="_blank"
                rel="noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}
              >
                <InstagramIcon size={15} />
                <span>{BRAND.instagramHandle}</span>
              </a>
              <a
                href="https://www.instagram.com/sonal_agrawal_0000"
                target="_blank"
                rel="noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}
              >
                <InstagramIcon size={15} />
                <span>{BRAND.founderHandle}</span>
              </a>
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: '2.5rem',
            paddingTop: '1.25rem',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '0.75rem',
            fontSize: '0.8rem',
            color: 'var(--text-muted)',
          }}
        >
          <span>© {CURRENT_YEAR} {BRAND.name}. Presentation Showcase.</span>
          <span>Switch themes anytime using the palette button in the top bar.</span>
        </div>
      </div>
    </footer>
  );
}
