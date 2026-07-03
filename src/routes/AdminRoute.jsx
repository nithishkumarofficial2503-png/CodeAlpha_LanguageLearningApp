import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function AdminRoute() {
  const { currentUser, authLoading } = useAuth();

  if (authLoading) {
    return null;
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return currentUser.isAdmin ? <Outlet /> : <Navigate to="/dashboard" replace />;
}
