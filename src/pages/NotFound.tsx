import { Navigate } from 'react-router-dom'

// Spec requirement: Any other path redirects to '/' without showing a 404 page
export default function NotFound() {
  return <Navigate to="/" replace />
}
