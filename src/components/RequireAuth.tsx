import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../features/auth/useAuth';
import { useLanguage } from '../i18n/useLanguage';

/** Shows the nested pages only to a signed-in user. */
export function RequireAuth() {
  const { user } = useAuth();
  const { link } = useLanguage();

  if (!user) return <Navigate to={link('sign-in')} replace />;
  return <Outlet />;
}
