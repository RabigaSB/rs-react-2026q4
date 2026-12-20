import { createRootRoute, Link, Outlet } from '@tanstack/react-router';

function RootLayout() {
  return (
    <div className="app-layout">
      <header>
        <nav aria-label="Primary navigation">
          <Link to="/about">About</Link>
        </nav>
      </header>
      <Outlet />
    </div>
  );
}

export const Route = createRootRoute({
  component: RootLayout,
});
