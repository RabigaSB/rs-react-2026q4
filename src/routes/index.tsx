import { createFileRoute, Link } from '@tanstack/react-router';
import './index.css';

function IndexPage() {
  return (
    <main className="landing-page">
      <section aria-labelledby="landing-title" className="landing-hero">
        <div className="landing-hero__content">
          <h1 id="landing-title">Character Catalog</h1>
          <p>Let&apos;s explore</p>
          <Link className="landing-hero__cta" search={{ page: 1, search: '' }} to="/characters">
            Explore the multiverse
          </Link>
        </div>
      </section>
    </main>
  );
}

export const Route = createFileRoute('/')({
  component: IndexPage,
});
