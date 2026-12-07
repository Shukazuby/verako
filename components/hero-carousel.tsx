"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type TouchEvent,
} from "react";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const titles = ["Concrete Culture campaign", "Concrete Culture runway"];

export function HeroCarousel({
  photos,
  children,
  footer,
}: {
  photos: [ReactNode, ReactNode];
  children: ReactNode;
  footer: ReactNode;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const reducedMotion = useReducedMotion();
  const video = useRef<HTMLVideoElement>(null);
  const origin = useRef<{ x: number; y: number } | null>(null);
  const rotating = !paused && !reducedMotion;

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((index) => (index + 1) % photos.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [active, rotating, photos.length]);

  useEffect(() => {
    const clip = video.current;
    if (!clip) return;
    if (active === 1 && rotating) {
      void clip.play().catch(() => {});
    } else {
      clip.pause();
    }
  }, [active, rotating]);

  function move(direction: number) {
    setActive((index) => (index + direction + photos.length) % photos.length);
  }

  function finishSwipe(event: TouchEvent<HTMLElement>) {
    const start = origin.current;
    origin.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch) return;
    const x = touch.clientX - start.x;
    const y = touch.clientY - start.y;
    if (Math.abs(x) >= 48 && Math.abs(x) > Math.abs(y) * 1.35) {
      move(x < 0 ? 1 : -1);
    }
  }

  return (
    <section
      className="hero"
      data-slide={active}
      aria-label="Concrete Culture campaign"
      aria-roledescription="carousel"
      onTouchStart={(event) => {
        const touch = event.touches[0];
        origin.current =
          event.touches.length === 1 && touch
            ? { x: touch.clientX, y: touch.clientY }
            : null;
      }}
      onTouchEnd={finishSwipe}
      onTouchCancel={() => {
        origin.current = null;
      }}
    >
      <div className="hero-image">
        {photos.map((photo, index) => (
          <div
            key={titles[index]}
            className="hero-slide"
            data-active={active === index}
            aria-hidden={active !== index}
          >
            {photo}
            {index === 1 && (
              <video
                ref={video}
                className="hero-runway-video"
                data-playing={playing}
                src="/verako/hero-runway-walk.mp4"
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
                onPlaying={() => setPlaying(true)}
              />
            )}
          </div>
        ))}
      </div>
      {children}
      <div className="hero-bottom">
        {footer}
        <div
          className="hero-slide-controls"
          role="group"
          aria-label="Campaign slides"
        >
          <button
            className="icon"
            type="button"
            aria-label="Previous campaign slide"
            onClick={() => move(-1)}
          >
            <ChevronLeft size={21} />
          </button>
          <span aria-live={rotating ? "off" : "polite"}>
            <span aria-hidden="true">
              0{active + 1} / 0{photos.length}
            </span>
            <span className="sr-only">
              {titles[active]}, slide {active + 1} of {photos.length}
            </span>
          </span>
          <button
            className="icon"
            type="button"
            aria-label="Next campaign slide"
            onClick={() => move(1)}
          >
            <ChevronRight size={21} />
          </button>
          <button
            className="icon hero-autoplay-toggle"
            type="button"
            aria-label={
              paused ? "Resume campaign autoplay" : "Pause campaign autoplay"
            }
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? <Play size={17} /> : <Pause size={17} />}
          </button>
        </div>
      </div>
    </section>
  );
}
