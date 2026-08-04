import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Arrow } from "@/components/ui/Arrow";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="not-found-page">
        <div className="not-found-shell">
          <p className="not-found-label">Patt Production / návrh</p>
          <div className="not-found-copy">
            <span aria-hidden="true">404</span>
            <h1>Táto stránka ešte nebola dokončená.</h1>
            <p>
              Toto je zatiaľ iba návrh hlavnej stránky. Obsah tejto podstránky
              bude dopracovaný v ďalšej fáze projektu.
            </p>
          </div>
          <Link href="/" className="not-found-link">
            Späť na hlavnú stránku <Arrow />
          </Link>
        </div>
      </main>
    </>
  );
}
