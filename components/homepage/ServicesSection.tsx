import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";

const services = [
  {
    number: "01",
    title: "Reklama a zvuk značky",
    copy: "Rádiové a televízne spoty, zvučky, jingle, podmazy, voiceover a profesionálna hlasová banka.",
    meta: "agentúry / firmy / médiá",
  },
  {
    number: "02",
    title: "Audioknihy a audiohry",
    copy: "Herci, rozprávači, komentáre, prezentácie a hudobno-dramatické diela vrátane réžie a postprodukcie.",
    meta: "vydavateľstvá / školy / rozhlas",
  },
  {
    number: "03",
    title: "Pôvodná a scénická hudba",
    copy: "Kompozícia a aranžmány pre film, divadlo, tanec, reklamu aj samostatné hudobné projekty.",
    meta: "film / javisko / kampane",
  },
  {
    number: "04",
    title: "Hudobná produkcia a záznam",
    copy: "Interpreti, kapely, zbory a orchestre — v štúdiu aj mobilne. Mix, mastering a hudobné podklady.",
    meta: "hudobníci / orchestre / zbory",
  },
];

const miniWave = [28,46,20,62,34,78,24,58,30,70,40,52,22,68,36,80,28,60];

export function ServicesSection() {
  return (
    <section className="services-section" aria-labelledby="services-title">
      <div className="shell services-head">
        <h2 id="services-title">Od prvého nápadu<br />po <em>finálny master.</em></h2>
        <p>
          Jeden tím pre tvorbu, produkciu, nahrávanie aj postprodukciu. Rozsah
          spolupráce prispôsobíme projektu — od jedného hlasu po celý orchester.
        </p>
      </div>

      <div className="shell service-tracks">
        {services.map((service) => (
          <Link href="/sluzby" key={service.number} className="service-track">
            <span className="track-number">{service.number}</span>
            <div><h3>{service.title}</h3><p>{service.copy}</p></div>
            <span className="track-meta">{service.meta}</span>
            <span className="mini-wave" aria-hidden="true">
              {miniWave.map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}
            </span>
            <Arrow className="track-arrow" />
          </Link>
        ))}
      </div>
    </section>
  );
}
