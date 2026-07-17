import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";

export function ContactSection() {
  return (
    <section className="contact-section text-[var(--ink)]" aria-labelledby="contact-title">
      <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 md:py-24 lg:px-12 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.45fr_0.55fr] lg:gap-20">
          <div>
            <p className="section-label section-label-dark">Nový projekt / Kontakt</p>
            <h2 id="contact-title" className="mt-10 max-w-[1150px] text-[clamp(3.4rem,8vw,9rem)] font-black leading-[0.83] tracking-[-0.085em]">
              Máte demo,
              <br />nápad alebo scénu?
            </h2>
          </div>
          <div className="flex flex-col justify-end">
            <p className="max-w-[360px] text-base leading-7">
              Povedzte nám, čo má vzniknúť a v akej fáze sa projekt nachádza.
              Spoločne nájdeme ďalší krok.
            </p>
            <Link href="/kontakt" className="contact-link mt-8">
              Konzultovať projekt <Arrow className="h-7 w-7" />
            </Link>
            <a className="mt-7 w-fit text-sm font-bold underline decoration-black/40 underline-offset-4 hover:decoration-black" href="mailto:studio@studio-patt.sk">
              studio@studio-patt.sk
            </a>
            <p className="mt-3 text-sm text-black/55">Orlia 11, Košice</p>
          </div>
        </div>
      </div>
    </section>
  );
}
