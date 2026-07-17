import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";

const waveform =
  "0,80 22,80 29,72 36,90 43,48 50,109 57,24 64,124 71,8 78,145 85,34 92,112 99,61 106,94 113,73 120,83 142,80 158,80 165,66 172,96 179,43 186,116 193,21 200,139 207,2 214,150 221,29 228,122 235,55 242,101 249,70 256,86 263,76 270,81 300,80 320,80 327,73 334,88 341,55 348,105 355,30 362,130 369,13 376,143 383,25 390,126 397,49 404,106 411,66 418,93 425,75 432,85 455,80 480,80 487,69 494,92 501,40 508,122 515,18 522,141 529,4 536,149 543,24 550,129 557,50 564,110 571,65 578,96 585,73 592,87 600,80";

export function HeroSection() {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero-staff" aria-hidden="true" />
      <div className="mx-auto flex min-h-[calc(100svh-74px)] w-full max-w-[1600px] flex-col px-5 pb-5 pt-8 sm:px-8 sm:pb-8 lg:px-12 lg:pt-12">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
          <p className="hero-kicker">
            Profesionálne nahrávacie
            <br />a produkčné štúdio — Košice
          </p>
          <div className="justify-self-start border-l border-white/25 pl-5 lg:justify-self-end">
            <p className="max-w-[270px] text-[15px] leading-6 text-white/68">
              Kompozícia, aranžmán, produkcia, záznam, mix a mastering pod jednou
              strechou.
            </p>
          </div>
        </div>

        <div className="my-auto py-10 lg:py-14">
          <h1 id="hero-title" className="hero-title">
            <span>Od nápadu.</span>
            <span className="hero-title-indent">Po nahrávku.</span>
          </h1>
        </div>

        <div className="hero-console">
          <div className="relative min-h-[128px] overflow-hidden border-b border-white/20 md:min-h-[154px]">
            <div className="absolute left-0 top-3 z-10 flex items-center gap-2 text-[11px] font-bold tracking-[0.13em] text-[var(--signal)]">
              <span className="h-2 w-2 bg-[var(--signal)]" />
              MASTER OUT
            </div>
            <svg
              className="signal-wave absolute bottom-0 left-0 h-[115px] w-[200%] md:h-[140px]"
              viewBox="0 0 1200 160"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polyline points={waveform} transform="translate(0 0)" />
              <polyline points={waveform} transform="translate(600 0)" />
            </svg>
          </div>

          <div className="grid gap-5 pt-5 sm:grid-cols-[1fr_auto] sm:items-end">
            <p className="text-xs leading-5 text-white/45">
              SK / KE &nbsp;·&nbsp; 48°43′N 21°15′E
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/portfolio" className="button button-light">
                Vypočuť ukážky <Arrow className="h-5 w-5" />
              </Link>
              <Link href="/kontakt" className="button button-signal">
                Konzultovať projekt <Arrow className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
