import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";

const people = [
  {
    initials: "DP",
    name: "Dano Pastucha",
    role: "Danny Patt / skladateľ, aranžér a producent",
    copy: "Od roku 1997 spolupracuje so slovenskými umelcami a vydavateľstvami. Jeho tvorba siaha od populárnej hudby po filmové, scénické a rozhlasové projekty.",
    credits: "Lobby · Maduar · Tweens · Senzus · Universal · Slovenský rozhlas",
  },
  {
    initials: "AB",
    name: "Alexander „Šura“ Berta",
    role: "hudobník, dramaturg, skladateľ a aranžér",
    copy: "Štúdiový gitarista a hudobný dramaturg so skúsenosťou z albumovej tvorby, profesionálnych zoskupení aj veľkých koncertných pódií.",
    credits: "Luciano Pavarotti · Štátna filharmónia Košice · Marián Čekovský · Kristína · Nicole J McCloud",
  },
];

export function AboutSection() {
  return (
    <section className="production-section" aria-labelledby="production-title">
      <div className="production-intro shell">
        <h2 id="production-title">Za výsledkom nie je preset. <em>Je za ním hudobný úsudok.</em></h2>
        <p>Dlhoročná prax v štúdiu, na pódiu aj pri pôvodnej tvorbe mení techniku na rozhodnutia, ktoré majú zmysel pre celý projekt.</p>
      </div>

      <div className="people-grid shell">
        {people.map((person, index) => (
          <article key={person.name} className={index === 1 ? "person-second" : ""}>
            <div className="person-portrait" aria-hidden="true">
              <span>{person.initials}</span>
              <div>{Array.from({ length: 9 }).map((_, i) => <i key={i} />)}</div>
            </div>
            <div className="person-info">
              <span>0{index + 1}</span>
              <h3>{person.name}</h3>
              <strong>{person.role}</strong>
              <p>{person.copy}</p>
              <small>{person.credits}</small>
            </div>
          </article>
        ))}
      </div>

      <div className="shell"><Link href="/produkcia" className="production-link">Viac o produkcii <Arrow /></Link></div>
    </section>
  );
}
