import React, { useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowRight,
  Code2,
  Database,
  Download,
  Menu,
  Moon,
  Settings,
  Sun,
  Trophy,
  X,
} from "lucide-react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "./style.css";
import "./navigation-responsive.css";
import "./hero-background.css";
import "./technology-globe-loader.css";
import "./components/contact/contact-social.css";
import "./day-mode.css";
import SelectedWorkSection from "./components/selected-work/SelectedWorkSection.jsx";
import SystemIntro from "./components/system-intro/SystemIntro.jsx";
import AboutPage from "./components/about/AboutPage.jsx";

const contactLinks = {
  github: "https://github.com/Atha-rva",
  email: "https://mail.google.com/mail/?view=cm&fs=1&to=deshmukhatharva024%40gmail.com",
  linkedin: "https://www.linkedin.com/in/atharva-deshmukh-9b61b325b/",
};

const themeStorageKey = "portfolio-theme-v2";
const pageLoadingStorageKey = "portfolio-page-loading";

function getInitialTheme() {
  let theme = "night";
  try {
    const storedTheme = window.localStorage.getItem(themeStorageKey);
    if (storedTheme === "day" || storedTheme === "night") {
      theme = storedTheme;
    }
  } catch (error) {
    if (error instanceof DOMException) {
      console.warn("Theme preference could not be loaded.", error);
    } else {
      throw error;
    }
  }
  document.documentElement.dataset.theme = theme;
  return theme;
}

const portraitImages = [
  { src: "/images/atharva0.png", alt: "Atharva standing with a relaxed smile" },
];

function getSystemIntroVariant() {
  try {
    const isPageNavigation =
      window.sessionStorage.getItem(pageLoadingStorageKey) === "true";
    if (isPageNavigation) {
      window.sessionStorage.removeItem(pageLoadingStorageKey);
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return "simple";
      }
      return null;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return null;
    }

    if (window.sessionStorage.getItem("portfolio-system-intro-seen")) {
      return null;
    }
    window.sessionStorage.setItem("portfolio-system-intro-seen", "true");
    return "cinematic";
  } catch (error) {
    if (error instanceof DOMException) {
      console.warn("Intro session preference could not be saved.", error);
      return null;
    }
    throw error;
  }
}

const SkillsSection = React.lazy(() =>
  import("./components/technology-globe/TechnologyGlobeSection.jsx"),
);
const TechnologyDocsPage = React.lazy(() =>
  import("./components/technology-docs/TechnologyDocsPage.jsx"),
);
const UseCasesPage = React.lazy(() =>
  import("./components/use-cases/UseCasesPage.jsx"),
);
const ExperiencePage = React.lazy(() =>
  import("./components/experience/ExperiencePage.jsx"),
);

class SkillsSectionErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Failed to render the skills section.", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="technology-load-error" role="alert">
          The skills section could not be loaded. Please refresh the page to try
          again.
        </div>
      );
    }

    return this.props.children;
  }
}

function DeferredSkillsSection() {
  const sectionRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || shouldLoad) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShouldLoad(true);
        observer.disconnect();
      },
      { rootMargin: "160px 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div className="toolkit-deferred" id="skills" ref={sectionRef}>
      {shouldLoad && (
        <SkillsSectionErrorBoundary>
          <React.Suspense
            fallback={
              <div className="technology-load-fallback" role="status">
                Loading data engineering skills…
              </div>
            }
          >
            <SkillsSection />
          </React.Suspense>
        </SkillsSectionErrorBoundary>
      )}
    </div>
  );
}

const navigation = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "experience", label: "Experience", href: "/experience" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "use-cases", label: "Use Cases", href: "/use-cases" },
  { id: "docs", label: "Docs", href: "/docs" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "contact", label: "Contact", href: "#contact" },
];

function isDocsRoute() {
  return /^\/docs\/?$/.test(window.location.pathname);
}

function isExperienceRoute() {
  return /^\/experience\/?$/.test(window.location.pathname);
}

function isUseCasesRoute() {
  return /^\/use-cases\/?$/.test(window.location.pathname);
}

function isStandalonePageRoute() {
  return isDocsRoute() || isExperienceRoute() || isUseCasesRoute();
}

const technologies = [
  { name: "Python", icon: "python.svg", url: "https://www.python.org/" },
  {
    name: "Apache Spark",
    icon: "apache-spark.svg",
    url: "https://spark.apache.org/",
  },
  { name: "Kafka", icon: "kafka-icon.svg", url: "https://kafka.apache.org/" },
  {
    name: "Databricks",
    icon: "databricks-icon.svg",
    url: "https://www.databricks.com/",
  },
  {
    name: "Apache Airflow",
    icon: "apache-airflow.svg",
    url: "https://airflow.apache.org/",
  },
  { name: "AWS", icon: "aws.svg", url: "https://aws.amazon.com/" },
];

const heroMetrics = [
  { value: "10+", label: "Use Cases", Icon: Code2 },
  { value: "5+", label: "Projects", Icon: Database },
  { value: "2.6", label: "Years of Experience", Icon: Settings },
  { value: "100+", label: "DSA / SQL Solved", Icon: Trophy },
];

function HeroTechStack() {
  return (
    <div
      className="hero-tech-stack"
      aria-label="Key data engineering technologies"
    >
      <p className="hero-tech-label">DATA ENGINEERING STACK</p>
      <div className="hero-tech-items">
        {technologies.map((technology) => (
          <a
            className="hero-tech-item"
            href={technology.url}
            key={technology.name}
            target="_blank"
            rel="noreferrer"
            aria-label={`Learn about ${technology.name}`}
            title={technology.name}
          >
            <img
              src={`/images/technology-icons/${technology.icon}`}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <span>{technology.name}</span>
          </a>
        ))}
      </div>
      <ul className="hero-metrics" aria-label="Portfolio highlights">
        {heroMetrics.map(({ value, label, Icon }) => (
          <li className="hero-metric" key={label}>
            <Icon size={17} aria-hidden="true" />
            <strong>{value}</strong>
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CinematicPortrait({ portraits }) {
  const imageRef = useRef(null);
  const canvasRef = useRef(null);
  const transitionRef = useRef(null);
  const [displayIndex, setDisplayIndex] = useState(0);
  const [motionAllowed, setMotionAllowed] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (portraits.length < 2) return undefined;

    const hero = imageRef.current?.closest(".hero");
    const portrait = imageRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!hero || !portrait || !canvas || !context) {
      if (canvas) canvas.hidden = true;
      if (!context) {
        console.error("Canvas rendering is unavailable for the portrait effect.");
      }
      setMotionAllowed(false);
      return undefined;
    }

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let canvasAvailable = true;
    const imageCache = [portrait];
    const loadImage = (index) => {
      if (imageCache[index]) {
        const image = imageCache[index];
        if (image.complete && image.naturalWidth > 0) {
          return Promise.resolve(image);
        }
        return new Promise((resolve, reject) => {
          image.addEventListener("load", () => resolve(image), { once: true });
          image.addEventListener(
            "error",
            () =>
              reject(
                new Error(
                  `Portrait image could not be loaded: ${portraits[index].src}`,
                ),
              ),
            { once: true },
          );
        });
      }

      const image = new Image();
      image.decoding = "async";
      imageCache[index] = image;
      return new Promise((resolve, reject) => {
        image.onload = () => resolve(image);
        image.onerror = () =>
          reject(
            new Error(
              `Portrait image could not be loaded: ${portraits[index].src}`,
            ),
          );
        image.src = portraits[index].src;
      });
    };

    let animationFrame = 0;
    let switchTimer = 0;
    let currentIndex = 0;
    let targetIndex = 1;
    let transitionStartedAt = 0;
    let outgoingFragments = [];
    let outgoingFragmentMap = new Map();
    let incomingFragmentMap = new Map();
    let fragmentColumns = 0;
    let fragmentRows = 0;
    let viewportWidth = 0;
    let viewportHeight = 0;
    let pixelRatio = 1;
    let transitioning = false;
    let preparingTransition = false;
    let pendingManualSwitch = false;
    let initialized = false;
    let disposed = false;
    const transitionDuration = 2800;

    const getPortraitRect = (image) => {
      const heroRect = hero.getBoundingClientRect();
      const imageRect = portrait.getBoundingClientRect();
      if (!image?.naturalWidth || !image?.naturalHeight) return null;

      const scale = Math.min(
        imageRect.width / image.naturalWidth,
        imageRect.height / image.naturalHeight,
      );
      const width = image.naturalWidth * scale;
      const height = image.naturalHeight * scale;
      return {
        x: imageRect.left - heroRect.left + (imageRect.width - width) / 2,
        y: imageRect.top - heroRect.top + imageRect.height - height,
        width,
        height,
      };
    };

    const makeFragments = (image, rect, grid) => {
      const isMobile = window.matchMedia("(max-width: 760px)").matches;
      const cellSize = isMobile ? 17 : 12;
      const columns = grid?.columns ?? Math.max(1, Math.ceil(rect.width / cellSize));
      const rows = grid?.rows ?? Math.max(1, Math.ceil(rect.height / cellSize));
      const sampler = document.createElement("canvas");
      sampler.width = columns;
      sampler.height = rows;
      const samplerContext = sampler.getContext("2d", {
        willReadFrequently: true,
      });
      if (!samplerContext) {
        console.error("Canvas sampling is unavailable for the portrait effect.");
        return { items: [], columns, rows };
      }
      samplerContext.drawImage(image, 0, 0, columns, rows);
      const alpha = samplerContext.getImageData(0, 0, columns, rows).data;
      const output = [];

      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          const index = (row * columns + column) * 4;
          if (alpha[index + 3] < 12) continue;
          const seed = (row * 73856093) ^ (column * 19349663);
          const random = (offset) => {
            const value = Math.sin(seed + offset * 78.233) * 43758.5453;
            return value - Math.floor(value);
          };
          output.push({
            column,
            row,
            x: rect.x + (column / columns) * rect.width,
            y: rect.y + (row / rows) * rect.height,
            width: rect.width / columns + 0.5,
            height: rect.height / rows + 0.5,
            sourceX: (column / columns) * image.naturalWidth,
            sourceY: (row / rows) * image.naturalHeight,
            sourceWidth: image.naturalWidth / columns + 1,
            sourceHeight: image.naturalHeight / rows + 1,
            centerX: (column + 0.5) / columns,
            scatterX: 18 + random(1) * 58,
            scatterY: (random(2) - 0.5) * 82,
            rotation: (random(3) - 0.5) * 0.36,
            depth: 0.5 + random(4) * 0.8,
            glow: random(5) > 0.84,
            alpha: alpha[index + 3] / 255,
          });
        }
      }
      return { items: output, columns, rows };
    };

    const drawImageFragment = (
      image,
      fragment,
      x,
      y,
      width,
      height,
      alpha,
      rotation,
      glow,
    ) => {
      if (alpha <= 0.01 || width <= 0 || height <= 0) return;
      context.save();
      context.globalAlpha = Math.min(1, alpha * fragment.alpha);
      context.translate(x + width / 2, y + height / 2);
      context.rotate(rotation);
      context.scale(width / fragment.width, height / fragment.height);
      if (glow) {
        context.shadowColor = "rgba(45, 193, 255, 0.78)";
        context.shadowBlur = 11;
      }
      context.drawImage(
        image,
        fragment.sourceX,
        fragment.sourceY,
        fragment.sourceWidth,
        fragment.sourceHeight,
        -fragment.width / 2,
        -fragment.height / 2,
        fragment.width,
        fragment.height,
      );
      context.shadowBlur = 0;
      context.globalCompositeOperation = "screen";
      context.fillStyle = `rgba(76, 204, 255, ${glow ? 0.3 : 0.13})`;
      context.fillRect(
        -fragment.width / 2,
        -fragment.height / 2,
        fragment.width,
        fragment.height,
      );
      context.restore();
    };

    const drawFocusRing = () => {
      if (!portrait.matches(":focus-visible")) return;
      const rect = getPortraitRect(imageCache[currentIndex]);
      if (!rect) return;
      context.save();
      context.strokeStyle = "rgba(145, 186, 255, 0.9)";
      context.lineWidth = 2;
      context.setLineDash([5, 4]);
      context.strokeRect(rect.x, rect.y, rect.width, rect.height);
      context.restore();
    };

    const drawStaticPortrait = (image = imageCache[currentIndex]) => {
      if (!viewportWidth || !viewportHeight) return;
      context.clearRect(0, 0, viewportWidth, viewportHeight);
      const rect = getPortraitRect(image);
      if (image?.naturalWidth && rect) {
        context.drawImage(image, rect.x, rect.y, rect.width, rect.height);
      }
      drawFocusRing();
    };

    const resizeCanvas = () => {
      const rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      viewportWidth = rect.width;
      viewportHeight = rect.height;
      pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        window.innerWidth <= 760 ? 1 : 1.5,
      );
      canvas.width = Math.round(viewportWidth * pixelRatio);
      canvas.height = Math.round(viewportHeight * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const image = imageCache[currentIndex];
      const portraitRect = image?.naturalWidth ? getPortraitRect(image) : null;
      if (image && portraitRect) {
        const grid = makeFragments(image, portraitRect);
        outgoingFragments = grid.items;
        fragmentColumns = grid.columns;
        fragmentRows = grid.rows;
        outgoingFragmentMap = new Map(
          outgoingFragments.map((item) => [
            item.row * fragmentColumns + item.column,
            item,
          ]),
        );
        if (transitioning) {
          const nextRect = getPortraitRect(imageCache[targetIndex]);
          const targetItems = nextRect
            ? makeFragments(imageCache[targetIndex], nextRect, grid).items
            : [];
          incomingFragmentMap = new Map(
            targetItems.map((item) => [
              item.row * fragmentColumns + item.column,
              item,
            ]),
          );
        }
      }
      if (!transitioning && initialized) drawStaticPortrait(image);
    };

    const smoothEase = (value) => value * value * (3 - 2 * value);
    const drawTransition = (now) => {
      if (disposed || !transitioning) return;
      const progress = Math.min(1, (now - transitionStartedAt) / transitionDuration);
      const outgoing = imageCache[currentIndex];
      const incoming = imageCache[targetIndex];
      context.clearRect(0, 0, viewportWidth, viewportHeight);
      for (let cell = 0; cell < fragmentColumns * fragmentRows; cell += 1) {
        const index = cell;
        const fragment = outgoingFragmentMap.get(cell);
        if (fragment) {
          const oldStart = (1 - fragment.centerX) * 0.48;
          const oldProgress = Math.max(
            0,
            Math.min(1, (progress - oldStart) / 0.28),
          );
          if (oldProgress < 1) {
            const scatter = smoothEase(oldProgress);
            const waveActive = oldProgress > 0 && oldProgress < 1;
            const x = fragment.x + fragment.scatterX * scatter * fragment.depth;
            const y = fragment.y + fragment.scatterY * scatter * fragment.depth;
            const scale = 1 - scatter * 0.38;
            drawImageFragment(
              outgoing,
              fragment,
              x,
              y,
              fragment.width * scale,
              fragment.height * scale,
              1 - scatter,
              fragment.rotation * scatter,
              waveActive && (fragment.glow || index % 37 === 0),
            );
            if (waveActive && index % 13 === 0) {
              context.save();
              context.globalAlpha = 1 - scatter;
              context.fillStyle = "rgba(96, 220, 255, 0.88)";
              context.fillRect(
                x + fragment.width * 0.35,
                y + fragment.height * 0.35,
                2,
                2,
              );
              context.restore();
            }
          }
        }

        const incomingFragment = incomingFragmentMap.get(cell);
        if (!incomingFragment) continue;
        const newStart = 0.31 + incomingFragment.centerX * 0.48;
        const newProgress = Math.max(
          0,
          Math.min(1, (progress - newStart) / 0.24),
        );
        if (newProgress > 0) {
          const arrival = smoothEase(newProgress);
          const x =
            incomingFragment.x -
            (1 - arrival) * incomingFragment.scatterX * incomingFragment.depth;
          const y =
            incomingFragment.y +
            (1 - arrival) * incomingFragment.scatterY * 0.35;
          drawImageFragment(
            incoming,
            incomingFragment,
            x,
            y,
            incomingFragment.width * (0.68 + arrival * 0.32),
            incomingFragment.height * (0.68 + arrival * 0.32),
            arrival,
            incomingFragment.rotation * (1 - arrival),
            newProgress < 0.75 && (incomingFragment.glow || index % 37 === 0),
          );
        }
      }
      drawFocusRing();

      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(drawTransition);
      } else {
        currentIndex = targetIndex;
        transitioning = false;
        setDisplayIndex(currentIndex);
        resizeCanvas();
        if (pendingManualSwitch) {
          pendingManualSwitch = false;
          window.clearTimeout(switchTimer);
          beginTransition();
        } else {
          scheduleTransition();
        }
      }
    };

    const beginTransition = async () => {
      if (
        disposed ||
        transitioning ||
        preparingTransition ||
        motionPreference.matches
      ) {
        return;
      }
      preparingTransition = true;
      targetIndex = (currentIndex + 1) % portraits.length;
      try {
        await loadImage(targetIndex);
      } catch (error) {
        preparingTransition = false;
        console.error("Unable to load the next hero portrait.", error);
        scheduleTransition();
        return;
      }
      if (disposed || motionPreference.matches) {
        preparingTransition = false;
        return;
      }
      const outgoingRect = getPortraitRect(imageCache[currentIndex]);
      const incomingRect = getPortraitRect(imageCache[targetIndex]);
      if (!outgoingRect || !incomingRect) {
        preparingTransition = false;
        scheduleTransition();
        return;
      }
      const grid = makeFragments(imageCache[currentIndex], outgoingRect);
      outgoingFragments = grid.items;
      fragmentColumns = grid.columns;
      fragmentRows = grid.rows;
      outgoingFragmentMap = new Map(
        outgoingFragments.map((item) => [
          item.row * fragmentColumns + item.column,
          item,
        ]),
      );
      const targetItems = makeFragments(
        imageCache[targetIndex],
        incomingRect,
        grid,
      ).items;
      incomingFragmentMap = new Map(
        targetItems.map((item) => [
          item.row * fragmentColumns + item.column,
          item,
        ]),
      );
      if (outgoingFragments.length === 0 || incomingFragmentMap.size === 0) {
        preparingTransition = false;
        console.error("The portrait could not be sampled for its transition.");
        currentIndex = targetIndex;
        setDisplayIndex(currentIndex);
        resizeCanvas();
        scheduleTransition();
        return;
      }
      preparingTransition = false;
      transitioning = true;
      transitionStartedAt = performance.now();
      animationFrame = window.requestAnimationFrame(drawTransition);
    };

    function scheduleTransition() {
      window.clearTimeout(switchTimer);
      if (
        disposed ||
        motionPreference.matches ||
        document.visibilityState !== "visible"
      ) {
        return;
      }
      switchTimer = window.setTimeout(beginTransition, 4000);
    }

    const handleMotionPreference = () => {
      setMotionAllowed(!motionPreference.matches);
      window.clearTimeout(switchTimer);
      window.cancelAnimationFrame(animationFrame);
      transitioning = false;
      preparingTransition = false;
      if (motionPreference.matches) {
        canvas.style.opacity = "0";
        portrait.style.opacity = "1";
        setDisplayIndex(currentIndex);
        return;
      }
      if (!canvasAvailable) {
        portrait.style.opacity = "1";
        return;
      }
      initialized = true;
      canvas.style.opacity = "1";
      portrait.style.opacity = "0";
      resizeCanvas();
      scheduleTransition();
    };

    transitionRef.current = () => {
      if (motionPreference.matches) return;
      window.clearTimeout(switchTimer);
      if (transitioning || preparingTransition) {
        pendingManualSwitch = true;
        return;
      }
      beginTransition();
    };

    const initialize = async () => {
      if (motionPreference.matches) {
        setMotionAllowed(false);
        return;
      }
      try {
        await Promise.all(portraits.map((_, index) => loadImage(index)));
      } catch (error) {
        console.error("A hero portrait image failed to load.", error);
        canvasAvailable = false;
        canvas.hidden = true;
        portrait.style.opacity = "1";
        setMotionAllowed(false);
        return;
      }
      if (disposed) return;
      initialized = true;
      resizeCanvas();
      if (motionPreference.matches) {
        canvas.style.opacity = "0";
        portrait.style.opacity = "1";
      } else {
        canvas.style.opacity = "1";
        portrait.style.opacity = "0";
        scheduleTransition();
      }
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        window.clearTimeout(switchTimer);
      } else if (!transitioning) {
        scheduleTransition();
      }
    };

    const observer = new ResizeObserver(resizeCanvas);
    observer.observe(hero);
    observer.observe(portrait);
    motionPreference.addEventListener("change", handleMotionPreference);
    const onFocusChange = () => {
      if (!transitioning) drawStaticPortrait();
    };
    portrait.addEventListener("focus", onFocusChange);
    portrait.addEventListener("blur", onFocusChange);
    document.addEventListener("visibilitychange", onVisibilityChange);
    initialize();

    return () => {
      disposed = true;
      window.clearTimeout(switchTimer);
      window.cancelAnimationFrame(animationFrame);
      observer.disconnect();
      motionPreference.removeEventListener("change", handleMotionPreference);
      portrait.removeEventListener("focus", onFocusChange);
      portrait.removeEventListener("blur", onFocusChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      transitionRef.current = null;
    };
  }, [portraits]);

  return (
    <img
      className="person"
      src={portraits[0].src}
      alt={portraits[0].alt}
    />
  );
}

function App() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const cursorRef = useRef(null);
  const [theme, setTheme] = useState(getInitialTheme);
  const [activeSection, setActiveSection] = useState(() =>
    isDocsRoute()
      ? "docs"
      : isExperienceRoute()
        ? "experience"
        : isUseCasesRoute()
          ? "use-cases"
          : window.location.pathname.startsWith("/practices/")
            ? "projects"
            : "home",
  );
  const [systemIntroVariant, setSystemIntroVariant] = useState(getSystemIntroVariant);
  const [showRouteLoader, setShowRouteLoader] = useState(false);

  useEffect(() => {
    const markPageNavigation = () => {
      try {
        window.sessionStorage.setItem(pageLoadingStorageKey, "true");
      } catch (error) {
        if (error instanceof DOMException) {
          console.warn("Page loading state could not be saved.", error);
        } else {
          throw error;
        }
      }
    };

    window.addEventListener("beforeunload", markPageNavigation);
    return () => {
      window.removeEventListener("beforeunload", markPageNavigation);
    };
  }, []);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (
      !cursor ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return undefined;
    }

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");
    let animationFrame = 0;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let cursorX = targetX;
    let cursorY = targetY;
    let hasMoved = false;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const animateCursor = () => {
      if (reduceMotion.matches) {
        cursorX = targetX;
        cursorY = targetY;
      } else {
        cursorX += (targetX - cursorX) * 0.12;
        cursorY += (targetY - cursorY) * 0.12;
      }

      cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;

      if (
        !reduceMotion.matches &&
        (Math.abs(targetX - cursorX) > 0.1 ||
          Math.abs(targetY - cursorY) > 0.1)
      ) {
        animationFrame = window.requestAnimationFrame(animateCursor);
      } else {
        animationFrame = 0;
      }
    };
    const updateCursor = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!hasMoved) {
        cursorX = targetX;
        cursorY = targetY;
        hasMoved = true;
      }
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(animateCursor);
      }

      const target =
        event.target instanceof Element
          ? event.target.closest(
              "a, button, input, textarea, select, summary, [role='button'], [tabindex]:not([tabindex='-1'])",
            )
          : null;
      cursor.classList.add("is-visible");
      cursor.classList.toggle("is-interactive", Boolean(target));
    };
    const hideCursor = () => cursor.classList.remove("is-visible");
    const showCursor = () => cursor.classList.add("is-visible");
    const pressCursor = () => cursor.classList.add("is-pressed");
    const releaseCursor = () => cursor.classList.remove("is-pressed");

    window.addEventListener("pointermove", updateCursor, { passive: true });
    window.addEventListener("pointerenter", showCursor);
    window.addEventListener("pointerleave", hideCursor);
    window.addEventListener("pointerdown", pressCursor, { passive: true });
    window.addEventListener("pointerup", releaseCursor, { passive: true });
    window.addEventListener("pointercancel", releaseCursor, { passive: true });

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("pointermove", updateCursor);
      window.removeEventListener("pointerenter", showCursor);
      window.removeEventListener("pointerleave", hideCursor);
      window.removeEventListener("pointerdown", pressCursor);
      window.removeEventListener("pointerup", releaseCursor);
      window.removeEventListener("pointercancel", releaseCursor);
      root.classList.remove("has-custom-cursor");
      cursor.classList.remove("is-visible", "is-interactive", "is-pressed");
    };
  }, [activeSection]);

  useEffect(() => {
    const root = document.documentElement;
    let scrollbarTimeout = 0;
    const showScrollbar = () => {
      root.classList.add("is-scrolling");
      window.clearTimeout(scrollbarTimeout);
      scrollbarTimeout = window.setTimeout(() => {
        root.classList.remove("is-scrolling");
      }, 700);
    };

    window.addEventListener("scroll", showScrollbar, { passive: true });
    return () => {
      window.clearTimeout(scrollbarTimeout);
      window.removeEventListener("scroll", showScrollbar);
      root.classList.remove("is-scrolling");
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    themeColor?.setAttribute(
      "content",
      theme === "day" ? "#f4f8fc" : "#070d17",
    );
    try {
      window.localStorage.setItem(themeStorageKey, theme);
    } catch (error) {
      if (error instanceof DOMException) {
        console.warn("Theme preference could not be saved.", error);
      } else {
        throw error;
      }
    }
  }, [theme]);
  const completeSystemIntro = useCallback(() => {
    setSystemIntroVariant(null);

    if (
      window.location.pathname === "/" &&
      window.location.hash === ""
    ) {
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      });
    }
  }, []);

  useEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    const isCleanRootVisit =
      window.location.pathname === "/" &&
      window.location.hash === "";

    if (isCleanRootVisit) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let lenis = null;
    const updateSmoothScroll = () => {
      if (motionPreference.matches) {
        lenis?.destroy();
        lenis = null;
        return;
      }

      if (!lenis) {
        lenis = new Lenis({
          anchors: true,
          autoRaf: true,
          lerp: 0.08,
          smoothWheel: true,
          wheelMultiplier: 0.9,
        });
        lenis.on("scroll", () => {
          window.dispatchEvent(new Event("portfolio:lenis-scroll"));
        });
      }
    };
    updateSmoothScroll();
    motionPreference.addEventListener("change", updateSmoothScroll);

    let initialPositionFrame = 0;
    if (isCleanRootVisit) {
      initialPositionFrame = window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      });
    }

    let initialHashFrame = 0;
    const initialHash = window.location.hash.slice(1);
    if (!isCleanRootVisit && initialHash) {
      initialHashFrame = window.requestAnimationFrame(() => {
        const target = document.getElementById(initialHash);
        if (!target) return;

        target.scrollIntoView({ block: "start", behavior: "instant" });
      });
    }

    const updateHeader = () => setScrolled(window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    const sections = navigation
      .filter((item) => item.href.startsWith("#"))
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);
    let activeSectionFrame = 0;
    const updateActiveSection = () => {
      if (activeSectionFrame) return;

      activeSectionFrame = window.requestAnimationFrame(() => {
        activeSectionFrame = 0;
        if (isDocsRoute()) {
          setActiveSection("docs");
          return;
        }
        if (isExperienceRoute()) {
          setActiveSection("experience");
          return;
        }
        if (isUseCasesRoute()) {
          setActiveSection("use-cases");
          return;
        }
        if (window.location.pathname.startsWith("/practices/")) {
          setActiveSection("projects");
          return;
        }
        const activeLine = Math.min(window.innerHeight * 0.35, 180);
        const currentSection = sections
          .filter((section) => section.getBoundingClientRect().top <= activeLine)
          .sort(
            (a, b) =>
              b.getBoundingClientRect().top - a.getBoundingClientRect().top,
          )[0];

        if (currentSection) setActiveSection(currentSection.id);
      });
    };
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("portfolio:lenis-scroll", updateActiveSection);

    const updateActiveRoute = () => {
      if (isDocsRoute()) {
        setActiveSection("docs");
        return;
      }
      if (isExperienceRoute()) {
        setActiveSection("experience");
        return;
      }
      if (isUseCasesRoute()) {
        setActiveSection("use-cases");
        return;
      }
      if (window.location.pathname.startsWith("/practices/")) {
        setActiveSection("projects");
        return;
      }
      const hashSection = window.location.hash.slice(1);
      if (navigation.some((item) => item.href === `#${hashSection}`)) {
        setActiveSection(hashSection);
      }
    };
    const scrollToPracticeTop = () => {
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    };
    let routeLoaderTimer = 0;
    const showSimpleRouteLoader = () => {
      window.clearTimeout(routeLoaderTimer);
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setShowRouteLoader(true);
      }
      routeLoaderTimer = window.setTimeout(() => setShowRouteLoader(false), 900);
    };
    const updateRoute = () => {
      updateActiveRoute();
      showSimpleRouteLoader();
    };
    window.addEventListener("portfolio:route-change", updateRoute);
    window.addEventListener("portfolio:practice-open", scrollToPracticeTop);
    window.addEventListener("popstate", updateRoute);

    return () => {
      window.cancelAnimationFrame(initialPositionFrame);
      window.cancelAnimationFrame(initialHashFrame);
      window.history.scrollRestoration = previousScrollRestoration;
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("portfolio:lenis-scroll", updateActiveSection);
      window.removeEventListener("portfolio:route-change", updateRoute);
      window.removeEventListener("portfolio:practice-open", scrollToPracticeTop);
      window.removeEventListener("popstate", updateRoute);
      window.clearTimeout(routeLoaderTimer);
      window.cancelAnimationFrame(activeSectionFrame);
      motionPreference.removeEventListener("change", updateSmoothScroll);
      lenis?.destroy();
    };
  }, []);

  return (
    <>
      <span className="custom-cursor" ref={cursorRef} aria-hidden="true">
        Cursor
      </span>
      {systemIntroVariant && (
        <SystemIntro
          onComplete={completeSystemIntro}
          variant={systemIntroVariant}
        />
      )}
      {showRouteLoader && !systemIntroVariant && (
        <SystemIntro
          onComplete={() => setShowRouteLoader(false)}
          variant="simple"
        />
      )}
      <header
        className={`header${scrolled ? " scrolled" : ""}`}
      >
        <a
          className="brand"
          href={isStandalonePageRoute() ? "/#home" : "#home"}
          onClick={(event) => {
            setActiveSection("home");
            if (
              window.location.pathname.startsWith("/practices/") &&
              event.button === 0 &&
              !event.metaKey &&
              !event.ctrlKey &&
              !event.shiftKey &&
              !event.altKey
            ) {
              event.preventDefault();
              window.location.assign("/#home");
            }
          }}
        >
          <img
            className="brand-logo"
            src="/images/logo-transparent.png"
            alt="Atharva Deshmukh"
          />
        </a>
        <button
          className="menu"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          className={open ? "nav show" : "nav"}
          aria-label="Main navigation"
        >
          {navigation.map(({ id, label, href }) => {
            return (
              <a
                className={activeSection === id ? "active" : ""}
                key={id}
                href={href}
                aria-current={activeSection === id ? "location" : undefined}
                onClick={(event) => {
                  setOpen(false);
                  setActiveSection(id);
                  if (
                    isStandalonePageRoute() &&
                    href.startsWith("#")
                  ) {
                    event.preventDefault();
                    window.location.assign(`/${href}`);
                    return;
                  }
                  if (
                    href.startsWith("#") &&
                    id !== "projects" &&
                    window.location.pathname.startsWith("/practices/") &&
                    event.button === 0 &&
                    !event.metaKey &&
                    !event.ctrlKey &&
                    !event.shiftKey &&
                    !event.altKey
                  ) {
                    event.preventDefault();
                    window.location.assign(`/#${id}`);
                    return;
                  }
                  if (
                    id === "projects" &&
                    event.button === 0 &&
                    !event.metaKey &&
                    !event.ctrlKey &&
                    !event.shiftKey &&
                    !event.altKey
                  ) {
                    window.dispatchEvent(new Event("portfolio:show-practices"));
                  }
                }}
              >
                {label}
              </a>
            );
          })}
        </nav>
        <div className="header-actions">
          <a
            className="connect connect-btn"
            href={contactLinks.email}
            target="_blank"
            rel="noreferrer"
            aria-label="Let's Connect by email"
          >
            <span className="connect-label">Let's Connect</span>
            <ArrowRight className="arrow" size={16} aria-hidden="true" />
          </a>
          <button
            className="theme-toggle"
            type="button"
            onClick={() =>
              setTheme((currentTheme) =>
                currentTheme === "day" ? "night" : "day",
              )
            }
            aria-label={`Switch to ${theme === "day" ? "night" : "day"} mode`}
            aria-pressed={theme === "night"}
            title={`Switch to ${theme === "day" ? "night" : "day"} mode`}
            data-theme={theme}
          >
            <span className="theme-toggle-track" aria-hidden="true">
              <Sun className="theme-toggle-sun" />
              <Moon className="theme-toggle-moon" />
              <span className="theme-toggle-thumb">
                {theme === "day" ? <Sun /> : <Moon />}
              </span>
            </span>
          </button>
        </div>
      </header>

      <main>
        {isUseCasesRoute() ? (
          <React.Suspense
            fallback={
              <div className="technology-load-fallback" role="status">
                Loading use cases...
              </div>
            }
          >
            <UseCasesPage />
          </React.Suspense>
        ) : isDocsRoute() ? (
          <React.Suspense
            fallback={
              <div className="technology-load-fallback" role="status">
                Loading official technology docs...
              </div>
            }
          >
            <TechnologyDocsPage />
          </React.Suspense>
        ) : isExperienceRoute() ? (
          <React.Suspense
            fallback={
              <div className="technology-load-fallback" role="status">
                Loading experience timeline...
              </div>
            }
          >
            <ExperiencePage />
          </React.Suspense>
        ) : (
          <>
        <section className="hero" id="home">
          <div className="sky" />
          <div className="mountain m1" />
          <div className="mountain m2" />
          <div className="mountain m3" />
          <div className="hero-copy">
            <p className="hello">Hi, I'm</p>
            <h1>
              Atharva
              <br />
              <span>Deshmukh</span>
            </h1>
            <h2>Data Engineer</h2>
            <p className="desc">
              I build reliable data pipelines that transform raw information
              into trusted, analytics-ready insights.
            </p>
            <div className="actions">
              <a
                className="btn primary"
                href="#projects"
                onClick={(event) => {
                  if (
                    event.button === 0 &&
                    !event.metaKey &&
                    !event.ctrlKey &&
                    !event.shiftKey &&
                    !event.altKey
                  ) {
                    window.dispatchEvent(
                      new Event("portfolio:show-practices"),
                    );
                  }
                }}
              >
                View My Work <ArrowRight size={17} />
              </a>
              <a className="btn ghost" href="#contact">
                <Download size={16} /> Download Resume
              </a>
            </div>
            <HeroTechStack />
          </div>
          <div className="person-glow" />
          <CinematicPortrait portraits={portraitImages} />
          <a className="scroll" href="#about" aria-label="Scroll to the About section">
            <span className="scroll-mouse" aria-hidden="true">
              <i />
            </span>
            <span>Scroll to explore</span>
            <ArrowDown size={15} aria-hidden="true" />
          </a>
        </section>

        <AboutPage />

        <DeferredSkillsSection />

        <SelectedWorkSection />

        <section className="contact" id="contact">
          <label>04 / WHAT'S NEXT?</label>
          <h2>
            Have a good idea?
            <br />
            <span>Let's build it.</span>
          </h2>
          <p>
            I'm open to frontend opportunities, collaborations, and interesting
            product problems.
          </p>
          <a
            className="btn primary"
            href={contactLinks.email}
            target="_blank"
            rel="noreferrer"
          >
            Get in touch <ArrowRight size={17} />
          </a>
          <div className="social">
            <a href={contactLinks.github} aria-label="GitHub" target="_blank" rel="noreferrer">
              <img
                className="social-icon social-icon--github"
                src="/images/social-icons/github.svg"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
              />
            </a>
            <a href={contactLinks.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
              <img
                className="social-icon"
                src="/images/social-icons/linkedin.svg"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
              />
            </a>
            <a
              href={contactLinks.email}
              aria-label="Email"
              target="_blank"
              rel="noreferrer"
            >
              <img
                className="social-icon social-icon--gmail"
                src="/images/social-icons/gmail.svg"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
              />
            </a>
          </div>
        </section>
          </>
        )}
      </main>
      <footer>
        <a
          className="brand"
          href={isStandalonePageRoute() ? "/#home" : "#home"}
        >
          <img className="brand-logo" src="/images/logo-transparent.png" alt="" />
          Atharva Deshmukh
        </a>
        <span>Designed with intention · © {new Date().getFullYear()}</span>
        <a href={isStandalonePageRoute() ? "/#home" : "#home"}>
          Back to top ↑
        </a>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
