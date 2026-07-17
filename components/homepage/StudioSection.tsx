import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";

export function StudioSection() {
  return (
    <section className="studio-section" aria-labelledby="studio-title">
      <div className="shell studio-heading">
        <h2 id="studio-title">Profesionálne štúdio v Košiciach. <span>Aj mimo neho.</span></h2>
        <p>
          Moderné aj vintage mikrofóny, digitálny záznam, samostatná réžia a
          technické zázemie pre hudbu, hercov, voiceover aj hovorené slovo.
        </p>
      </div>

      <div className="microphone-lineup">
        <Image src="/studio-mikrofony.png" alt="Výber mikrofónov v Patt Production" width={960} height={135} sizes="100vw" />
        <div className="lineup-line" aria-hidden="true" />
      </div>

      <div className="shell studio-bottom">
        <div className="vintage-block">
          <Image src="/studio-vintage.png" alt="Vintage mikrofóny Patt Production" width={460} height={157} />
          <span>Vintage collection / autentický charakter</span>
        </div>
        <div className="mobile-recording-block">
          <div className="sound-rings" aria-hidden="true"><i /><i /><i /><i /></div>
          <div>
            <strong>Mobilné nahrávanie</strong>
            <h3>Koncert. Zbor. Orchester. Priamo v priestore, kde znejú najlepšie.</h3>
            <p>
              Mobilná zostava prináša kvalitu štúdiového záznamu do koncertnej
              sály, kostola, divadla alebo iného akustického priestoru.
            </p>
            <Link href="/studio" className="link-light">Spoznať štúdio <Arrow /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
