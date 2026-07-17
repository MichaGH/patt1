import Image from "next/image";
import Link from "next/link";

const navItems = [
  ["/sluzby", "Služby"],
  ["/referencie", "Tvorba"],
  ["/produkcia", "Produkcia"],
  ["/studio", "Štúdio"],
];

export function Navbar() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="logo-link" aria-label="Patt Production — domov">
          <Image
            src="/patt-production-logo.png"
            alt="Patt Production"
            width={186}
            height={72}
            priority
          />
        </Link>

        <nav className="desktop-nav" aria-label="Hlavná navigácia">
          {navItems.map(([href, label]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </nav>

        <Link href="/kontakt" className="header-cta">
          Kontakt <span aria-hidden="true">↗</span>
        </Link>

        <details className="mobile-menu">
          <summary><span>Menu</span><i aria-hidden="true" /></summary>
          <nav aria-label="Mobilná navigácia">
            {navItems.map(([href, label]) => (
              <Link key={href} href={href}>{label}</Link>
            ))}
            <Link href="/kontakt">Kontakt</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
