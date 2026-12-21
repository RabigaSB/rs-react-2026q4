import { createFileRoute } from '@tanstack/react-router';

function AboutPage() {
  return (
    <main>
      <h1>About</h1>
      <section aria-labelledby="about-author">
        <h2 id="about-author">Rick and Morty Character Explorer</h2>
        <p>
          Explore characters from the Rick and Morty universe. Discover their origins, species,
          status, and locations through an interactive character catalog.
        </p>
        <a href="https://rs.school/courses/reactjs">RS School React course</a>
      </section>
    </main>
  );
}

export const Route = createFileRoute('/about')({
  component: AboutPage,
});
