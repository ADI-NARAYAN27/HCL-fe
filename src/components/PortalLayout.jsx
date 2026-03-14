import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { useAuth } from '../context/AuthContext';

// PortalLayout keeps protected pages visually consistent and avoids repeating
// the same navbar/sidebar shell in every dashboard-style page.
function PortalLayout({ title, children }) {
  const { role } = useAuth();

  return (
    <div className="min-h-screen">
      <Navbar title={title} />
      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:px-8">
        <Sidebar role={role} />
        <section className="space-y-6">{children}</section>
      </main>
    </div>
  );
}

export default PortalLayout;
