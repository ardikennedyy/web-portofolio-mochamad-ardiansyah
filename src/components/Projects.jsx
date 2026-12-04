import { projects } from "../data/projects.js";

function FinPayPreview() {
  return (
    <div className="finpay-preview" aria-hidden="true">
      <div className="finpay-topline">
        <span className="finpay-brand">FinPay</span>
        <span className="finpay-avatar">F</span>
      </div>
      <div className="finpay-welcome">
        <small>KEUANGAN PRIBADI</small>
        <strong>Keuangan lebih<br />tertata.</strong>
      </div>
      <div className="finpay-balance">
        <div className="finpay-balance-top">
          <span>SALDO TERSEDIA</span>
          <span>•••• ••••</span>
        </div>
        <strong>Rp •••••••</strong>
        <small>Saldo Anda terlindungi</small>
      </div>
      <div className="finpay-actions">
        <div><i>＋</i><span>Isi saldo</span></div>
        <div><i>⇄</i><span>Transfer</span></div>
        <div><i>▣</i><span>Tarik tunai</span></div>
        <div><i>▦</i><span>Bayar QRIS</span></div>
      </div>
      <div className="finpay-overview">
        <div className="finpay-overview-heading">
          <strong>Ringkasan keuangan</strong>
          <span>Bulan ini</span>
        </div>
        <div className="finpay-summary">
          <div><span>Pemasukan</span><b>Sesuai rencana</b><i className="income-bar" /></div>
          <div><span>Pengeluaran</span><b>Terkelola baik</b><i className="spending-bar" /></div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card" data-reveal>
      <div className={`project-art ${project.artClass}`}>
        {project.type === "finpay" ? (
          <FinPayPreview />
        ) : (
          <>
            <img className="project-photo" src={project.previewImage} alt={project.imageDescription} />
            <img className="project-detail" src={project.detailImage} alt="" />
          </>
        )}
        <span className="project-label">{project.label}</span>
      </div>
      <div className="project-copy">
        <span className="project-meta">{project.meta}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-bottom">
          <div className="tags">
            {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
          </div>
          <div className="project-links">
            <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
              {project.linkLabel} ↗
            </a>
            {project.posterImage && (
              <a className="project-link" href={project.posterImage} target="_blank" rel="noreferrer">
                Lihat poster ↗
              </a>
            )}
          </div>
        </div>
        <details className="case-study">
          <summary>
            Lihat cerita proyek
            <span aria-hidden="true">+</span>
          </summary>
          <div className="case-study-content">
            {project.caseStudy.map((item) => (
              <div className="case-study-item" key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </details>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section className="section work" id="work">
      <div className="wrap">
        <div className="section-heading" data-reveal>
          <div>
            <p className="eyebrow">01 / Karya pilihan</p>
            <h2 className="section-title">Pengalaman digital yang dirancang dengan cermat.</h2>
          </div>
          <p className="section-intro">
            Cerita singkat tentang tujuan, kontribusi, dan proses di balik
            proyek web dan aplikasi yang saya kerjakan.
          </p>
        </div>
        <div className="project-grid">
          {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
        </div>
      </div>
    </section>
  );
}
