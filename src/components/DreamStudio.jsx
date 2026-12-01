import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Sparkles, MessageCircle, Copy, Calendar, MapPin } from 'lucide-react';
import { BRAND } from '../data/creations';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const CREATION_TYPES = [
  { id: 'morpankh', label: 'Morpankh Mala', shape: 'round' },
  { id: 'shringar', label: '16 Shringar Mala', shape: 'round' },
  { id: 'chadar', label: 'Bridal Entry Chadar', shape: 'chadar' },
  { id: 'notemala', label: 'Note / Money Mala', shape: 'round' },
  { id: 'hamper', label: 'Baby / Gift Hamper', shape: 'chadar' },
];

const OCCASIONS = [
  'Mata Rani / Navratri',
  'Ganpati Mandal',
  'Khatu Shyam Baba',
  'Wedding / Bridal Entry',
  'Baby Welcome / Birthday',
];

const VELVET_FINISHES = [
  { id: 'crimson', label: 'Crimson Maroon', bg: 'radial-gradient(circle at 35% 30%, #7C1D2E, #460B17)', text: '#F7DB8A' },
  { id: 'royal-blue', label: 'Royal Blue', bg: 'radial-gradient(circle at 35% 30%, #16379C, #0A1B54)', text: '#F3F4F6' },
  { id: 'emerald', label: 'Sacred Emerald', bg: 'radial-gradient(circle at 35% 30%, #105A3B, #073320)', text: '#F7DB8A' },
  { id: 'obsidian', label: 'Midnight Velvet', bg: 'radial-gradient(circle at 35% 30%, #27222D, #110E14)', text: '#F3C969' },
];

const TEXT_PRESETS = [
  'सिंधी कॉलोनी की महारानी',
  'नगर सेठानी',
  'माँ शारदा देवी',
  'हमारी लाडो अब आपकी हुई',
  'DULHE KE PAPA',
  'KING',
];

function getPresetDefaults(presetCreation) {
  if (!presetCreation) {
    return {
      creationType: 'morpankh',
      occasion: 'Mata Rani / Navratri',
      customText: 'माँ शारदा देवी',
      velvetId: 'crimson',
    };
  }
  const text = presetCreation.hindiTitle.split('•')[0].trim();
  if (presetCreation.category === 'wedding') {
    return { creationType: 'chadar', occasion: 'Wedding / Bridal Entry', customText: text, velvetId: 'crimson' };
  }
  if (presetCreation.id === 'dulhe-ke-papa-note-mala') {
    return { creationType: 'notemala', occasion: 'Wedding / Bridal Entry', customText: text, velvetId: 'royal-blue' };
  }
  if (presetCreation.id === 'nagar-sethani-shringar') {
    return { creationType: 'shringar', occasion: 'Mata Rani / Navratri', customText: text, velvetId: 'royal-blue' };
  }
  if (presetCreation.category === 'hamper') {
    return { creationType: 'hamper', occasion: 'Baby Welcome / Birthday', customText: text, velvetId: 'royal-blue' };
  }
  return { creationType: 'morpankh', occasion: 'Mata Rani / Navratri', customText: text, velvetId: 'crimson' };
}

export default function DreamStudio({ presetCreation, onShowToast }) {
  const defaults = getPresetDefaults(presetCreation);
  const [creationType, setCreationType] = useState(defaults.creationType);
  const [occasion, setOccasion] = useState(defaults.occasion);
  const [customText, setCustomText] = useState(defaults.customText);
  const [velvetId, setVelvetId] = useState(defaults.velvetId);
  const [city, setCity] = useState('Gondia');
  const [eventDate, setEventDate] = useState('');
  const [notes, setNotes] = useState('');
  const reduceMotion = useReducedMotion();

  const activeType = CREATION_TYPES.find((t) => t.id === creationType) || CREATION_TYPES[0];
  const activeVelvet = VELVET_FINISHES.find((v) => v.id === velvetId) || VELVET_FINISHES[0];

  const whatsappBrief = [
    `Namaste Mahakal Creations! I designed a custom creation brief on your website:`,
    `• Creation: ${activeType.label}`,
    `• Deity / Occasion: ${occasion}`,
    `• Custom Name / Text: "${customText || 'To be decided'}"`,
    `• Velvet / Color Finish: ${activeVelvet.label}`,
    `• Delivery City: ${city || 'To be confirmed'}`,
    eventDate ? `• Needed By: ${eventDate}` : null,
    notes ? `• Extra Notes / Reference: ${notes}` : null,
    `Please share design suggestions, pricing & timeline.`,
  ]
    .filter(Boolean)
    .join('\n');

  async function handleCopyBrief() {
    try {
      await navigator.clipboard.writeText(whatsappBrief);
      onShowToast('Custom brief copied — ready to paste in WhatsApp or Instagram DM!');
    } catch {
      onShowToast('Ready to send directly via the WhatsApp button!');
    }
  }

  return (
    <section id="dream-studio" className="section section-muted">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">Interactive Custom Order Studio</div>
            <h2 className="section-title">Preview Your Custom Name &amp; Send a Complete Brief</h2>
          </div>
          <p className="section-desc">
            No confusing cart or fixed prices — tell us your deity, quote, color palette, and city.
            Preview your custom velvet medallion live and send the structured brief straight to Sonal on WhatsApp.
          </p>
        </div>

        <div className="studio-shell">
          <div className="studio-panel">
            <div className="field-group">
              <div className="field-label">
                <span>1. Choose Creation Style</span>
              </div>
              <div className="chip-row">
                {CREATION_TYPES.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    className={`studio-chip ${creationType === type.id ? 'is-active' : ''}`}
                    onClick={() => setCreationType(type.id)}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="field-group">
              <div className="field-label">
                <span>2. Deity or Occasion</span>
              </div>
              <div className="chip-row">
                {OCCASIONS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`studio-chip ${occasion === item ? 'is-active' : ''}`}
                    onClick={() => setOccasion(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="field-group">
              <div className="field-label" style={{ flexWrap: 'wrap', gap: '0.35rem' }}>
                <span>3. Custom Name / Hindi Blessing</span>
                <span style={{ fontSize: '0.72rem', fontWeight: 500, textTransform: 'none' }}>
                  Hindi or English
                </span>
              </div>
              <input
                type="text"
                enterKeyHint="done"
                className="studio-input hindi"
                value={customText}
                maxLength={42}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="Type Mandal Name, Couple Names, or Family Title..."
              />
              <div className="chip-row" style={{ marginTop: '0.55rem' }}>
                {TEXT_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className="studio-chip hindi"
                    style={{ fontSize: '0.76rem', padding: '0.32rem 0.68rem' }}
                    onClick={() => setCustomText(preset)}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <div className="field-group">
              <div className="field-label">
                <span>4. Velvet &amp; Foil Color</span>
              </div>
              <div className="velvet-swatch-row">
                {VELVET_FINISHES.map((finish) => (
                  <button
                    key={finish.id}
                    type="button"
                    className={`velvet-swatch ${velvetId === finish.id ? 'is-active' : ''}`}
                    onClick={() => setVelvetId(finish.id)}
                  >
                    <span className="velvet-dot" style={{ background: finish.bg }} />
                    <span>{finish.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="two-col-inputs field-group">
              <div>
                <label className="field-label" htmlFor="studio-city">
                  <span>
                    <MapPin size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                    Delivery City
                  </span>
                </label>
                <input
                  id="studio-city"
                  type="text"
                  className="studio-input"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g., Gondia, Nagpur, Mumbai"
                />
              </div>

              <div>
                <label className="field-label" htmlFor="studio-date">
                  <span>
                    <Calendar size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                    Event / Needed By
                  </span>
                </label>
                <input
                  id="studio-date"
                  type="date"
                  className="studio-input"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                />
              </div>
            </div>

            <div className="field-group" style={{ marginBottom: 0 }}>
              <label className="field-label" htmlFor="studio-notes">
                <span>5. Extra Details (Idol height, note denomination, reference)</span>
              </label>
              <textarea
                id="studio-notes"
                rows={2}
                className="studio-input"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Example: 10 ft Mata Rani idol, ₹20 notes, or share couple date..."
              />
            </div>
          </div>

          {/* Live Crest & WhatsApp Preview */}
          <div className="crest-preview-card">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1rem',
              }}
            >
              <span
                style={{
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-hover)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                <Sparkles size={14} />
                Live Centerpiece Preview
              </span>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                {activeType.label}
              </span>
            </div>

            <div className="crest-stage">
              <motion.div
                key={`${activeType.shape}-${velvetId}`}
                className={`crest-medallion ${
                  activeType.shape === 'chadar' ? 'shape-chadar' : ''
                }`}
                style={{
                  background: activeVelvet.bg,
                  color: activeVelvet.text,
                  border: `4px solid ${activeVelvet.text}`,
                }}
                initial={reduceMotion ? { opacity: 0 } : { scale: 0.95, opacity: 0.6 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', duration: 0.42, bounce: 0.16 }}
              >
                <span className="crest-crown">✦ {BRAND.name} ✦</span>
                <span className="crest-custom-text">
                  {customText.trim() || 'Your Custom Name'}
                </span>
                <span className="crest-sub-occasion">{occasion}</span>
              </motion.div>

              <p
                style={{
                  margin: '1rem 0 0',
                  fontSize: '0.78rem',
                  color: 'var(--text-muted)',
                  textAlign: 'center',
                }}
              >
                Conceptual preview — final gota border, morpankh, and lettering are handcrafted by
                hand and confirmed with photos on WhatsApp.
              </p>
            </div>

            <div className="whatsapp-brief-box">{whatsappBrief}</div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem', marginTop: '1.1rem' }}>
              <a
                href={buildWhatsAppUrl(whatsappBrief)}
                target="_blank"
                rel="noreferrer"
                className="btn-tactile btn-primary"
                style={{ flex: '1 1 220px' }}
              >
                <MessageCircle size={17} />
                <span>Send Brief on WhatsApp</span>
              </a>
              <button
                type="button"
                className="btn-tactile btn-ghost"
                onClick={handleCopyBrief}
              >
                <Copy size={16} />
                <span>Copy Brief</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
