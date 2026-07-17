import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";
import { HeroScene } from "@/components/homepage/HeroScene";

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="shell hero-layout">
        <div className="hero-copy">
          <h1 id="hero-title">Zvuk pre hudbu, obraz, značky aj <em>príbehy.</em></h1>
          <p className="hero-lead">
            Reklamné spoty, pôvodná a scénická hudba, audioknihy, voiceover,
            audiohry aj profesionálne nahrávanie — od prvého nápadu po finálny master.
          </p>
          <div className="hero-actions">
            <Link href="/kontakt" className="button-red">Konzultovať projekt <Arrow /></Link>
            <Link href="/referencie" className="link-light">Vypočuť tvorbu <span>→</span></Link>
          </div>
          <div className="hero-meta">
            <span>Košice · od roku 2000</span>
            <span>Kompozícia · produkcia · nahrávanie · postprodukcia</span>
          </div>
        </div>
        <HeroScene />
      </div>

      <div className="hero-formats" aria-label="Oblasti audiotvorby">
        <span>Hudba</span>
        <span>Reklama</span>
        <span>Film a javisko</span>
        <span>Hovorené slovo</span>
        <span>Koncertný záznam</span>
      </div>
    </section>
  );
}
