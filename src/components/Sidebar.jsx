import { NavLink } from 'react-router-dom';

// Sidebar exposes the primary routes for each role. Keeping the navigation
// declarative here makes future route updates straightforward.
function Sidebar({ role }) {
  const patientLinks = [
    { label: 'Dashboard', path: '/patient/dashboard' },
    { label: 'Goal Tracker', path: '/goal-tracker' },
    { label: 'Profile', path: '/profile' },
    { label: 'Health Info', path: '/health-info' },
  ];

  const providerLinks = [
    { label: 'Dashboard', path: '/provider/dashboard' },
    { label: 'Profile', path: '/profile' },
    { label: 'Health Info', path: '/health-info' },
  ];

  const links = role === 'provider' ? providerLinks : patientLinks;

  return (
    <aside className="panel-card h-fit w-full p-4 lg:sticky lg:top-24 lg:max-w-xs">
      <p className="px-3 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
        Care Navigation
      </p>
      <nav className="mt-4 flex flex-col gap-2">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              [
                'rounded-2xl px-4 py-3 text-sm font-medium transition',
                isActive
                  ? 'bg-blue-600 text-white shadow-soft'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
              ].join(' ')
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
