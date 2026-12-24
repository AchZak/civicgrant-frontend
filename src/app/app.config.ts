import { provideHttpClient, withInterceptors, withXhr } from '@angular/common/http';
import {
  ApplicationConfig,
  inject,
  isDevMode,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import {
  provideRouter,
  TitleStrategy,
  withComponentInputBinding,
  withInMemoryScrolling,
} from '@angular/router';
import { provideTransloco } from '@jsverse/transloco';
import { providePrimeNG } from 'primeng/config';
import { API_BASE_URL, apiBaseUrlInterceptor } from './api/api-base-url';
import { routes } from './app.routes';
import { accessTokenInterceptor } from './auth/access-token-interceptor';
import { CurrentUser } from './auth/current-user';
import { Session } from './auth/session';
import { civicGrantPreset } from './civicgrant-preset';
import { CurrentLanguage } from './language/current-language';
import { TranslatedTitleStrategy } from './language/translated-title-strategy';
import { TranslationLoader } from './language/translation-loader';
import { UiLanguage, uiLanguages } from './language/ui-language';
import { RuntimeConfig } from './runtime-config';

export function appConfig(
  config: RuntimeConfig,
  session: Session,
  language: UiLanguage,
): ApplicationConfig {
  return {
    providers: [
      provideBrowserGlobalErrorListeners(),
      provideRouter(
        routes,
        withComponentInputBinding(),
        withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }),
      ),
      { provide: TitleStrategy, useExisting: TranslatedTitleStrategy },
      provideHttpClient(
        // Fetch, Angular's default, can't report upload progress.
        withXhr(),
        // The token is added to relative /api/ calls first, then they're sent to the API's origin.
        withInterceptors([accessTokenInterceptor, apiBaseUrlInterceptor]),
      ),
      { provide: API_BASE_URL, useValue: config.apiBaseUrl.replace(/\/$/, '') },
      { provide: Session, useValue: session },
      provideTransloco({
        config: {
          availableLangs: [...uiLanguages],
          defaultLang: language,
          reRenderOnLangChange: true,
          prodMode: !isDevMode(),
        },
        loader: TranslationLoader,
      }),
      provideAppInitializer(() => inject(CurrentLanguage).use(language)),
      provideAppInitializer(() => inject(CurrentUser).load()),
      providePrimeNG({
        license: config.primeUiLicenseKey,
        // A panel clips what sticks out of it, so menus and calendars open on the body.
        overlayAppendTo: 'body',
        pt: { dialog: { root: { class: 'mx-4 max-w-lg' } } },
        theme: {
          preset: civicGrantPreset,
          options: {
            darkModeSelector: 'none',
            cssLayer: { name: 'primeng', order: 'theme, base, primeng' },
          },
        },
      }),
    ],
  };
}
