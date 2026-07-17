import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";

export function ContactSection() {
  return (
    <section className="contact-section" aria-labelledby="contact-title">
      <div className="contact-bars" aria-hidden="true">{Array.from({ length: 32 }).map((_, i) => <i key={i} />)}</div>
      <div className="contact-layout shell">
        <div>
          <span>Máte projekt?</span>
          <h2 id="contact-title">Dajme mu<br /><em>správny zvuk.</em></h2>
        </div>
        <div className="contact-side">
          <p>Napíšte nám typ projektu, približný rozsah a termín. Ozveme sa s konkrétnym návrhom ďalšieho postupu.</p>
          <Link href="/kontakt">Kontaktovať štúdio <Arrow /></Link>
          <a href="mailto:studio@studio-patt.sk">studio@studio-patt.sk</a>
          <a href="tel:+421905747757">+421 905 747 757</a>
          <span>Orlia 11, Košice</span>
        </div>
      </div>
    </section>
  );
}
