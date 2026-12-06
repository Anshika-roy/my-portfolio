import { ABOUT_DATA } from '../../data/portfolio';
import { SectionShell } from './SectionShell';

export function AboutSection() {
  return (
    <SectionShell
      id="about"
      eyebrow={ABOUT_DATA.eyebrow}
      title={ABOUT_DATA.title}
      subtitle={ABOUT_DATA.subtitle}
      butterflyAccent="gold"
    >
      <div className="foundation-grid">
        <div className="glass-panel foundation-card">
          {ABOUT_DATA.paragraphs.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </div>

        <div className="glass-panel foundation-card">
          <h3 className="foundation-card__title">Garden Notes</h3>
          {ABOUT_DATA.highlights.map((item) => (
            <div key={item.label}>
              <span className="foundation-card__meta">{item.label}</span>
              <p>{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
