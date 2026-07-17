const names = [
  "Slovenský rozhlas", "Štátna filharmónia Košice", "TV JOJ", "Universal",
  "Marián Čekovský", "Nicole J McCloud", "Senzus", "Maduar", "Tweens",
];

export function AudienceSection() {
  return (
    <section className="legacy-section" aria-label="Skúsenosti a spolupráce">
      <div className="legacy-stats shell">
        <div><strong>25+</strong><span>rokov produkcie</span></div>
        <div><strong>150K+</strong><span>divákov Mystery of the Dance</span></div>
        <p>Od popovej skladby cez rozhlasovú hru až po filharmóniu.</p>
      </div>
      <div className="credits-tape" aria-hidden="true">
        {[...names, ...names].map((name, index) => <span key={`${name}-${index}`}>{name}</span>)}
      </div>
    </section>
  );
}
