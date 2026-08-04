"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Arrow } from "@/components/ui/Arrow";

const waveform = [
  10, 18, 26, 16, 34, 52, 31, 62, 88, 48, 72, 42, 22, 36, 67, 94,
  58, 39, 76, 54, 28, 18, 44, 69, 83, 51, 30, 63, 91, 74, 46, 26,
  38, 57, 79, 49, 24, 14, 31, 53, 41, 22,
];

export function StudioSection() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(min-width: 769px) and (prefers-reduced-motion: no-preference)", () => {
      if (!root.current) return;
      const select = gsap.utils.selector(root.current);
      const openingTitle = select(".studio-opening h2");
      const openingSignal = select(".studio-opening-signal");
      const equipmentAct = select(".studio-equipment-act");
      const equipmentCopy = select(".equipment-copy");
      const microphoneField = select(".microphone-field");
      const microphoneChoice = select(".microphone-choice");
      const processAct = select(".studio-process-act");
      const processCopy = select(".process-copy");
      const processDetails = select(".process-details");
      const waveformBars = select(".signal-wave span");
      const mobileAct = select(".studio-mobile-act");
      const mobileCopy = select(".mobile-act-copy");

      gsap.set(equipmentAct, { clipPath: "inset(100% 0 0 0)" });
      gsap.set([equipmentCopy, microphoneField], { autoAlpha: 0, y: 48 });
      gsap.set(microphoneChoice, { autoAlpha: 0, x: 70, rotate: 2 });
      gsap.set(processAct, { clipPath: "inset(0 0 0 100%)" });
      gsap.set([processCopy, processDetails], { autoAlpha: 0, y: 44 });
      gsap.set(waveformBars, { scaleY: 0, transformOrigin: "center center" });
      gsap.set(mobileAct, { clipPath: "inset(0 0 100% 0)" });
      gsap.set(mobileCopy, { autoAlpha: 0, y: 54 });

      const timeline = gsap.timeline({
        defaults: { ease: "power3.inOut" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=235%",
          pin: true,
          pinSpacing: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      timeline
        .to(openingTitle, { autoAlpha: 0, scale: 0.84, y: -54, duration: 0.62 }, 0.32)
        .to(openingSignal, { scaleX: 1.65, opacity: 0, duration: 0.6 }, 0.36)
        .to(equipmentAct, { clipPath: "inset(0% 0 0 0)", duration: 0.85 }, 0.82)
        .to(equipmentCopy, { autoAlpha: 1, y: 0, duration: 0.68 }, 1.2)
        .to(microphoneField, { autoAlpha: 1, y: 0, duration: 0.78 }, 1.42)
        .to(microphoneField, { xPercent: -9, scale: 1.08, duration: 0.85 }, 2.22)
        .to(equipmentCopy, { xPercent: -2, duration: 0.75 }, 2.22)
        .to(microphoneChoice, { autoAlpha: 1, x: 0, rotate: 0, duration: 0.78 }, 2.35)
        .to({}, { duration: 0.55 })
        .to(processAct, { clipPath: "inset(0 0 0 0%)", duration: 0.9 }, 3.4)
        .to(processCopy, { autoAlpha: 1, y: 0, duration: 0.72 }, 3.78)
        .to(waveformBars, { scaleY: 1, duration: 0.48, stagger: 0.018, ease: "back.out(1.7)" }, 3.9)
        .to(processDetails, { autoAlpha: 1, y: 0, duration: 0.68 }, 4.18)
        .to({}, { duration: 0.66 })
        .to(mobileAct, { clipPath: "inset(0 0 0% 0)", duration: 0.86 }, 5.15)
        .to(mobileCopy, { autoAlpha: 1, y: 0, duration: 0.7 }, 5.47)
        .to({}, { duration: 0.35 });
    });

    return () => media.revert();
  }, []);

  return (
    <section id="studio-story" ref={root} className="studio-story" aria-labelledby="studio-story-title">
      <div className="studio-story-pin">
        <div className="studio-opening shell">
          <div className="studio-opening-signal" aria-hidden="true"><i /><i /><i /><i /><i /></div>
          <h2 id="studio-story-title">Naša hudba pridá vašej produkcii <em>nový rozmer.</em></h2>
        </div>

        <div className="studio-equipment-act">
          <div className="equipment-stage shell">
            <div className="equipment-copy">
              <h3>Každý hlas a nástroj<br />si pýta <em>správny mikrofón.</em></h3>
              <p>Pre hlas, nástroj aj akustický priestor vyberieme mikrofón, ktorý zachytí presne to, čo projekt potrebuje.</p>
              <Link href="/studio" className="studio-story-link equipment-link">Viac o našej výbave <Arrow /></Link>
            </div>

            <div className="microphone-field" aria-hidden="true">
              <Image src="/studio-mikrofony.png" alt="" width={960} height={135} sizes="(max-width: 768px) 140vw, 82vw" />
            </div>

            <div className="microphone-choice">
              <div className="microphone-choice-visual">
                <Image src="/studio-vintage.png" alt="Výber vintage mikrofónov v Patt Production" width={460} height={157} sizes="(max-width: 768px) 82vw, 32vw" />
              </div>
              <div className="microphone-choice-copy">
                <strong>Moderné aj vintage mikrofóny</strong>
                <p>Čistota, detail alebo prirodzený charakter — podľa hlasu, nástroja a výsledku, ktorý potrebujete.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="studio-process-act">
          <div className="process-stage shell">
            <div className="process-copy">
              <h3>Záznam je len prvý krok.<br /><em>V réžii dostane finálnu podobu.</em></h3>
              <p>Strih, čistenie, mix a mastering pre hudbu, hovorené slovo aj zvukovú produkciu.</p>
            </div>

            <div className="signal-composition" aria-hidden="true">
              <div className="signal-wave">
                {waveform.map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}
              </div>
            </div>

            <div className="process-details">
              <p><strong>Profesionálne efektové procesory</strong> používame cielene — na dynamiku, priestor a charakter, nie ako náhradu kvalitného záznamu.</p>
              <div className="process-sequence" aria-label="Proces zvukovej postprodukcie">
                <span>Strih</span><span>Čistenie</span><span>Mix</span><span>Mastering</span>
              </div>
            </div>
          </div>
        </div>

        <div className="studio-mobile-act">
          <div className="mobile-architecture" aria-hidden="true"><i /><i /><i /></div>
          <div className="mobile-act-copy shell">
            <span>Mobilné nahrávanie</span>
            <h3>Sála, kostol alebo divadlo?<br /><em>Nahráme váš projekt priamo tam.</em></h3>
            <p>Mobilná zostava pre koncerty, orchestre, zbory a projekty, pri ktorých je akustika priestoru súčasťou výsledku.</p>
            <Link href="/studio" className="studio-story-link">Možnosti nahrávania <Arrow /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
