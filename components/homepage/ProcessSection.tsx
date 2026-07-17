const steps = [
  ["01", "Zadanie", "Účel, publikum, formát a rozsah."],
  ["02", "Tvorba", "Hudba, aranžmán, scenár alebo výber hlasu."],
  ["03", "Realizácia", "Nahrávanie v štúdiu alebo priamo na mieste."],
  ["04", "Finalizácia", "Strih, mix, postprodukcia a mastering."],
];

export function ProcessSection() {
  return (
    <section className="process-section" aria-labelledby="process-title">
      <div className="process-intro shell">
        <h2 id="process-title">Od predstavy k zvuku, ktorý funguje.</h2>
        <p>Nemusíte poznať technické riešenie. Stačí vedieť, čo má výsledok splniť a kde ho bude počuť.</p>
      </div>
      <ol className="process-line shell">
        {steps.map(([number, title, copy]) => (
          <li key={number}><span>{number}</span><i /><h3>{title}</h3><p>{copy}</p></li>
        ))}
      </ol>
    </section>
  );
}
