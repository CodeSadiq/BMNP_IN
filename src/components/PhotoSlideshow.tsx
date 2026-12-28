"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export interface SlideItem {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  readonly width: number;
  readonly height: number;
}

interface PhotoSlideshowProps {
  slides: readonly SlideItem[];
  ariaLabel: string;
}

export function PhotoSlideshow({ slides, ariaLabel }: PhotoSlideshowProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const goPrev = () => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div
      className="about-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      <div className="slide-frame">
        {slides.map((slide, i) => {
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
                loading={i === 0 ? "eager" : "lazy"}
              />
              <figcaption className="slide-caption">
                <span>{slide.caption}</span>
                <span className="slide-count">
                  {i + 1} / {slides.length}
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
        {slides.map((slide, i) => (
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
