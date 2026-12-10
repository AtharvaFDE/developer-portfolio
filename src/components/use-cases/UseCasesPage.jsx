import { createPortal } from "react-dom";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Database,
  GitBranch,
  Workflow,
  X,
} from "lucide-react";
import "./use-cases.css";

const useCases = [
  {
    id: "trusted-data",
    label: "DATA FOUNDATION",
    title: "From scattered sources to trusted data",
    description:
      "Bring operational data together, validate it, and publish consistent models that teams can confidently reuse.",
    icon: Database,
    flow: ["Source systems", "Ingestion", "Quality checks", "Trusted models"],
    stack: ["Python", "Airflow", "dbt", "Warehouse"],
    outcome: "A dependable foundation for reporting and downstream products.",
    tone: "blue",
  },
  {
    id: "live-signals",
    label: "STREAM PROCESSING",
    title: "Turn live events into useful signals",
    description:
      "Process incoming events continuously to surface changes and operational signals while they are still actionable.",
    icon: Activity,
    flow: ["Event sources", "Stream processing", "Enrichment", "Live metrics"],
    stack: ["Kafka", "Spark", "Cloud storage", "Monitoring"],
    outcome: "Fresher visibility into activity without waiting for batch reports.",
    tone: "cyan",
  },
  {
    id: "knowledge-assistant",
    label: "GROUNDED AI",
    title: "Make internal knowledge easier to find",
    description:
      "Connect a curated document collection to a retrieval workflow that brings relevant source context into an assistant experience.",
    icon: BrainCircuit,
    flow: ["Curated documents", "Indexing", "Context retrieval", "Cited answer"],
    stack: ["Python", "Embeddings", "Search", "LLM"],
    outcome: "A clearer path from a natural-language question to its source material.",
    tone: "violet",
  },
  {
    id: "product-insights",
    label: "PRODUCT ANALYTICS",
    title: "Understand where customers find value",
    description:
      "Shape product events into clear measures of adoption, engagement, and retention, then make the patterns easy to explore.",
    icon: BarChart3,
    flow: ["Product events", "Clean event model", "Cohort analysis", "Decision"],
    stack: ["SQL", "dbt", "Metrics", "Visualization"],
    outcome: "A shared view of product behavior that can inform the next improvement.",
    tone: "amber",
  },
  {
    id: "release-confidence",
    label: "DELIVERY AUTOMATION",
    title: "Ship changes with a repeatable path",
    description:
      "Automate build, test, and deployment steps so teams can see what changed and catch issues before a release goes live.",
    icon: GitBranch,
    flow: ["Commit", "Build & test", "Review", "Deploy"],
    stack: ["Git", "GitHub Actions", "Docker", "Monitoring"],
    outcome: "A consistent delivery workflow with quality checks at each step.",
    tone: "green",
  },
];

function UseCaseCard({ useCase, index, onOpen }) {
  const Icon = useCase.icon;

  return (
    <li
      className={`use-case-entry use-case-entry--${index % 2 ? "right" : "left"}`}
    >
      <span
        className={`use-case-marker use-case-marker--${useCase.tone}`}
        aria-hidden="true"
      >
        <Icon size={22} strokeWidth={1.7} />
      </span>
      <article className={`use-case-card use-case-card--${useCase.tone}`}>
        <button
          className="use-case-card-trigger"
          type="button"
          aria-label={`Open details for ${useCase.title}`}
          onClick={() => onOpen(useCase)}
        />
        <div className="use-case-card-topline">
          <span className="use-case-index">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="use-case-label">{useCase.label}</span>
          <span className="use-case-icon" aria-hidden="true">
            <ArrowUpRight size={19} strokeWidth={1.7} />
          </span>
        </div>
        <h2>{useCase.title}</h2>
        <p className="use-case-description">{useCase.description}</p>

        <div className="use-case-flow" aria-label="Solution flow">
          {useCase.flow.map((step, stepIndex) => (
            <span className="use-case-flow-step" key={step}>
              {stepIndex > 0 && (
                <ArrowRight
                  className="use-case-flow-arrow"
                  size={13}
                  aria-hidden="true"
                />
              )}
              <span>{step}</span>
            </span>
          ))}
        </div>

        <div className="use-case-outcome">
          <span>DESIGNED OUTCOME</span>
          <p>{useCase.outcome}</p>
        </div>

        <ul className="use-case-stack" aria-label="Example technologies">
          {useCase.stack.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </article>
    </li>
  );
}

function UseCaseDialog({ useCase, onClose }) {
  const closeButtonRef = useRef(null);
  const Icon = useCase.icon;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (
        previouslyFocused instanceof HTMLElement &&
        previouslyFocused.isConnected
      ) {
        previouslyFocused.focus();
      }
    };
  }, [onClose]);

  return createPortal(
    <div
      className="use-case-dialog-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="use-case-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="use-case-dialog-title"
        aria-describedby="use-case-dialog-description"
      >
        <button
          className="use-case-dialog-close"
          type="button"
          aria-label="Close use case details"
          onClick={onClose}
          ref={closeButtonRef}
        >
          <X size={19} aria-hidden="true" />
        </button>

        <div className="use-case-dialog-heading">
          <span className={`use-case-dialog-icon use-case-dialog-icon--${useCase.tone}`}>
            <Icon size={25} strokeWidth={1.6} aria-hidden="true" />
          </span>
          <div>
            <p>{useCase.label} <span>/ USE CASE BLUEPRINT</span></p>
            <h2 id="use-case-dialog-title">{useCase.title}</h2>
          </div>
        </div>

        <p
          className="use-case-dialog-description"
          id="use-case-dialog-description"
        >
          {useCase.description}
        </p>

        <section className="use-case-dialog-section">
          <h3>Solution flow</h3>
          <ol className="use-case-dialog-flow">
            {useCase.flow.map((step, index) => (
              <li key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {step}
              </li>
            ))}
          </ol>
        </section>

        <section className="use-case-dialog-outcome">
          <span>DESIGNED OUTCOME</span>
          <p>{useCase.outcome}</p>
        </section>

        <section className="use-case-dialog-section">
          <h3>Example technologies</h3>
          <ul className="use-case-dialog-stack">
            {useCase.stack.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </section>

        <p className="use-case-dialog-note">
          ILLUSTRATIVE SOLUTION PATTERN · OUTCOMES DEPEND ON IMPLEMENTATION
        </p>
      </section>
    </div>,
    document.body,
  );
}

export default function UseCasesPage() {
  const [selectedCase, setSelectedCase] = useState(null);
  const closeDialog = useCallback(() => setSelectedCase(null), []);

  return (
    <section className="use-cases-page" aria-labelledby="use-cases-title">
      <div className="use-cases-page-inner">
        <header className="use-cases-hero">
          <div className="use-cases-hero-copy">
            <p className="use-cases-eyebrow">
              <span>FIELD NOTES / 01—05</span>
              <span>ILLUSTRATIVE BLUEPRINTS</span>
            </p>
            <h1 id="use-cases-title">
              Ideas built for
              <span>real-world problems.</span>
            </h1>
            <p className="use-cases-intro">
              Explore practical patterns for turning messy inputs into
              dependable systems, useful insights, and better experiences.
              These are solution blueprints—not claims of completed client
              projects.
            </p>
            <a className="use-cases-explore" href="#use-case-library">
              Explore the library
              <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="use-cases-hero-visual" aria-hidden="true">
            <div className="use-cases-visual-orbit use-cases-visual-orbit--outer" />
            <div className="use-cases-visual-orbit use-cases-visual-orbit--inner" />
            <div className="use-cases-visual-core">
              <Workflow size={37} strokeWidth={1.25} />
            </div>
            <span className="use-cases-visual-node use-cases-visual-node--one">
              <Database size={17} />
            </span>
            <span className="use-cases-visual-node use-cases-visual-node--two">
              <BrainCircuit size={17} />
            </span>
            <span className="use-cases-visual-node use-cases-visual-node--three">
              <BarChart3 size={17} />
            </span>
            <span className="use-cases-visual-caption">PROBLEM → PATTERN → VALUE</span>
          </div>
        </header>

        <section
          className="use-case-library"
          id="use-case-library"
          aria-labelledby="use-case-library-title"
        >
          <div className="use-case-library-heading">
            <div>
              <p className="use-cases-section-kicker">THE PLAYBOOK</p>
              <h2 id="use-case-library-title">Patterns with a purpose.</h2>
            </div>
            <span className="use-case-total">05 PATTERNS</span>
          </div>

          <ol className="use-case-timeline">
            {useCases.map((useCase, index) => (
              <UseCaseCard
                key={useCase.id}
                useCase={useCase}
                index={index}
                onOpen={setSelectedCase}
              />
            ))}
          </ol>
        </section>
      </div>
      {selectedCase && (
        <UseCaseDialog useCase={selectedCase} onClose={closeDialog} />
      )}
    </section>
  );
}
