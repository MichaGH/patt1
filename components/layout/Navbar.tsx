"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navItems = [
  ["/sluzby", "Služby"],
  ["/referencie", "Tvorba"],
  ["/produkcia", "Produkcia"],
  ["/studio", "Štúdio"],
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="nav-shell">
        <Link href="/" className="brand-logo" aria-label="Patt Production — domov">
          <Image
            src="/patt-production-logo-dark.png"
            alt="Patt Production"
            width={186}
            height={72}
            className="brand-logo-dark"
            priority
          />
          <Image
            src="/patt-production-logo.png"
            alt=""
            width={186}
            height={72}
            className="brand-logo-light"
            aria-hidden="true"
            priority
          />
        </Link>
        <nav className="desktop-nav" aria-label="Hlavná navigácia">
          {navItems.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <Link href="/kontakt" className="nav-cta">Kontakt <span>↗</span></Link>
        <details className="mobile-menu">
          <summary>Menu <i /></summary>
          <nav aria-label="Mobilná navigácia">
            {navItems.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
            <Link href="/kontakt">Kontakt</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
