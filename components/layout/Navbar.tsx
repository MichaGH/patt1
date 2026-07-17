import Link from "next/link";

const navItems = [
  { href: "/sluzby", label: "Služby" },
  { href: "/portfolio", label: "Portfólio" },
  { href: "/studio", label: "Štúdio" },
  { href: "/o-nas", label: "O nás" },
];

export function Navbar() {
  return (
    <header className="site-nav">
      <div className="mx-auto flex h-[74px] w-full max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--signal)]"
          aria-label="Patt Production — domov"
        >
          <span className="logo-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="text-[14px] font-black leading-[0.86] tracking-[-0.04em] text-white">
            PATT
            <br />
            PRODUCTION
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Hlavná navigácia">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/kontakt" className="nav-contact hidden sm:flex">
          <span>Kontakt</span>
          <span aria-hidden="true">↗</span>
        </Link>

        <details className="mobile-menu sm:hidden">
          <summary>Menu</summary>
          <nav aria-label="Mobilná navigácia">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
            <Link href="/kontakt">Kontakt</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
