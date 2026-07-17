import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";

export function ContactSection() {
  return (
    <section className="contact-section" aria-labelledby="contact-title">
      <div className="contact-wave" aria-hidden="true">
        {Array.from({ length: 26 }).map((_, index) => <i key={index} />)}
      </div>
      <div className="shell contact-grid">
        <div>
          <p className="section-kicker section-kicker-contact">06 / Začnime vaším zadaním</p>
          <h2 id="contact-title">Dajme vášmu projektu<br /><em>správny zvuk.</em></h2>
        </div>
        <div className="contact-copy">
          <p>
            Napíšte nám typ projektu, približný rozsah a termín. Ozveme sa s
            otázkami, ktoré potrebujeme pre konkrétny návrh postupu.
          </p>
          <Link href="/kontakt" className="contact-action">
            Kontaktovať štúdio <Arrow />
          </Link>
          <div className="contact-details">
            <a href="mailto:studio@studio-patt.sk">studio@studio-patt.sk</a>
            <a href="tel:+421905747757">+421 905 747 757</a>
            <span>Orlia 11, Košice</span>
          </div>
        </div>
      </div>
    </section>
  );
}
