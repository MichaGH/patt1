const steps = [
  ["01", "Zadanie", "Ujasníme si účel, publikum, formát, rozsah a spôsob použitia výstupu."],
  ["02", "Tvorba", "Pripravíme hudbu, aranžmán, scenár alebo vyberieme vhodný hlas z hlasovej banky."],
  ["03", "Realizácia", "Nahráme hudobníkov, hercov či hovorené slovo v štúdiu alebo priamo na mieste."],
  ["04", "Finalizácia", "Strih, mix, postprodukcia a mastering podľa média, v ktorom bude zvuk použitý."],
];

export function ProcessSection() {
  return (
    <section className="process-section" aria-labelledby="process-title">
      <div className="shell">
        <div className="process-head">
          <div>
            <span>Priebeh spolupráce</span>
            <h2 id="process-title">Od predstavy<br />k zvuku, ktorý funguje.</h2>
          </div>
          <p>
            Nemusíte poznať technické riešenie. Stačí nám povedať, čo má výsledok
            splniť a kde ho bude počuť.
          </p>
        </div>
        <ol className="signal-chain">
          {steps.map(([number, title, copy]) => (
            <li key={number}>
              <span className="signal-node"><i />{number}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
