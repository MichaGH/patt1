import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#11110f] text-white">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 px-5 py-10 sm:px-8 md:grid-cols-[1fr_auto] md:items-end lg:px-12">
        <div>
          <Link
            href="/"
            className="inline-block text-[clamp(2rem,4vw,4rem)] font-black leading-[0.8] tracking-[-0.075em]"
          >
            PATT//PRODUCTION
          </Link>
          <p className="mt-5 max-w-lg text-sm leading-6 text-white/60">
            Nahrávacie a produkčné štúdio v Košiciach. Hudba a zvuk od prvého
            nápadu po finálny master.
          </p>
        </div>
        <div className="md:text-right">
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm md:justify-end">
            <Link href="/sluzby" className="footer-link">Služby</Link>
            <Link href="/portfolio" className="footer-link">Portfólio</Link>
            <Link href="/studio" className="footer-link">Štúdio</Link>
            <Link href="/o-nas" className="footer-link">O nás</Link>
            <Link href="/kontakt" className="footer-link">Kontakt</Link>
          </div>
          <p className="mt-6 text-xs text-white/40">© {new Date().getFullYear()} Patt Production</p>
        </div>
      </div>
    </footer>
  );
}
