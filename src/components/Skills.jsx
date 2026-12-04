const skills = [
  ["01 · Temukan", "Riset pengguna"],
  ["02 · Rumuskan", "Alur pengguna"],
  ["03 · Eksplorasi", "Kerangka tampilan"],
  ["04 · Rancang", "Desain antarmuka"],
  ["05 · Prototipe", "Figma"],
  ["06 · Kembangkan", "Antarmuka & Flutter"],
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <div className="section-heading" data-reveal>
          <div>
            <p className="eyebrow">04 / Keahlian saya</p>
            <h2 className="section-title">Bekal untuk berkarya.</h2>
          </div>
          <p className="section-intro">
            Dari memahami masalah hingga merancang solusi visual yang siap diuji
            dan dikembangkan.
          </p>
        </div>
        <div className="skills">
          {skills.map(([category, skill]) => (
            <div className="skill" key={skill} data-reveal>
              <small>{category}</small>
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
