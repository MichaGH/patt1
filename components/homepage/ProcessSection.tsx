const stages = [
  ["01", "Nápad"],
  ["02", "Kompozícia"],
  ["03", "Produkcia"],
  ["04", "Záznam"],
  ["05", "Mix + master"],
];

export function ProcessSection() {
  return (
    <section className="bg-[var(--paper)] text-[var(--ink)]" aria-labelledby="process-title">
      <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 md:py-28 lg:px-12 lg:py-36">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="section-label">Celý proces / jedno štúdio</p>
            <h2 id="process-title" className="section-title mt-8 max-w-[720px]">
              Nielen miestnosť s mikrofónom.
            </h2>
          </div>
          <div className="lg:pt-14">
            <p className="max-w-[720px] text-[clamp(1.25rem,2vw,2rem)] font-semibold leading-[1.28] tracking-[-0.035em]">
              Patt Production dokáže vstúpiť do projektu v ktorejkoľvek fáze — alebo
              ho viesť od prvého motívu až po súbor pripravený na zverejnenie.
            </p>
            <p className="mt-6 max-w-[590px] text-base leading-7 text-[var(--muted)]">
              Pre interpreta, kapelu, divadlo, médium aj značku. Tvorivá a technická
              časť vznikajú na jednom mieste, s jedným jasným smerom.
            </p>
          </div>
        </div>

        <ol className="process-track mt-20 md:mt-28">
          {stages.map(([number, label]) => (
            <li key={number}>
              <span className="text-xs font-bold text-[var(--signal-dark)]">{number}</span>
              <span className="mt-8 block text-[clamp(1rem,1.7vw,1.35rem)] font-black tracking-[-0.035em]">
                {label}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
