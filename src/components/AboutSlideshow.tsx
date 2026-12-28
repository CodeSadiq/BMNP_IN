"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const SLIDES = [
  {
    src: "/images/about-innovation.jpg",
    alt: "BMNP team at Ministry of Education Innovation Cell and AICTE event",
    caption: "Ministry of Education Innovation Cell & AICTE event",
    width: 1280,
    height: 960,
  },
  {
    src: "/images/about-cimphony.jpg",
    alt: "BMNP stage presentation at CIMPHONY 2024",
    caption: "CIMPHONY 2024",
    width: 1280,
    height: 650,
  },
  {
    src: "/images/about-gathering.jpg",
    alt: "BMNP founders at a startup gathering",
    caption: "At a startup gathering",
    width: 2000,
    height: 1584,
  },
] as const;

export function AboutSlideshow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [paused]);

  const goPrev = () => {
    setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const goNext = () => {
    setIndex((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <div
      className="about-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="BMNP journey photos"
    >
      <div className="slide-frame">
        {SLIDES.map((slide, i) => {
          const isActive = i === index;
          return (
            <figure
              key={slide.src}
              className={`slide-item${isActive ? " is-active" : ""}`}
              aria-hidden={!isActive}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                width={slide.width}
                height={slide.height}
                priority={i === 0}
              />
              <figcaption className="slide-caption">
                <span>{slide.caption}</span>
                <span className="slide-count">
                  {i + 1} / {SLIDES.length}
                </span>
              </figcaption>
            </figure>
          );
        })}

        <button
          type="button"
          className="slide-arrow slide-prev"
          onClick={goPrev}
          aria-label="Previous photo"
        >
          ‹
        </button>
        <button
          type="button"
          className="slide-arrow slide-next"
          onClick={goNext}
          aria-label="Next photo"
        >
          ›
        </button>
      </div>

      <div className="slide-dots" role="tablist" aria-label="Choose photo">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            role="tab"
            className={`slide-dot${i === index ? " is-active" : ""}`}
            aria-selected={i === index}
            aria-label={`Show ${slide.caption}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
