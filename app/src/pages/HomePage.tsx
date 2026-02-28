import { useSiteContent } from '../lib/hooks';

export function HomePage() {
  const content = useSiteContent();

  return (
    <>
      <section className="home-intro">
        <h1 className="home-intro-title">{content?.home.intro_title ?? 'Hi, I\'m Neil.'}</h1>
        {(content?.home.intro_paragraphs ?? []).filter(Boolean).map((paragraph) => (
          <p key={paragraph} className="home-intro-text">{paragraph}</p>
        ))}
      </section>
    </>
  );
}
