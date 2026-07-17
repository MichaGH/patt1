import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Arrow } from "@/components/ui/Arrow";

const pages: Record<string, { title: string; description: string }> = {
  sluzby: {
    title: "Služby",
    description: "Kompozícia, produkcia, nahrávanie, postprodukcia a mastering.",
  },
  portfolio: {
    title: "Portfólio",
    description: "Hudba, nahrávky a zvukové projekty z Patt Production.",
  },
  referencie: {
    title: "Ukážky a referencie",
    description: "Reklamné spoty, hudba, hovorené slovo a ďalšie realizácie Patt Production.",
  },
  produkcia: {
    title: "Produkcia",
    description: "Ľudia, skúsenosti a tvorivé spolupráce za Patt Production.",
  },
  studio: {
    title: "Štúdio",
    description: "Priestor, posluch a zázemie pre profesionálny zvuk.",
  },
  "o-nas": {
    title: "O nás",
    description: "Dano Pastucha a príbeh košického štúdia Patt Production.",
  },
  kontakt: {
    title: "Kontakt",
    description: "Povedzte nám o svojom hudobnom alebo zvukovom projekte.",
  },
};

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug];
  return page ? { title: page.title, description: page.description } : {};
}

export default async function PlaceholderPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = pages[slug];

  if (!page) notFound();

  return (
    <>
      <Navbar />
      <main className="flex min-h-[calc(100svh-74px)] flex-col bg-[var(--paper)] px-5 pb-16 pt-20 text-[var(--ink)] sm:px-8 lg:px-12 lg:pt-28">
        <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-between">
          <p className="section-label">Patt Production / {page.title}</p>
          <div className="py-20">
            <h1 className="max-w-[1250px] text-[clamp(4.2rem,12vw,12rem)] font-black leading-[0.78] tracking-[-0.09em]">
              {page.title}<span className="text-[var(--signal-dark)]">.</span>
            </h1>
            <p className="mt-10 max-w-[580px] text-lg leading-8 text-[var(--muted)]">
              {page.description} Táto podstránka je pripravená ako samostatný cieľ
              navigácie; jej plný obsah vznikne v ďalšej fáze návrhu.
            </p>
          </div>
          <Link href="/" className="text-link w-fit">
            Späť na homepage <Arrow className="h-5 w-5 rotate-[-90deg]" />
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
