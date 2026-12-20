import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children, admin = false }) {
  const { user, isAuthenticated } = useAuth()
  const location = useLocation()
  if (!isAuthenticated) return <Navigate to={admin ? '/admin/login' : '/login'} replace state={{ from: location }} />
  if (admin && user.role !== 'admin') return <Navigate to="/" replace />
  return children
}
