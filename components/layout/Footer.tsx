import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div>
          <Image src="/patt-production-logo.png" alt="Patt Production" width={186} height={72} />
          <p>
            Profesionálne nahrávacie a produkčné štúdio pre hudbu, reklamu,
            film, javisko a hovorené slovo.
          </p>
        </div>
        <nav aria-label="Navigácia v pätičke">
          <Link href="/sluzby">Služby</Link>
          <Link href="/referencie">Tvorba a referencie</Link>
          <Link href="/produkcia">Produkcia</Link>
          <Link href="/studio">Štúdio</Link>
          <Link href="/kontakt">Kontakt</Link>
        </nav>
        <address>
          <strong>Patt Production</strong>
          <span>Orlia 11, Košice</span>
          <a href="mailto:studio@studio-patt.sk">studio@studio-patt.sk</a>
          <a href="tel:+421905747757">+421 905 747 757</a>
        </address>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Patt Production</span>
        <span>Košice / Slovakia</span>
      </div>
    </footer>
  );
}
