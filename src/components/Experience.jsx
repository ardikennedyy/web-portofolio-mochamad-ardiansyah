const experiences = [
  {
    role: "Eksplorasi desain secara mandiri",
    detail: "Mendalami desain produk, alur pengguna, pola antarmuka, dan prototipe interaktif.",
    year: "2024–sekarang",
  },
  {
    role: "Eksplorasi pengembangan antarmuka",
    detail: "Mewujudkan rancangan antarmuka menjadi pengalaman web dan aplikasi yang responsif dan cermat.",
    year: "Sedang berlangsung",
  },
];

export default function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="wrap">
        <div className="section-heading" data-reveal>
          <div>
            <p className="eyebrow">03 / Pengalaman</p>
            <h2 className="section-title">Belajar lewat berkarya.</h2>
          </div>
          <p className="section-intro">
            Mengembangkan kemampuan melalui eksplorasi mandiri, perkuliahan,
            dan pengerjaan konsep produk.
          </p>
        </div>
        <div className="experience-list">
          {experiences.map((item, index) => (
            <article className="experience-card" key={item.role} data-reveal>
              <div className="experience-card-top">
                <span className="experience-index">0{index + 1} / PENGALAMAN</span>
                <span className="experience-year">{item.year}</span>
              </div>
              <h3 className="experience-role">{item.role}</h3>
              <p className="experience-detail">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
