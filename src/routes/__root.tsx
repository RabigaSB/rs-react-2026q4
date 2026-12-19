import { createRootRoute, Outlet } from '@tanstack/react-router';

function RootLayout() {
  return (
    <div className="app-layout">
      <Outlet />
    </div>
  );
}

export const Route = createRootRoute({
  component: RootLayout,
});
