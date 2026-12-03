import { technologies } from "../../data/technologies.js";
import "./technology-globe.css";

export default function TechnologyGlobeSection() {
  return (
    <section className="skills-technologies-section" aria-labelledby="skills-title">
      <div className="technology-section-content">
        <p className="technology-section-eyebrow">
          <span>02</span> — SKILLS &amp; TECHNOLOGIES
        </p>
        <h2 className="skills-title" id="skills-title">
          All Technologies and Tools
        </h2>
        <div className="technology-category-list">
          {technologies.map(({ name: category, items }) => (
            <section className="technology-category" key={category}>
              <h3>{category}</h3>
              <ul aria-label={`${category} technologies`}>
                {items.map(({ name, icon, iconClassName, Glyph }) => (
                  <li key={name}>
                    <span
                      className={`technology-item-icon ${iconClassName ?? ""}`}
                      aria-hidden="true"
                    >
                      {icon ? (
                        <img
                          src={`/images/technology-icons/${icon}`}
                          alt=""
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <Glyph size={20} strokeWidth={1.8} />
                      )}
                    </span>
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
