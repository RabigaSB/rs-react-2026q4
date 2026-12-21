import { createRootRoute, Link, Outlet } from '@tanstack/react-router';
import './__root.css';

function NotFoundPage() {
  return (
    <main>
      <h1>404 — Page not found</h1>
      <p>The page you’re looking for doesn’t exist.</p>
      <Link to="/">Return to the app</Link>
    </main>
  );
}

function RootLayout() {
  return (
    <div className="app-layout">
      <header>
        <nav aria-label="Primary navigation">
          <Link to="/characters" search={{ page: 1, search: '' }}>
            Characters
          </Link>
          <Link to="/about">About</Link>
        </nav>
      </header>
      <Outlet />
    </div>
  );
}

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFoundPage,
});
