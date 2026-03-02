import { useSiteContent } from '../lib/hooks';

function resolveLogoSrc(src: string) {
  if (/^(https?:)?\/\//i.test(src) || src.startsWith('data:')) return src;
  const normalized = src.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${normalized}`;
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
            {job.logo && <img className="experience-logo" src={resolveLogoSrc(job.logo.src)} alt={job.logo.alt} />}
            <div>
              <p className="experience-role">{job.role}</p>
              <p className="experience-company">{job.company} · {job.location}</p>
              <p className="experience-period">{job.period}</p>
              <p className="experience-summary">{job.summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
