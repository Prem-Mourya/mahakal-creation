import { MARQUEE_ITEMS } from '../data/creations';

export default function MarqueeStrip() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="marquee-band" aria-label="Featured commissions and locations">
      <div className="marquee-track">
        {repeated.map((item, index) => (
          <span key={`${item}-${index}`} className="marquee-item">
            <span className="hindi">{item}</span>
            <span className="marquee-star" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
