import '@fontsource-variable/outfit';
import '@fontsource-variable/noto-sans-tamil';
import '@fontsource/kavivanar';
// Serif, for the greeting after sign-in only.
import '@fontsource-variable/playfair-display/wght-italic.css';
import '@fontsource-variable/noto-serif-tamil';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { AppRoutes } from './routes';
import { AuthProvider } from './features/auth/AuthContext';
import './styles/global.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
