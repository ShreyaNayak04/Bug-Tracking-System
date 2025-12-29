import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import { store } from './store/store';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import ProjectsRouteGuard from './components/ProjectsRouteGuard';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Overview from './components/Overview';
import Users from './components/Users';
import Projects from './components/Projects';
import Bugs from './components/Bugs';
import ProjectDetails from './components/ProjectDetails';
import BugDetails from './components/BugDetails';
import { ROUTES } from './constants/routes';
import { USER_ROLES } from './constants/enums';

function App() {
  return (
    <Provider store={store}>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path={ROUTES.LOGIN} element={<Login />} />
            <Route
              path={ROUTES.DASHBOARD}
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to={ROUTES.OVERVIEW} replace />} />
              <Route path="overview" element={<Overview />} />
              <Route
                path="users"
                element={
                  <ProtectedRoute requiredRole={USER_ROLES.MANAGER}>
                    <Users />
                  </ProtectedRoute>
                }
              />
              <Route
                path="projects"
                element={
                  <ProtectedRoute>
                    <ProjectsRouteGuard>
                      <Projects />
                    </ProjectsRouteGuard>
                  </ProtectedRoute>
                }
              />
              <Route
                path="projects/:id"
                element={
                  <ProtectedRoute requiredRole={USER_ROLES.MANAGER}>
                    <ProjectDetails />
                  </ProtectedRoute>
                }
              />
              <Route path="bugs" element={<Bugs />} />
              <Route path="bugs/:id" element={<BugDetails />} />
            </Route>
            <Route path="*" element={<Navigate to={ROUTES.LOGIN} replace />} />
          </Routes>
        </Router>
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#fff',
              color: '#1f2937',
              border: '1px solid #e5e7eb',
              borderRadius: '0.5rem',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
            },
            success: {
              iconTheme: {
                primary: '#3b82f6',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </AuthProvider>
    </Provider>
  );
}

export default App;
