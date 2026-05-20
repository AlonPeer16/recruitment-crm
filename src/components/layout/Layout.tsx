import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';

export function Layout() {
  return (
    <div className="min-h-screen bg-slate-100">
      <Sidebar />
      <main className="mr-60 min-h-screen">
        <Outlet />
      </main>
    </div>
  );
}
