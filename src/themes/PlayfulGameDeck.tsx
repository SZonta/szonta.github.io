import { useState, type CSSProperties, type MouseEvent } from 'react';
import { PORTFOLIO_DATA, type Lang } from '../data/portfolio';
import './PlayfulGameDeck.css';

interface Props {
  lang: Lang;
  onToggleLang: () => void;
}

const ACCENTS: Record<string, string> = {
  backend: '#facc15',
  frontend: '#ef4444',
  architecture: '#38bdf8',
  data: '#4ade80',
  devops: '#fb923c',
  ai: '#f472b6',
};

const CARD_NOTES: Record<string, { pt: string; en: string }> = {
  backend: {
    pt: 'APIs REST e BFFs criados do zero em produção na squad Produtos Canais B2B.',
    en: 'REST APIs and BFFs built from scratch in production on the B2B Channels squad.',
  },
  frontend: {
    pt: 'Portais B2B em React/Next.js/TypeScript e atuação pontual em telas Angular.',
    en: 'B2B web portals in React/Next.js/TypeScript plus targeted Angular screens.',
  },
  architecture: {
    pt: 'Separação limpa de camadas, desacoplamento e padrões aplicáveis em sistemas reais.',
    en: 'Clean layer boundaries, decoupling, and maintainable patterns in production.',
  },
  data: {
    pt: 'Persistência principal em MongoDB, cache Redis, SQL Server em legados e filas assíncronas.',
    en: 'MongoDB primary persistence, Redis caching, SQL Server in legacy apps, and async queues.',
  },
  devops: {
    pt: 'Dockerfiles, manifestos Kubernetes, releases em Azure DevOps e logs no Datadog.',
    en: 'Dockerfiles, Kubernetes manifests, Azure DevOps releases, and Datadog log analysis.',
  },
  ai: {
    pt: 'Claude Code diário no trabalho; Gemini/Antigravity em projetos pessoais; base de PO da Azul.',
    en: 'Daily Claude Code at work; Gemini/Antigravity on personal projects; Azul PO background.',
  },
};

const STARS = [
  { left: '7%', top: '16%', delay: '0s' },
  { left: '19%', top: '68%', delay: '1.1s' },
  { left: '34%', top: '26%', delay: '1.9s' },
  { left: '54%', top: '74%', delay: '0.6s' },
  { left: '70%', top: '20%', delay: '1.6s' },
  { left: '86%', top: '60%', delay: '2.4s' },
  { left: '92%', top: '14%', delay: '0.3s' },
  { left: '12%', top: '86%', delay: '1.4s' },
];

function CardEmblem({ id }: { id: string }) {
  switch (id) {
    case 'backend':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="4" width="18" height="6" rx="2" />
          <rect x="3" y="14" width="18" height="6" rx="2" />
          <circle cx="7" cy="7" r="1" fill="currentColor" />
          <circle cx="7" cy="17" r="1" fill="currentColor" />
        </svg>
      );
    case 'frontend':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <path d="M8 20h8M10 10l-2 2 2 2M14 10l2 2-2 2" />
        </svg>
      );
    case 'architecture':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="12 2 21 7 21 17 12 22 3 17 3 7" />
          <path d="M12 22V12M21 7l-9 5-9-5" />
        </svg>
      );
    case 'data':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <ellipse cx="12" cy="6" rx="8" ry="3" />
          <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
          <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
        </svg>
      );
    case 'devops':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    default:
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 3l2.2 5.3L20 10l-5.8 1.7L12 17l-2.2-5.3L4 10l5.8-1.7L12 3z" />
        </svg>
      );
  }
}

export function PlayfulGameDeck({ lang, onToggleLang }: Props) {
  const { profile, experiences, projects, stackBranches } = PORTFOLIO_DATA;
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const allFlipped = stackBranches.every((b) => flippedIds[b.id]);

  const toggleCard = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAllCards = () => {
    if (allFlipped) {
      setFlippedIds({});
    } else {
      const next: Record<string, boolean> = {};
      stackBranches.forEach((b) => {
        next[b.id] = true;
      });
      setFlippedIds(next);
    }
  };

  const handleAvatarMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.setProperty('--ax', `${(-py * 11).toFixed(2)}deg`);
    e.currentTarget.style.setProperty('--ay', `${(px * 11).toFixed(2)}deg`);
  };

  const handleAvatarLeave = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--ax', '0deg');
    e.currentTarget.style.setProperty('--ay', '0deg');
  };

  const handleCardMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.setProperty('--rx', `${(-py * 10).toFixed(2)}deg`);
    e.currentTarget.style.setProperty('--ry', `${(px * 10).toFixed(2)}deg`);
  };

  const handleCardLeave = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };

  return (
    <div className="pg-root">
      <div className="pg-particles" aria-hidden="true">
        {STARS.map((p, idx) => (
          <span
            key={idx}
            className="pg-particle"
            style={{ left: p.left, top: p.top, animationDelay: p.delay }}
          />
        ))}
      </div>

      <div className="pg-shell">
        <header className="pg-topbar">
          <div className="pg-brand">
            <span className="pg-coin" aria-hidden="true" />
            <span>{profile.shortName}</span>
          </div>

          <button type="button" className="pg-lang-btn" onClick={onToggleLang}>
            {lang === 'pt' ? 'PT-BR ⇄ EN' : 'EN ⇄ PT-BR'}
          </button>
        </header>

        <section className="pg-hero">
          <div>
            <span className="pg-role-pill">
              {profile.role[lang]} · {profile.headlineStack}
            </span>
            <h1 className="pg-name">{profile.name}</h1>
            <div className="pg-avail">{profile.availability[lang]}</div>
            <p className="pg-summary">{profile.summary[lang]}</p>

            <div className="pg-actions">
              <a className="pg-btn-primary" href={profile.links.cvPt} download>
                ↓ CV PT-BR
              </a>
              <a className="pg-btn-primary" href={profile.links.cvEn} download>
                ↓ Resume EN
              </a>
              <a
                className="pg-btn-ghost"
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
              <a
                className="pg-btn-ghost"
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
              <a className="pg-btn-ghost" href={`mailto:${profile.links.email}`}>
                {profile.links.email}
              </a>
            </div>
          </div>

          <div
            className="pg-avatar-stage"
            onMouseMove={handleAvatarMove}
            onMouseLeave={handleAvatarLeave}
          >
            <div className="pg-avatar-card">
              <span className="pg-orbit-chip pg-orbit-1">C# · .NET</span>
              <span className="pg-orbit-chip pg-orbit-2">React · Next.js</span>
              <span className="pg-orbit-chip pg-orbit-3">Claude · Gemini</span>
              <div className="pg-avatar-inner">
                <img
                  src="/avatar-studio-3d.jpg"
                  alt="Saulo Zonta 3D Developer Avatar"
                />
              </div>
            </div>
          </div>
        </section>

        <div className="pg-section-head">
          <div className="pg-section-title">
            <span>{lang === 'pt' ? 'Stacks' : 'Tech Stack'}</span>
            <span className="pg-section-badge">
              {lang === 'pt' ? 'CLIQUE PARA VIRAR ↻' : 'CLICK TO FLIP ↻'}
            </span>
          </div>
          <button type="button" className="pg-flip-all-btn" onClick={toggleAllCards}>
            {allFlipped
              ? lang === 'pt'
                ? 'Desvirar todas'
                : 'Flip all front'
              : lang === 'pt'
                ? 'Virar todas'
                : 'Flip all cards'}
          </button>
        </div>

        <div className="pg-cards-grid">
          {stackBranches.map((branch, idx) => {
            const isFlipped = Boolean(flippedIds[branch.id]);
            const cardStyle = { '--card-accent': ACCENTS[branch.id] } as CSSProperties;

            return (
              <div
                key={branch.id}
                className={`ptcg-scene ${isFlipped ? 'flipped' : ''}`}
                style={cardStyle}
                onClick={() => toggleCard(branch.id)}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleCard(branch.id);
                  }
                }}
              >
                <div className="ptcg-tilt">
                  <div className="ptcg-flipper">
                    <div className="ptcg-face ptcg-front">
                      <div className="ptcg-top">
                        <span>0{idx + 1}</span>
                        <span>{branch.items.length} SKILLS</span>
                      </div>

                      <div className="ptcg-emblem-row">
                        <div className="ptcg-emblem-box">
                          <CardEmblem id={branch.id} />
                        </div>
                        <div>
                          <div className="ptcg-title">{branch.label[lang]}</div>
                          <div className="ptcg-sub-count">
                            {branch.items.length}{' '}
                            {lang === 'pt' ? 'tecnologias' : 'technologies'}
                          </div>
                        </div>
                      </div>

                      <div className="ptcg-pills">
                        {branch.items.slice(0, 3).map((item) => (
                          <span key={item} className="ptcg-pill highlight">
                            {item}
                          </span>
                        ))}
                      </div>

                      <div className="ptcg-footer">
                        <span>{profile.handle}</span>
                        <span>{lang === 'pt' ? 'Clique para virar ↻' : 'Click to flip ↻'}</span>
                      </div>
                    </div>

                    <div className="ptcg-face ptcg-back">
                      <div className="ptcg-top">
                        <span>{branch.label[lang].toUpperCase()}</span>
                        <span>0{idx + 1}</span>
                      </div>

                      <p className="ptcg-back-note">{CARD_NOTES[branch.id][lang]}</p>

                      <div className="ptcg-pills">
                        {branch.items.map((item) => (
                          <span key={item} className="ptcg-pill">
                            {item}
                          </span>
                        ))}
                      </div>

                      <div className="ptcg-footer">
                        <span>{lang === 'pt' ? 'Em produção' : 'Production verified'}</span>
                        <span>{lang === 'pt' ? 'Voltar ↺' : 'Flip back ↺'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pg-section-head">
          <div className="pg-section-title">
            <span>{lang === 'pt' ? 'Projetos' : 'Projects'}</span>
          </div>
        </div>

        <div className="pg-projects-grid">
          {projects.map((proj) => (
            <article key={proj.id} className="pg-panel-card">
              <div>
                <div className="pg-panel-meta">
                  <span>{proj.code}</span>
                  <span>{proj.status[lang]}</span>
                </div>
                <h2 className="pg-panel-title">{proj.name}</h2>
                <div className="pg-panel-tagline">{proj.tagline[lang]}</div>
                <p className="pg-panel-desc">{proj.description[lang]}</p>
                <div className="pg-arch-note">{proj.architectureNote[lang]}</div>
                <div className="ptcg-pills" style={{ marginTop: 14 }}>
                  {proj.stack.map((tech) => (
                    <span key={tech} className="ptcg-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <a className="pg-panel-link" href={proj.repoUrl} target="_blank" rel="noreferrer">
                {lang === 'pt' ? 'Abrir repositório no GitHub ↗' : 'Open GitHub repository ↗'}
              </a>
            </article>
          ))}
        </div>

        <div className="pg-section-head">
          <div className="pg-section-title">
            <span>{lang === 'pt' ? 'Experiência' : 'Experience'}</span>
          </div>
        </div>

        <div className="pg-exp-grid">
          {experiences.map((exp) => (
            <article key={exp.id} className="pg-panel-card">
              <div>
                <div className="pg-panel-meta">
                  <span>{exp.period[lang]}</span>
                  <span>{exp.location[lang]}</span>
                </div>
                <h2 className="pg-panel-title">{exp.company}</h2>
                <div className="pg-panel-tagline">{exp.role[lang]}</div>
                <p className="pg-panel-desc">{exp.context[lang]}</p>
                <ul className="pg-exp-list">
                  {exp.highlights[lang].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="pg-edu-bar">
          <div>
            <strong>{profile.education.degree[lang]}</strong> — {profile.education.institution} (
            {profile.education.period})
          </div>
          <div>{profile.languages[lang]}</div>
        </div>
      </div>
    </div>
  );
}
