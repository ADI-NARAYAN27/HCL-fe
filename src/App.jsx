import { Navigate, Route, Routes } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import PatientDashboard from './pages/PatientDashboard';
import ProviderDashboard from './pages/ProviderDashboard';
import Profile from './pages/Profile';
import GoalTracker from './pages/GoalTracker';
import PublicHealthInfo from './pages/PublicHealthInfo';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './context/AuthContext';

// HomeRedirect centralizes the "where should this user land?" logic so route
// decisions do not have to be duplicated on every page component.
function HomeRedirect() {
  const { currentUser, role } = useAuth();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Navigate
      to={role === 'provider' ? '/provider/dashboard' : '/patient/dashboard'}
      replace
    />
  );
}

// App owns the top-level route table for the frontend-only portal.
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/health-info" element={<PublicHealthInfo />} />
      <Route
        path="/patient/dashboard"
        element={
          <ProtectedRoute allowedRoles={['patient']}>
            <PatientDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/provider/dashboard"
        element={
          <ProtectedRoute allowedRoles={['provider']}>
            <ProviderDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/goal-tracker"
        element={
          <ProtectedRoute allowedRoles={['patient']}>
            <GoalTracker />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute allowedRoles={['patient', 'provider']}>
            <Profile />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
