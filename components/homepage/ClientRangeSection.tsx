const names = [
  "Slovenský rozhlas",
  "Štátna filharmónia Košice",
  "TV JOJ",
  "Universal",
  "Marián Čekovský",
  "Nicole J McCloud",
  "Senzus",
  "Maduar",
];

const channels = [
  ["Hudba", "Kompozícia, aranžmány, produkcia, mix a mastering."],
  ["Reklama", "Spoty, zvučky, jingle, voiceover a zvuk značky."],
  ["Film a javisko", "Scénická hudba, podmazy a hudobno-dramatické diela."],
  ["Hovorené slovo", "Audioknihy, audiohry, prezentácie a komentáre."],
  ["Živý záznam", "Kapely, zbory, orchestre a koncerty priamo na mieste."],
];

export function ClientRangeSection() {
  return (
    <section className="scope-section" aria-labelledby="range-title">
      <div className="shell scope-intro">
        <h2 id="range-title">Nie sme iba nahrávacie štúdio.</h2>
        <p>
          V Patt Production vznikajú celé zvukové projekty — od hudobného nápadu,
          scenára alebo briefu až po hotový master pripravený pre vysielanie,
          javisko, film či vydanie.
        </p>
      </div>

      <div className="shell scope-console">
        {channels.map(([title, copy], index) => (
          <article key={title}>
            <div className="channel-meter" aria-hidden="true">
              {Array.from({ length: 12 }).map((_, meterIndex) => (
                <i key={meterIndex} className={meterIndex <= 4 + index ? "active" : ""} />
              ))}
            </div>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>

      <div className="client-tape" aria-label="Výber zo spoluprác">
        <strong>Vybrané spolupráce</strong>
        <div>{names.map((name) => <span key={name}>{name}</span>)}</div>
      </div>
    </section>
  );
}
