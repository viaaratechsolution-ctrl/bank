import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { LanguageProvider } from './i18n/LanguageContext.tsx';
import { loadLocaleBundle, resolveInitialLanguage } from './i18n/loadLocale.ts';
import { ThemeProvider } from './theme/ThemeContext.tsx';
import './index.css';

async function bootstrap() {
  const initialLang = resolveInitialLanguage();
  const { dict, summaries } = await loadLocaleBundle(initialLang);

  createRoot(document.getElementById('root')!).render(
    <ThemeProvider>
      <LanguageProvider
        initialLang={initialLang}
        initialDict={dict}
        initialSummaries={summaries}
      >
        <App />
      </LanguageProvider>
    </ThemeProvider>
  );
}

void bootstrap();
