const steps = [
  ["01", "Zadanie", "Ujasníme si účel, publikum, formát a rozsah projektu."],
  ["02", "Tvorba", "Hudba, aranžmán, scenár alebo výber vhodného hlasu."],
  ["03", "Nahrávanie", "V štúdiu alebo priamo tam, kde má projekt znieť."],
  ["04", "Finálna podoba", "Strih, mix, postprodukcia a mastering."],
];

export function ProcessSection() {
  return (
    <section className="process-section" aria-labelledby="process-title">
      <div className="process-intro shell">
        <h2 id="process-title">Od zadania až po <em>hotovú nahrávku.</em></h2>
      </div>
      <ol className="process-line shell">
        {steps.map(([number, title, copy]) => (
          <li key={number}>
            <span aria-hidden="true">{number}</span>
            <div className="process-step-copy"><h3>{title}</h3><p>{copy}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}
