import { BrowserRouter } from 'react-router-dom';
import { StudioRouterShell } from './components/StudioRouterShell';

export function App() {
  const basename =
    import.meta.env.BASE_URL && import.meta.env.BASE_URL !== '/'
      ? import.meta.env.BASE_URL.replace(/\/$/, '')
      : undefined;

  return (
    <BrowserRouter basename={basename}>
      <StudioRouterShell />
    </BrowserRouter>
  );
}
