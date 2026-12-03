import { useEffect, useRef } from "react";
import {
  CalendarDays,
  Code2,
  Database,
  MapPin,
  Workflow,
} from "lucide-react";
import { technologies as technologyCatalog } from "../../data/technologies.js";
import "./experience.css";

const technologyByName = new Map(
  technologyCatalog.flatMap((category) =>
    category.items.map((technology) => [technology.name, technology]),
  ),
);
const technologyIconFallbacks = {
  ETL: Workflow,
  SQL: Database,
};

const experiences = [
  {
    role: "Data Engineer",
    organization: "Sample Data Platform",
    type: "Full-time",
    date: "Aug 2024 — Present",
    location: "Pune, India · Sample",
    icon: Database,
    summary:
      "Designing reliable data products that turn complex source systems into trusted, analytics-ready information.",
    achievements: [
      "Built and maintained scalable batch and streaming pipelines with PySpark and Kafka.",
      "Created reusable data models and quality checks across critical workflows.",
      "Connected cloud storage and compute services for downstream analytics.",
      "Improved pipeline observability with clear run status and failure signals.",
    ],
    technologies: ["PySpark", "Kafka", "AWS", "SQL", "Databricks"],
  },
  {
    role: "Data Engineering Intern",
    organization: "Sample Analytics Studio",
    type: "Internship",
    date: "Jan 2022 — Jul 2024",
    location: "Remote · Sample",
    icon: Workflow,
    summary:
      "Supported analytics teams by preparing consistent datasets and improving transformation workflows.",
    achievements: [
      "Created ingestion and transformation workflows for structured and semi-structured data.",
      "Optimized SQL and Spark jobs through query tuning and partition design.",
      "Partnered with analysts to define reusable models and data contracts.",
    ],
    technologies: ["Python", "SQL", "Apache Spark", "PostgreSQL"],
  },
  {
    role: "Data Developer",
    organization: "Sample Engineering Lab",
    type: "Project role",
    date: "2021 — 2022",
    location: "Pune, India · Sample",
    icon: Code2,
    summary:
      "Built practical utilities and documented repeatable steps for reliable data preparation.",
    achievements: [
      "Developed small data utilities to automate recurring preparation tasks.",
      "Documented source-to-target flows and helped keep datasets consistent.",
    ],
    technologies: ["Python", "ETL", "MongoDB"],
  },
];

function TechnologyIcon({ name }) {
  const technology = technologyByName.get(name);
  const Icon = technology?.Glyph ?? technologyIconFallbacks[name] ?? Database;

  return technology?.icon ? (
    <img
      src={`/images/technology-icons/${technology.icon}`}
      alt=""
      loading="lazy"
      decoding="async"
    />
  ) : (
    <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
  );
}

export default function ExperiencePage() {
  const timelineRef = useRef(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Experience | Atharva Deshmukh";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    const entries = timelineRef.current?.querySelectorAll(".experience-entry");
    if (!entries?.length) return;

    if (!("IntersectionObserver" in window)) {
      entries.forEach((entry) => entry.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (observedEntries) => {
        observedEntries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -32px 0px" },
    );

    entries.forEach((entry) => observer.observe(entry));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="experience-page"
      aria-labelledby="experience-page-title"
    >
      <div className="experience-inner">
        <header className="experience-hero">
          <p className="experience-eyebrow">
            <span>CAREER TIMELINE</span>
            <span>DEMO CONTENT</span>
          </p>
          <h1 id="experience-page-title">
            Work{" "}
            <span>Experience.</span>
          </h1>
          <p className="experience-intro">
            A sample timeline of data engineering work, from building
            dependable pipelines to shaping analytics-ready data.
          </p>
        </header>

        <ol className="experience-timeline" ref={timelineRef}>
          {experiences.map((experience, index) => {
            const Icon = experience.icon;
            const side = index % 2 === 0 ? "left" : "right";

            return (
              <li
                className={`experience-entry experience-entry--${side}`}
                key={experience.role}
              >
                <span className="experience-marker" aria-hidden="true">
                  <Icon size={25} strokeWidth={1.6} />
                </span>
                <article className="experience-card">
                  <div className="experience-card-meta">
                    <span className="experience-type">{experience.type}</span>
                    <span className="experience-date">
                      <CalendarDays size={15} aria-hidden="true" />
                      {experience.date}
                    </span>
                  </div>
                  <h2>{experience.role}</h2>
                  <p className="experience-organization">
                    {experience.organization}
                  </p>
                  <p className="experience-location">
                    <MapPin size={15} aria-hidden="true" />
                    {experience.location}
                  </p>
                  <p className="experience-summary">{experience.summary}</p>
                  <h3 className="experience-subheading">Key Achievements:</h3>
                  <ul className="experience-achievements">
                    {experience.achievements.map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                  <h3 className="experience-subheading experience-tech-heading">
                    Technologies:
                  </h3>
                  <ul className="experience-technologies" aria-label="Technologies">
                    {experience.technologies.map((technology) => (
                      <li key={technology}>
                        <TechnologyIcon name={technology} />
                        <span>{technology}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ol>

        <p className="experience-note">
          Sample entries for layout preview — replace with your own experience.
        </p>
      </div>
    </section>
  );
}
