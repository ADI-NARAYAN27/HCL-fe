import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Navbar presents the product identity, the signed-in user, and high-priority
// actions such as logout. Public pages reuse it without auth controls.
function Navbar({ title, isPublic = false }) {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  // handleLogout clears auth state and sends the user back to the login screen.
  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div>
          <Link to="/" className="text-lg font-semibold text-slate-900">
            Healthcare Wellness Portal
          </Link>
          <p className="text-sm text-slate-500">{title}</p>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/health-info" className="button-secondary">
            Health Info
          </Link>

          {isPublic ? (
            <>
              <Link to="/login" className="button-secondary">
                Login
              </Link>
              <Link to="/register" className="button-primary">
                Register
              </Link>
            </>
          ) : (
            <>
              <div className="hidden rounded-2xl bg-slate-100 px-4 py-2 text-right sm:block">
                <p className="text-sm font-semibold text-slate-800">{currentUser?.name}</p>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                  {currentUser?.role}
                </p>
              </div>
              <button type="button" onClick={handleLogout} className="button-primary">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
