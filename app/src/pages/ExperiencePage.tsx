import { useSiteContent } from '../lib/hooks';

function resolveLogoSrc(src: string) {
  const trimmed = src.trim();
  if (!trimmed) return '';
  if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith('data:')) return trimmed;
  const base = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
  const normalized = trimmed.replace(/^\.\/+/, '').replace(/^\/+/, '').replace(/^public\/+/, '');
  return `${base}${normalized}`;
}

export function ExperiencePage() {
  const content = useSiteContent();
  const experiences = content?.home.experiences ?? [];

  return (
    <section className="home-block experience-block">
      <p className="section-label">{content?.home.experience_label ?? 'Experience'}</p>
      <ul className="experience-list">
        {experiences.map((job) => (
          <li key={`${job.company}-${job.period}`} className="experience-item">
            <article className="experience-meta">
              <div className="experience-header">
                {job.logo && (
                  <div className="experience-logo">
                    <img src={resolveLogoSrc(job.logo.src)} alt={job.logo.alt} loading="lazy" decoding="async" />
                  </div>
                )}
                <div className="experience-heading">
                  <p className="experience-role">{job.role}</p>
                  <p className="experience-company">{job.company}</p>
                </div>
              </div>
              {job.period ? <p className="experience-period">{job.period}</p> : null}
              {job.location ? <p className="experience-location">{job.location}</p> : null}
            </article>
            <div className="experience-details">
              {job.summary ? <p className="experience-summary">{job.summary}</p> : null}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
