"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Arrow } from "@/components/ui/Arrow";

const records = [
  ["prod-2.jpg", "Lobby", "Livin’ Large"],
  ["prod-17.jpg", "Tweens", "Máme čas..."],
  ["prod-15.jpg", "Senzus feat. Danny Patt", "MegaDanceMix"],
  ["prod-9.jpg", "Juraj Vančík", "Láska je vážne chorá"],
  ["prod-1.jpg", "Danny Patt & Peter Seller", "Revolution"],
  ["prod-13.jpg", "Extasy", "Happy Life"],
  ["prod-10.jpg", "Jazmín", "Lietax"],
  ["prod-11.jpg", "Eugen Šváb", "Chcem mať viac"],
];

export function ProjectSection() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(min-width: 769px) and (prefers-reduced-motion: no-preference)", () => {
      if (!root.current || !track.current) return;
      const getDistance = () => Math.max(0, track.current!.scrollWidth - window.innerWidth);

      gsap.to(track.current, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${getDistance() + window.innerWidth * 0.18}`,
          pin: true,
          scrub: 0.85,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    });

    return () => media.revert();
  }, []);

  return (
    <section ref={root} className="archive-section" aria-labelledby="archive-title">
      <div ref={track} className="archive-track">
        <div className="archive-intro">
          <span>Vybrané projekty / produkcia</span>
          <h2 id="archive-title">Vybrané nahrávky z našej produkcie.</h2>
          <p>
            Albumy a single interpretov, na ktorých Patt Production pracovalo
            ako producent, aranžér alebo nahrávacie štúdio.
          </p>
          <Link href="/referencie" className="archive-link">Celá tvorba <Arrow /></Link>
        </div>

        {records.map(([image, artist, title], index) => (
          <article className="record-card" key={image}>
            <div className="record-image">
              <Image src={`/archive/${image}`} alt={`${artist} — ${title}`} fill sizes="(max-width: 768px) 78vw, 520px" />
            </div>
            <div className="record-meta">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><strong>{artist}</strong><p>{title}</p></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
