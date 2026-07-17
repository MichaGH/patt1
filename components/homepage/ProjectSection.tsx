import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";

export function ProjectSection() {
  return (
    <section className="project-section text-[var(--ink)]" aria-labelledby="project-title">
      <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 md:py-28 lg:px-12 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div className="flex flex-col justify-between">
            <div>
              <p className="section-label section-label-dark">Vybraný projekt / scénická hudba</p>
              <p className="mt-10 text-sm leading-6 text-black/55">
                Pôvodná kompozícia
                <br />a hudobná produkcia
              </p>
            </div>
            <Link href="/portfolio" className="text-link mt-16 w-fit border-black/35">
              Otvoriť portfólio <Arrow className="h-5 w-5" />
            </Link>
          </div>

          <div>
            <p className="mb-3 text-sm font-bold">MYSTERY OF THE DANCE</p>
            <h2 id="project-title" className="project-title">
              Hudba, ktorá drží javisko v pohybe.
            </h2>
            <div className="mt-12 grid gap-10 border-t border-black/30 pt-7 sm:grid-cols-2">
              <p className="max-w-md text-base leading-7">
                Pôvodná scénická hudba od Danna Pastuchu pre tanečné predstavenie,
                ktoré sa uvádzalo v rôznych krajinách Európy.
              </p>
              <div>
                <p className="text-[clamp(3.8rem,7vw,7.5rem)] font-black leading-[0.78] tracking-[-0.08em]">
                  150K+
                </p>
                <p className="mt-4 max-w-[250px] text-sm leading-5 text-black/55">
                  divákov podľa archívnych údajov pôvodnej stránky Patt Production
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
