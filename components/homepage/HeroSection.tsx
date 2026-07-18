"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Arrow } from "@/components/ui/Arrow";
import { HeroMicScene } from "@/components/homepage/HeroMicScene";

const capabilities = [
  {
    title: "Hudobná tvorba a produkcia",
    copy: "Kompozícia, aranžmány, hudobné podklady, nahrávanie interpretov, mix a mastering.",
    className: "callout-music",
  },
  {
    title: "Reklama a zvuk značky",
    copy: "Rádiové a televízne spoty, jingle, zvučky, podmazy, voiceover a hlasová banka.",
    className: "callout-advertising",
  },
  {
    title: "Audioknihy a audiohry",
    copy: "Herci, rozprávači, komentáre, prezentácie, réžia hovoreného slova a postprodukcia.",
    className: "callout-voice",
  },
  {
    title: "Film, javisko a živý záznam",
    copy: "Scénická hudba, hudobno-dramatické diela a mobilný záznam koncertov, zborov a orchestrov.",
    className: "callout-live",
  },
];

export function HeroSection() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const sceneProgress = useRef(0);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(min-width: 769px) and (prefers-reduced-motion: no-preference)", () => {
      if (!root.current || !pin.current) return;
      const callouts = gsap.utils.toArray<HTMLElement>(".hero-callout", root.current);
      const marks = gsap.utils.toArray<HTMLElement>(".story-mark", root.current);

      gsap.set(callouts, { autoAlpha: 0, y: 42, scale: 0.96 });
      gsap.set(marks, { scaleX: 0.18, opacity: 0.24, transformOrigin: "left" });

      const timeline = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=280%",
          pin: pin.current,
          scrub: 1.1,
          anticipatePin: 1,
        },
      });

      timeline.to(sceneProgress, { current: 1, duration: 4, ease: "none" }, 0);
      timeline.to(".hero-main-copy", {
        autoAlpha: 0,
        y: -58,
        scale: 0.94,
        transformOrigin: "left center",
        duration: 0.42,
      }, 0.06);

      callouts.forEach((callout, index) => {
        const at = 0.82 + index * 0.72;
        timeline.to(callout, { autoAlpha: 1, y: 0, scale: 1, duration: 0.42 }, at);
        timeline.to(marks[index], { scaleX: 1, opacity: 1, duration: 0.3 }, at);
      });
    });

    return () => media.revert();
  }, []);

  return (
    <section ref={root} className="story-hero" aria-labelledby="hero-title">
      <div ref={pin} className="story-pin">
        <div className="story-grid shell">
          <div className="hero-main-copy">
            <h1 id="hero-title">Produkčné a nahrávacie štúdio pre <em>celú audiotvorbu.</em></h1>
            <p>
              Hudba, reklamné spoty, voiceover, audioknihy, audiohry, filmová a
              scénická tvorba aj záznam koncertov — od prvého nápadu po finálny master.
            </p>
            <div className="story-actions">
              <Link href="/kontakt" className="button-red">Konzultovať projekt <Arrow /></Link>
              <Link href="/referencie" className="story-link">Pozrieť tvorbu <Arrow /></Link>
            </div>
          </div>

          <HeroMicScene progress={sceneProgress} />

          <div className="hero-callouts">
            {capabilities.map((capability, index) => (
              <article key={capability.title} className={`hero-callout ${capability.className}`}>
                <span>0{index + 1}</span>
                <h2>{capability.title}</h2>
                <p>{capability.copy}</p>
              </article>
            ))}
          </div>

          <div className="story-meter" aria-hidden="true">
            {capabilities.map((capability) => <span key={capability.title} className="story-mark" />)}
          </div>
          <div className="scroll-cue" aria-hidden="true"><span>scroll</span><i /></div>
        </div>
      </div>
    </section>
  );
}
