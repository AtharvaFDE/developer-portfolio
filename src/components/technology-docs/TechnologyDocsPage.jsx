import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { technologies } from "../../data/technologies.js";
import "./technology-docs.css";

function TechnologyIcon({ technology }) {
  const Icon = technology.Glyph;

  return (
    <span className="technology-docs-icon" aria-hidden="true">
      {technology.icon ? (
        <img
          src={`/images/technology-icons/${technology.icon}`}
          alt=""
          loading="lazy"
          decoding="async"
        />
      ) : (
        <Icon size={42} strokeWidth={1.6} />
      )}
    </span>
  );
}

export default function TechnologyDocsPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Technology Docs | Atharva Deshmukh";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <section
      className="technology-docs-page"
      aria-labelledby="technology-docs-title"
    >
      <div className="technology-docs-inner">
        <header className="technology-docs-hero">
          <div className="technology-docs-hero-copy">
            <p className="technology-docs-eyebrow">
              <span>REFERENCE LIBRARY</span>
              <span>DATA ENGINEERING</span>
            </p>
            <h1 id="technology-docs-title">
              Official technology
              <span>documentation.</span>
            </h1>
            <p className="technology-docs-intro">
              A quick path to the primary docs for the tools and concepts in my
              stack. Choose a technology to open its official reference.
            </p>
          </div>
        </header>

        <div className="technology-docs-categories">
          {technologies.map((category, categoryIndex) => (
            <section
              className="technology-docs-category"
              key={category.name}
              aria-labelledby={`technology-docs-category-${categoryIndex}`}
            >
              <header className="technology-docs-category-heading">
                <span>{String(categoryIndex + 1).padStart(2, "0")}</span>
                <h2 id={`technology-docs-category-${categoryIndex}`}>
                  {category.name}
                </h2>
                <span className="technology-docs-category-count">
                  {String(category.items.length).padStart(2, "0")} TOOLS
                </span>
              </header>
              <div className="technology-docs-grid">
                {category.items.map((technology) => (
                  <a
                    className="technology-docs-card"
                    href={technology.docsUrl}
                    key={technology.name}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open official ${technology.name} documentation`}
                  >
                    <span className="technology-docs-arrow" aria-hidden="true">
                      <ArrowUpRight size={17} strokeWidth={1.7} />
                    </span>
                    <TechnologyIcon technology={technology} />
                    <span className="technology-docs-card-copy">
                      <strong>{technology.name}</strong>
                    </span>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>
        <p className="technology-docs-footnote">
          Links open the official documentation in a new tab.
        </p>
      </div>
    </section>
  );
}
