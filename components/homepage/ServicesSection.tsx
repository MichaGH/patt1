import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";

const services = [
  {
    number: "01",
    title: "Tvoriť",
    detail: "Kompozícia / aranžmán / scénická hudba / hudobné podklady",
  },
  {
    number: "02",
    title: "Nahrať",
    detail: "Spev / nástroje / kapely / hovorené slovo / mobilný záznam",
  },
  {
    number: "03",
    title: "Dotiahnuť",
    detail: "Edit / mix / zvuková postprodukcia / mastering",
  },
  {
    number: "04",
    title: "Dať značke zvuk",
    detail: "Reklamné spoty / jingle / zvučky / voiceover / audioknihy",
  },
];

export function ServicesSection() {
  return (
    <section className="bg-[var(--paper)] text-[var(--ink)]" aria-labelledby="services-title">
      <div className="mx-auto max-w-[1600px] px-5 pb-24 sm:px-8 md:pb-36 lg:px-12">
        <div className="flex items-end justify-between border-b border-[var(--line)] pb-5">
          <div>
            <p className="section-label">Čo robíme</p>
            <h2 id="services-title" className="sr-only">Služby Patt Production</h2>
          </div>
          <Link href="/sluzby" className="text-link hidden sm:flex">
            Všetky služby <Arrow className="h-5 w-5" />
          </Link>
        </div>

        <div>
          {services.map((service) => (
            <Link key={service.number} href="/sluzby" className="service-row">
              <span className="service-number">{service.number}</span>
              <span className="service-title">{service.title}</span>
              <span className="service-detail">{service.detail}</span>
              <Arrow className="service-arrow" />
            </Link>
          ))}
        </div>

        <Link href="/sluzby" className="text-link mt-7 inline-flex sm:hidden">
          Všetky služby <Arrow className="h-5 w-5" />
        </Link>
      </div>
    </section>
  );
}
