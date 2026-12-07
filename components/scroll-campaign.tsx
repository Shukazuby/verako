"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function ScrollCampaign({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const conditions = gsap.matchMedia();
    conditions.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const hero = root.querySelector(".hero");
        gsap.to(".campaign-progress span", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });
        if (hero) {
          gsap.to(".hero-image picture, .hero-runway-video", {
            yPercent: 16,
            scale: 1.12,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
          gsap.to(".hero-content", {
            y: -40,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
        for (const item of root.querySelectorAll<HTMLElement>(
          "[data-scroll-frame]",
        )) {
          gsap.fromTo(
            item,
            { "--frame-inset": "14%", "--frame-scale": 1.12 },
            {
              "--frame-inset": "0%",
              "--frame-scale": 1,
              ease: "none",
              scrollTrigger: {
                trigger: item,
                start: "top 97%",
                end: "top 56%",
                scrub: true,
              },
            },
          );
        }
        for (const heading of root.querySelectorAll(".section-heading h2")) {
          gsap.fromTo(
            heading,
            { y: 22 },
            {
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: heading.parentElement,
                start: "top bottom",
                end: "top 65%",
                scrub: true,
              },
            },
          );
        }
      },
      root,
    );
    return () => conditions.revert();
  }, []);

  return (
    <div ref={ref} className="scroll-campaign">
      <div className="campaign-progress" aria-hidden="true">
        <span />
      </div>
      {children}
    </div>
  );
}

export function CampaignGallery({ children }: { children: ReactNode }) {
  const rail = useRef<HTMLDivElement>(null);

  function move(direction: number) {
    const element = rail.current;
    if (!element) return;
    const spreads = Array.from(element.children);
    const start = spreads[0]?.getBoundingClientRect().left ?? 0;
    const stops = spreads.map(
      (spread) => spread.getBoundingClientRect().left - start,
    );
    const current = element.scrollLeft;
    const target =
      direction > 0
        ? stops.find((stop) => stop > current + 4)
        : stops.findLast((stop) => stop < current - 4);
    if (target !== undefined) element.scrollTo({ left: target });
  }

  return (
    <div className="campaign-gallery">
      <div className="campaign-gallery-controls">
        <span className="label">Browse the looks</span>
        <button
          type="button"
          className="icon"
          aria-label="Previous look"
          onClick={() => move(-1)}
        >
          <ChevronLeft />
        </button>
        <button
          type="button"
          className="icon"
          aria-label="Next look"
          onClick={() => move(1)}
        >
          <ChevronRight />
        </button>
      </div>
      <div
        ref={rail}
        className="look-gallery"
        tabIndex={0}
        role="region"
        aria-label="Scrollable campaign gallery"
      >
        {children}
      </div>
    </div>
  );
}
