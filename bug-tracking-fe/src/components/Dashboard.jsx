import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../constants/routes';
import { USER_ROLES } from '../constants/enums';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN);
  };

  const isActive = (path) => {
    if (path === ROUTES.OVERVIEW) {
      return location.pathname === ROUTES.OVERVIEW || location.pathname === ROUTES.DASHBOARD;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <h1 className="text-2xl font-semibold text-gray-800">Bug Tracker</h1>
          <span className="text-gray-400">|</span>
          <span className="text-gray-600 font-medium">Dashboard</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm text-gray-500">Logged in as</p>
            <p className="text-gray-800 font-medium">{user?.name} ({user?.role})</p>
          </div>
        </div>
      </nav>
      <div className="flex h-[calc(100vh-73px)]">
        <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
          <nav className="flex flex-col gap-2 px-4 py-6 flex-1">
            <button
              className={`px-4 py-3.5 text-left rounded-md text-base font-medium transition-all ${
                isActive(ROUTES.OVERVIEW) 
                  ? 'bg-blue-500 text-white' 
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
              onClick={() => navigate(ROUTES.OVERVIEW)}
            >
              Overview
            </button>
            {user?.role === USER_ROLES.MANAGER && (
              <button
                className={`px-4 py-3.5 text-left rounded-md text-base font-medium transition-all ${
                  isActive(ROUTES.USERS) 
                    ? 'bg-blue-500 text-white' 
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
                onClick={() => navigate(ROUTES.USERS)}
              >
                Users
              </button>
            )}
            {(user?.role === USER_ROLES.MANAGER || user?.role === USER_ROLES.DEVELOPER) && (
              <button
                className={`px-4 py-3.5 text-left rounded-md text-base font-medium transition-all ${
                  isActive(ROUTES.PROJECTS) 
                    ? 'bg-blue-500 text-white' 
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
                onClick={() => navigate(ROUTES.PROJECTS)}
              >
                Projects
              </button>
            )}
            <button
              className={`px-4 py-3.5 text-left rounded-md text-base font-medium transition-all ${
                isActive(ROUTES.BUGS) 
                  ? 'bg-blue-500 text-white' 
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
              onClick={() => navigate(ROUTES.BUGS)}
            >
              Bugs
            </button>
            <button
              className="px-4 py-3.5 text-left rounded-md text-base font-medium text-red-500 hover:bg-red-50 hover:text-red-600 transition-all mt-auto"
              onClick={handleLogout}
            >
              Logout
            </button>
          </nav>
        </aside>
        <main className="flex-1 p-8 overflow-y-auto bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;

