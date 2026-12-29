"use client";

import {
  useEffect,
  useState,
  useSyncExternalStore,
  type FocusEvent,
} from "react";
import Image from "next/image";
import styles from "./HeroCarousel.module.css";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const mediaQuery = window.matchMedia(reducedMotionQuery);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getReducedMotionPreference() {
  return window.matchMedia(reducedMotionQuery).matches;
}

type HeroSlide = {
  src: string;
  alt: string;
};

export function HeroCarousel({ slides }: { slides: readonly HeroSlide[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionPreference,
    () => false,
  );

  useEffect(() => {
    if (slides.length < 2 || prefersReducedMotion || isFocused) return;

    const timer = window.setTimeout(
      () => setActiveIndex((index) => (index + 1) % slides.length),
      7000,
    );
    return () => window.clearTimeout(timer);
  }, [activeIndex, isFocused, prefersReducedMotion, slides.length]);

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsFocused(false);
    }
  };

  return (
    <div
      className={styles.carousel}
      role="region"
      aria-label="Photographies de l’UNC"
      aria-roledescription="carrousel"
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={handleBlur}
    >
      {slides.map((slide, index) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={index === activeIndex ? slide.alt : ""}
          aria-hidden={index !== activeIndex}
          fill
          priority={index === 0}
          sizes="100vw"
          className={`${styles.image}${index === activeIndex ? ` ${styles.active}` : ""}`}
        />
      ))}
      <div className={styles.controls} role="group" aria-label="Choisir une image">
        <div className={styles.dots}>
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              className={`${styles.dot}${index === activeIndex ? ` ${styles.selectedDot}` : ""}`}
              aria-label={`Afficher l’image ${index + 1}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
