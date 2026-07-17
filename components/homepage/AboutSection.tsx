import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";

export function AboutSection() {
  return (
    <section className="overflow-hidden bg-[var(--paper)] text-[var(--ink)]" aria-labelledby="about-title">
      <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 md:py-28 lg:px-12 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-[0.62fr_1.38fr] lg:gap-20">
          <div>
            <p className="section-label">Za mixom</p>
            <p className="mt-7 max-w-[250px] text-sm leading-6 text-[var(--muted)]">
              Skladateľ, aranžér, hudobník a producent. V štúdiu aj mimo neho.
            </p>
          </div>
          <div>
            <h2 id="about-title" className="about-name">
              Dano
              <br />Pastucha<span className="text-[var(--signal-dark)]">.</span>
            </h2>
            <div className="mt-12 grid gap-10 border-t border-[var(--line)] pt-7 md:grid-cols-[1fr_1.3fr]">
              <p className="text-[clamp(1.5rem,3vw,3.2rem)] font-black leading-none tracking-[-0.06em]">
                Tvorí od 1997
              </p>
              <div>
                <p className="max-w-[560px] text-base leading-7 text-[var(--muted)]">
                  Známy aj ako Danny Patt. Od roku 1997 spolupracuje so slovenskými
                  interpretmi, hudobníkmi, divadlami a vydavateľstvami — od prvej
                  skice skladby po rozhodnutia, ktoré počuť až vo finále.
                </p>
                <Link href="/o-nas" className="text-link mt-8 inline-flex">
                  Viac o štúdiu a tvorbe <Arrow className="h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
