import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';
import { selectIsAuthenticated, selectIsInitializing } from '../../feature/auth/authSlice';

export const ProtectedRoute = () => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isInitializing = useSelector(selectIsInitializing);

  if (isInitializing) return null;

  // Outlet renders the nested route (Layout → Homepage etc.)
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};