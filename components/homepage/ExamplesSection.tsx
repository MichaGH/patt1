import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";

export function ExamplesSection() {
  return (
    <section className="work-section" aria-labelledby="work-title">
      <div className="shell work-head">
        <div>
          <span>Vybraná tvorba</span>
          <h2 id="work-title">Projekty, ktoré už <em>žijú vlastným životom.</em></h2>
        </div>
        <Link href="/referencie" className="link-dark">Všetky ukážky <Arrow /></Link>
      </div>

      <div className="shell work-composition">
        <Link href="/referencie" className="work-main">
          <div className="work-orbit" aria-hidden="true"><i /><i /><i /></div>
          <span>Scénická hudba / európske turné</span>
          <div><h3>Mystery of<br />the Dance</h3><strong>150 000+ divákov</strong></div>
          <Arrow />
        </Link>
        <div className="work-side">
          <Link href="/referencie">
            <span>Filmová hudba</span><h3>Ľudia ako my</h3><p>Réžia Peter Rašev</p><Arrow />
          </Link>
          <Link href="/referencie">
            <span>Rozhlasová tvorba</span><h3>Dráčik Háčik</h3><p>Hudba k rozprávkam Petra Gibeya</p><Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
