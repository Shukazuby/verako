"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function HeroTitle() {
  const reduced = useReducedMotion();
  return (
    <h1 aria-label="Beyond the ordinary.">
      {["Beyond the", "ordinary."].map((line, i) => (
        <span className="title-mask" key={line}>
          <motion.span
            initial={reduced ? false : { y: "100%" }}
            animate={{ y: 0 }}
            transition={{
              duration: 0.7,
              delay: i * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

export function ParallaxPhoto({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const match = gsap.matchMedia();
    match.add(
      "(prefers-reduced-motion: no-preference) and (min-width: 621px)",
      () => {
        gsap.fromTo(
          ".parallax-layer",
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: ref.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      },
      ref,
    );
    return () => match.revert();
  }, []);
  return (
    <div className={`parallax-frame ${className}`} ref={ref}>
      <div className="parallax-layer">{children}</div>
    </div>
  );
}
const statement =
  "We come from different streets, carry different stories and move to our own rhythm. VÉRAKO is for those who refuse to fit into a mould.";
export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const match = gsap.matchMedia();
    match.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.fromTo(
          ".manifesto-word",
          { color: "#767671" },
          {
            color: "#f2f1ec",
            stagger: 0.07,
            scrollTrigger: {
              trigger: ref.current,
              start: "top 86%",
              end: "bottom 55%",
              scrub: true,
            },
          },
        );
      },
      ref,
    );
    return () => match.revert();
  }, []);
  return (
    <section className="manifesto section" ref={ref}>
      <p className="label">
        <span className="signal" /> The VÉRAKO manifesto
      </p>
      <p className="manifesto-copy" aria-label={statement}>
        {statement.split(" ").map((word, i) => (
          <span key={i} aria-hidden="true" className="manifesto-word">
            {word}{" "}
          </span>
        ))}
      </p>
    </section>
  );
}
