"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function HomeScrollEffects() {
  const scope = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.to("[data-parallax='hero-mockup']", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-home-hero]",
          start: "top top",
          end: "bottom top",
          scrub: 0.8
        }
      });

      gsap.utils.toArray<HTMLElement>("[data-scroll-accent]").forEach((element) => {
        gsap.fromTo(
          element,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left center",
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top 78%",
              end: "bottom 35%",
              scrub: 0.7
            }
          }
        );
      });
    }, scope);

    return () => context.revert();
  }, []);

  return <div ref={scope} aria-hidden="true" />;
}
