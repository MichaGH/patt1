const audiences = [
  ["01", "Hudobníci", "Interpreti, kapely, zbory a orchestre"],
  ["02", "Značky", "Firmy, reklamné agentúry a kampane"],
  ["03", "Médiá", "Rádio, televízia, vydavateľstvá a audioknihy"],
  ["04", "Javisko", "Divadlá, tanec a kultúrne organizácie"],
];

export function AudienceSection() {
  return (
    <section className="bg-[var(--paper)] text-[var(--ink)]" aria-labelledby="audience-title">
      <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 md:py-28 lg:px-12 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <p className="section-label">Pre koho tvoríme</p>
            <h2 id="audience-title" className="mt-8 max-w-[540px] text-[clamp(2.8rem,5vw,5.8rem)] font-black leading-[0.9] tracking-[-0.07em]">
              Iné zadanie. Rovnaká pozornosť zvuku.
            </h2>
          </div>
          <ol className="border-t border-[var(--line)]">
            {audiences.map(([number, title, copy]) => (
              <li key={number} className="audience-row">
                <span>{number}</span>
                <strong>{title}</strong>
                <p>{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
