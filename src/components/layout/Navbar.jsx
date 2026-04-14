import { Link, useLocation } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();

  const navLink = (to, label) => (
    <Link
      key={to}
      to={to}
      className={`text-sm px-3 py-1.5 rounded transition-colors ${
        location.pathname === to
          ? 'bg-blue-600 text-white'
          : 'text-gray-600 hover:bg-gray-100'
      }`}
    >
      {label}
    </Link>
  );

  return (
    <nav className="bg-white border-b px-6 py-3 flex items-center justify-between sticky top-0 z-40">
      {/* Left — brand + nav links */}
      <div className="flex items-center gap-6">
        <Link to="/" className="font-bold text-blue-600 text-lg tracking-tight">
          MyApp
        </Link>

        {isAuthenticated && (
          <div className="flex gap-1">
            {navLink('/', 'Home')}
            {navLink('/grocery', 'Grocery')}
            {navLink('/profile', 'Profile')}
          </div>
        )}
      </div>

      {/* Right — user info + auth button */}
      <div className="flex items-center gap-3">
        {isAuthenticated ? (
          <>
            {user?.avatar && (
              <img
                src={user.avatar}
                alt={user.name}
                className="w-7 h-7 rounded-full object-cover hidden sm:block"
              />
            )}
            <span className="text-sm text-gray-600 hidden sm:inline">
              {user?.name}
            </span>
            <button
              onClick={logout}
              className="text-sm px-3 py-1.5 border rounded text-gray-600 hover:bg-gray-100 transition-colors"
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="text-sm px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;