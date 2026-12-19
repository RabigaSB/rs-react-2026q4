import { createFileRoute } from '@tanstack/react-router';

function IndexPage() {
  return (
    <main>
      <h1>Character Catalog — start here</h1>
      <p>
        Open <code>TASK.md</code> for the requirements, then work through them with your AI
        assistant as a coach (see <code>CLAUDE.md</code>). Log every decision in{' '}
        <code>CHANGELOG.md</code>.
      </p>
    </main>
  );
}

export const Route = createFileRoute('/')({
  component: IndexPage,
});
