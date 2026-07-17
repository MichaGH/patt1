import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";

const services = [
  ["01", "Vytvoriť", "Pôvodná a scénická hudba, kompozícia, aranžmány, jingle, zvučky a hudobné podklady."],
  ["02", "Nahrať", "Interpreti, kapely, herci, voiceover, audioknihy, audiohry, zbory a orchestre — v štúdiu aj mobilne."],
  ["03", "Produkovať", "Hudobná dramaturgia, vedenie interpreta, výber hlasu, réžia hovoreného slova a kompletná realizácia spotu."],
  ["04", "Dokončiť", "Strih, editácia, zvukový dizajn, mix, mastering a výstupy pripravené pre rádio, TV, film aj digitálne platformy."],
];

export function ServicesSection() {
  return (
    <section className="services-section" aria-labelledby="services-title">
      <div className="services-intro shell">
        <h2 id="services-title">Jeden partner pre celý zvukový projekt.</h2>
        <p>
          Do spolupráce môžeme vstúpiť v ktorejkoľvek fáze — alebo ju viesť
          kompletne od zadania po hotový master.
        </p>
      </div>

      <div className="service-list shell">
        {services.map(([number, title, copy]) => (
          <Link href="/sluzby" className="service-item" key={number}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
            <Arrow />
          </Link>
        ))}
      </div>
    </section>
  );
}
