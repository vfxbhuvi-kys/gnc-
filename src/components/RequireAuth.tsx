import { Navigate, Outlet } from 'react-router';
import { useAuth, type Role } from '../features/auth/useAuth';
import { useLanguage } from '../i18n/useLanguage';

/** Shows the nested pages only to a signed-in user, optionally of one role. */
export function RequireAuth({ role }: { role?: Role }) {
  const { user } = useAuth();
  const { link } = useLanguage();

  if (!user) return <Navigate to={link('sign-in')} replace />;
  if (role && user.role !== role) return <Navigate to={link('dashboard')} replace />;
  return <Outlet />;
}
