import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";

export function StudioSection() {
  return (
    <section className="studio-section" aria-labelledby="studio-title">
      <div className="studio-intro shell">
        <h2 id="studio-title">Profesionálne štúdio v Košiciach. <em>Aj mimo neho.</em></h2>
        <p>
          Moderné aj vintage mikrofóny, digitálny záznam, samostatná réžia a
          technické zázemie pre hudbu, hercov, voiceover aj hovorené slovo.
        </p>
      </div>

      <div className="studio-lineup">
        <Image src="/studio-mikrofony.png" alt="Výber mikrofónov Patt Production" width={960} height={135} sizes="100vw" />
      </div>

      <div className="studio-grid shell">
        <div className="vintage-collection">
          <Image src="/studio-vintage.png" alt="Vintage mikrofóny Patt Production" width={460} height={157} />
          <div><strong>Moderný aj vintage charakter</strong><span>Výber podľa hlasu, nástroja a výsledku — nie podľa trendu.</span></div>
        </div>
        <div className="mobile-studio">
          <div className="mobile-bars" aria-hidden="true">{Array.from({ length: 18 }).map((_, i) => <i key={i} />)}</div>
          <strong>Mobilné nahrávanie</strong>
          <h3>Koncert. Zbor. Orchester. Priamo v priestore.</h3>
          <p>Štúdiová kvalita záznamu v koncertnej sále, kostole, divadle alebo inom akustickom priestore.</p>
          <Link href="/studio" className="studio-link">Spoznať štúdio <Arrow /></Link>
        </div>
      </div>
    </section>
  );
}
