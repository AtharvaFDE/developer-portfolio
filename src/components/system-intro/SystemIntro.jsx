import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import "./system-intro.css";

export default function SystemIntro({ onComplete, variant = "cinematic" }) {
  const introRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const completedRef = useRef(false);

  useEffect(() => {
    if (variant === "simple") {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const timer = window.setTimeout(() => onComplete?.(), 900);
      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = previousOverflow;
      };
    }

    const root = introRef.current;
    if (!root) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const pendingImages = Array.from(document.images).filter((image) => !image.complete);
    const imageReady = pendingImages.length
      ? Promise.all(pendingImages.map((image) => new Promise((resolve) => {
          image.addEventListener("load", resolve, { once: true });
          image.addEventListener("error", resolve, { once: true });
        })))
      : Promise.resolve();
    const fontReady = document.fonts?.ready ?? Promise.resolve();

    let currentProgress = 0;
    let ready = false;
    let frame = 0;
    let lastPaint = 0;
    let renderedProgress = 0;
    let watchdog = 0;

    const finishResources = () => {
      ready = true;
    };

    Promise.all([imageReady, fontReady, document.readyState === "complete"
      ? Promise.resolve()
      : new Promise((resolve) => window.addEventListener("load", resolve, { once: true })),
    ]).then(finishResources);
    watchdog = window.setTimeout(finishResources, 2400);

    const update = (timestamp) => {
      if (timestamp - lastPaint >= 50) {
        lastPaint = timestamp;
        const resourceEntries = performance.getEntriesByType("resource");
        const completedEntries = resourceEntries.filter((entry) => entry.responseEnd > 0).length;
        const resourceRatio = resourceEntries.length
          ? completedEntries / resourceEntries.length
          : 1;
        const target = ready ? 100 : 12 + resourceRatio * 78;
        currentProgress += (target - currentProgress) * (ready ? 0.14 : 0.07);

        const nextProgress = ready && currentProgress >= 99.25
          ? 100
          : Math.min(99, Math.floor(currentProgress));
        if (nextProgress !== renderedProgress) {
          renderedProgress = nextProgress;
          setProgress(nextProgress);
        }

      }
      frame = window.requestAnimationFrame(update);
    };
    frame = window.requestAnimationFrame(update);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(watchdog);
      document.body.style.overflow = previousOverflow;
    };
  }, [variant, onComplete]);

  useEffect(() => {
    if (variant !== "cinematic" || progress !== 100 || completedRef.current) return;
    completedRef.current = true;

    const root = introRef.current;
    gsap.to(root, {
      opacity: 0,
      filter: "blur(12px)",
      duration: 0.72,
      delay: 0.12,
      ease: "power3.inOut",
      onComplete: () => onComplete?.(),
    });
  }, [progress, variant, onComplete]);

  if (variant === "simple") {
    return (
      <div className="system-intro-overlay system-intro-simple" ref={introRef} role="status" aria-label="Loading page">
        <div className="system-intro-simple-loader" aria-hidden="true">
          <span />
        </div>
      </div>
    );
  }

  return (
    <div
      className="system-intro-overlay"
      ref={introRef}
      role="status"
      aria-label={`Loading portfolio, ${progress}%`}
    >
      <div className="minimal-loader">
        <div className="minimal-loader-progress">
          <div className="minimal-loader-percentage" aria-hidden="true">
            {String(progress).padStart(2, "0")}
            <span className="minimal-loader-symbol">%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
