import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Palette, MessageCircle, Menu, X, Check } from 'lucide-react';
import { BRAND } from '../data/creations';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const NAV_LINKS = [
  { href: '#collections', label: 'Collections' },
  { href: '#dream-studio', label: 'Dream Studio' },
  { href: '#craft-story', label: 'Craft Story' },
  { href: '#pandal-legacy', label: 'Pandal Legacy' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ themes, activeTheme, onSelectTheme }) {
  const [themeOpen, setThemeOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const popoverRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    function handleClickOutside(event) {
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        setThemeOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const whatsappQuickUrl = buildWhatsAppUrl(
    'Namaste Mahakal Creations! I saw your website presentation and would love to discuss a custom handmade creation.'
  );

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <a href="#top" className="brand-lockup" aria-label="Mahakal Creations home">
          <span className="brand-emblem" aria-hidden="true">
            ॐ
          </span>
          <div>
            <div className="brand-name">{BRAND.name}</div>
            <div className="brand-sub">Gondia • Pan-India Bespoke Craft</div>
          </div>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="theme-switcher-wrap" ref={popoverRef}>
            <button
              type="button"
              className="theme-trigger"
              onClick={() => setThemeOpen((prev) => !prev)}
              aria-expanded={themeOpen}
              aria-label="Switch color theme"
            >
              <Palette size={15} />
              <span className="swatch-dots" aria-hidden="true">
                {activeTheme.swatches.map((hex) => (
                  <span key={hex} className="swatch-dot" style={{ backgroundColor: hex }} />
                ))}
              </span>
              <span style={{ display: 'none' }} className="theme-name-label">
                Theme
              </span>
            </button>

            <AnimatePresence>
              {themeOpen && (
                <motion.div
                  className="theme-popover"
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: -6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: -4 }}
                  transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                  role="dialog"
                  aria-label="Theme palette selector"
                >
                  <div
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--text-muted)',
                      padding: '0.25rem 0.5rem 0.55rem',
                    }}
                  >
                    Live Presentation Themes
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    {themes.map((theme) => {
                      const active = theme.id === activeTheme.id;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          className={`theme-option ${active ? 'is-active' : ''}`}
                          onClick={() => {
                            onSelectTheme(theme);
                            setThemeOpen(false);
                          }}
                        >
                          <div>
                            <div style={{ fontSize: '0.84rem', fontWeight: 600 }}>{theme.name}</div>
                            <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                              {theme.tag}
                            </div>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                            <span className="swatch-dots">
                              {theme.swatches.map((hex) => (
                                <span
                                  key={hex}
                                  className="swatch-dot"
                                  style={{ backgroundColor: hex }}
                                />
                              ))}
                            </span>
                            {active && <Check size={14} style={{ color: 'var(--accent-hover)' }} />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href={whatsappQuickUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-tactile btn-primary nav-whatsapp-btn"
            style={{ padding: '0.58rem 1.05rem', fontSize: '0.84rem' }}
          >
            <MessageCircle size={15} />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            className="theme-trigger mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            style={{
              borderTop: '1px solid var(--border)',
              background: 'var(--surface-elevated)',
              padding: '0.85rem 1.25rem 1.15rem',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="nav-link"
                  style={{
                    fontSize: '1rem',
                    padding: '0.65rem 0.25rem',
                    minHeight: '44px',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={whatsappQuickUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-tactile btn-whatsapp"
                style={{ marginTop: '0.45rem', minHeight: '46px' }}
                onClick={() => setMobileOpen(false)}
              >
                <MessageCircle size={16} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
