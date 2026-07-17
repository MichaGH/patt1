import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";

const people = [
  {
    initials: "DP",
    name: "Dano Pastucha",
    alias: "Danny Patt / skladateľ, aranžér a producent",
    copy: "Od roku 1997 spolupracuje so slovenskými umelcami a vydavateľstvami. Jeho skúsenosť siaha od populárnej hudby a produkcie interpretov po filmovú, scénickú a rozhlasovú tvorbu.",
    credits: "Lobby · Maduar · Tweens · Senzus · Universal · Slovenský rozhlas",
  },
  {
    initials: "AB",
    name: "Alexander „Šura“ Berta",
    alias: "hudobník, dramaturg, skladateľ a aranžér",
    copy: "Štúdiový gitarista a hudobný dramaturg so skúsenosťami z profesionálnych zoskupení, albumovej tvorby aj veľkých koncertných pódií.",
    credits: "Luciano Pavarotti · Štátna filharmónia Košice · Marián Čekovský · Kristína · Nicole J McCloud",
  },
];

export function ProductionSection() {
  return (
    <section className="production-section" aria-labelledby="production-title">
      <div className="shell">
        <div className="production-heading">
          <div>
            <span>Produkcia a ľudia</span>
            <h2 id="production-title">Za výsledkom nie je preset.<br /><em>Je za ním hudobný úsudok.</em></h2>
          </div>
          <p>
            Dlhoročná prax v štúdiu, na pódiu aj pri pôvodnej tvorbe znamená,
            že projekt vnímame ako celok — od dramaturgie po posledný detail mixu.
          </p>
        </div>

        <div className="people-list">
          {people.map((person, index) => (
            <article key={person.name} className={index === 1 ? "person-offset" : ""}>
              <div className="person-mark" aria-hidden="true"><span>{person.initials}</span><i /><i /><i /></div>
              <div className="person-body">
                <span className="person-index">0{index + 1}</span>
                <h3>{person.name}</h3>
                <p className="person-role">{person.alias}</p>
                <p className="person-copy">{person.copy}</p>
                <p className="person-credits">{person.credits}</p>
              </div>
            </article>
          ))}
        </div>

        <Link href="/produkcia" className="link-dark production-link">Viac o produkcii a spoluprácach <Arrow /></Link>
      </div>
    </section>
  );
}
