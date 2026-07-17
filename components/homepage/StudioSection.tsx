import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";

const channels = [
  { label: "VOX", level: "72%", db: "−03" },
  { label: "INST", level: "54%", db: "−11" },
  { label: "ROOM", level: "38%", db: "−18" },
  { label: "FX", level: "63%", db: "−08" },
  { label: "BUS", level: "81%", db: "−02" },
  { label: "OUT", level: "69%", db: "−05" },
];

export function StudioSection() {
  return (
    <section className="studio-section" aria-labelledby="studio-title">
      <div className="mx-auto grid max-w-[1600px] gap-16 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24 lg:px-12 lg:py-36">
        <div className="console-visual" aria-hidden="true">
          <div className="flex items-center justify-between border-b border-white/16 pb-4">
            <span className="text-xs font-bold tracking-[0.12em] text-white/45">CONTROL / A</span>
            <span className="flex items-center gap-2 text-xs font-bold text-[var(--signal)]">
              <i className="h-2 w-2 bg-[var(--signal)]" /> SIGNAL
            </span>
          </div>
          <div className="console-channels">
            {channels.map((channel) => (
              <div key={channel.label} className="console-channel">
                <span>{channel.db}</span>
                <div className="fader-track">
                  <i style={{ bottom: channel.level }} />
                  <b style={{ height: channel.level }} />
                </div>
                <strong>{channel.label}</strong>
              </div>
            ))}
          </div>
          <div className="meter-display">
            <span>L</span>
            <div><i className="w-[82%]" /></div>
            <span>R</span>
            <div><i className="w-[74%]" /></div>
          </div>
        </div>

        <div className="lg:self-center">
          <p className="section-label section-label-light">Štúdio / Košice</p>
          <h2 id="studio-title" className="mt-9 max-w-[700px] text-[clamp(3.2rem,6vw,7rem)] font-black leading-[0.88] tracking-[-0.075em]">
            Detail nie je detail.
          </h2>
          <p className="mt-8 max-w-[580px] text-lg leading-8 text-white/65">
            Kontrolované štúdiové prostredie dáva každému rozhodnutiu pevný bod.
            Čistý záznam, presný posluch a spracovanie, ktoré funguje aj mimo réžie —
            na pódiu, v rádiu, v slúchadlách aj v kine.
          </p>
          <Link href="/studio" className="text-link text-link-light mt-9 inline-flex">
            Spoznajte štúdio <Arrow className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
