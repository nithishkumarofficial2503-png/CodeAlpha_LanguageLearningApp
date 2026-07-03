import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProtectedRoute() {
  const { currentUser, authLoading } = useAuth();

  if (authLoading) {
    return null;
  }

  return currentUser ? <Outlet /> : <Navigate to="/login" replace />;
}
