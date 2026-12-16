import { useEffect, useState } from 'react';
import { fetchCurrentAdmin, loginAdmin, logoutAdmin } from '../api/client';
import { AdminLoginCard } from '../components/cms/AdminLoginCard';
import { AuthenticatedCmsWorkspace } from '../components/cms/AuthenticatedCmsWorkspace';
import { StudioLogoLoader } from '../components/common/StudioLogoLoader';
import type { AdminUser } from '../types/studio';

type AuthGateStatus = 'checking' | 'unauthenticated' | 'authenticated';

export function CmsAdminPage() {
  const [authStatus, setAuthStatus] = useState<AuthGateStatus>('checking');
  const [user, setUser] = useState<AdminUser | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchCurrentAdmin()
      .then((res) => {
        if (!res.user) {
          setUser(null);
          setAuthStatus('unauthenticated');
          return;
        }
        setUser(res.user);
        setAuthStatus('authenticated');
      })
      .catch(() => {
        setUser(null);
        setAuthStatus('unauthenticated');
      });
  }, []);

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await loginAdmin(email, password);
      setUser(res.user);
      setAuthStatus('authenticated');
      setPassword('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Acceso denegado.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await logoutAdmin().catch(() => undefined);
    setUser(null);
    setAuthStatus('unauthenticated');
  };

  if (authStatus === 'checking') {
    return (
      <div className="flex min-h-screen items-center justify-center px-6">
        <StudioLogoLoader
          subtitle="ESTUDIO CMS · ACCESO PRIVADO"
          message="Verificando sesión segura del estudio…"
        />
      </div>
    );
  }

  if (authStatus !== 'authenticated' || !user) {
    return (
      <AdminLoginCard
        email={email}
        password={password}
        error={error}
        submitting={submitting}
        onChangeEmail={setEmail}
        onChangePassword={setPassword}
        onSubmit={handleLogin}
      />
    );
  }

  return <AuthenticatedCmsWorkspace user={user} onLogout={handleLogout} />;
}
