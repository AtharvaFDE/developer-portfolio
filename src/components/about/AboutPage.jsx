import { ArrowRight, BarChart3, Layers3, Workflow } from "lucide-react";
import "./about.css";

const focusAreas = [
  {
    icon: Workflow,
    title: "Reliable pipelines",
    description: "Move data from source to insight with confidence.",
  },
  {
    icon: Layers3,
    title: "Clear data models",
    description: "Make information easier to understand and trust.",
  },
  {
    icon: BarChart3,
    title: "Analytics-ready data",
    description: "Give teams a dependable foundation for decisions.",
  },
];

export default function AboutPage() {
  return (
    <section
      className="about-page"
      id="about"
      aria-labelledby="about-page-title"
    >
      <div className="about-page-inner">
        <header className="about-hero">
          <p className="about-eyebrow">
            <span>ABOUT ME</span>
            <span>DATA ENGINEERING</span>
          </p>
          <h1 id="about-page-title">
            Building reliable
            <span>data foundations.</span>
          </h1>
          <p className="about-intro">
            I design and build dependable pipelines that move data from source
            to insight. With scalable ingestion, thoughtful transformation, and
            clear data modeling, I help make information trustworthy and ready
            for analysis.
          </p>
          <div className="about-actions">
            <a className="about-primary-link" href="/experience">
              View experience <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="about-secondary-link" href="/docs">
              Explore my toolkit
            </a>
          </div>
        </header>

        <section
          className="about-focus"
          aria-labelledby="about-focus-title"
        >
          <div className="about-focus-heading">
            <p className="about-section-kicker">MY FOCUS</p>
            <h2 id="about-focus-title">Data engineering, thoughtfully.</h2>
          </div>
          <div className="about-focus-list">
            {focusAreas.map(({ icon: Icon, title, description }, index) => (
              <article className="about-focus-item" key={title}>
                <div className="about-focus-meta">
                  <span className="about-focus-icon">
                    <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="about-focus-number">
                    {String(index + 1).padStart(2, "0")} / FOCUS
                  </span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
