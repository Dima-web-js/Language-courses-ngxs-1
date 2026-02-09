import { APP_INITIALIZER, ApplicationConfig, isDevMode, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { provideTransloco, TranslocoService } from '@jsverse/transloco';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { authTokenInterceptor } from './shared/interceptors/auth-token.interceptor';
import { cacheInterceptor } from './shared/interceptors/cache.interceptor';
import { unauthorizedInterceptor } from './shared/interceptors/unauthorized.interceptor';
import { TranslocoHttpLoader } from './transloco-loader';
import { withNgxsReduxDevtoolsPlugin } from '@ngxs/devtools-plugin';
import { withNgxsLoggerPlugin } from '@ngxs/logger-plugin';
import { withNgxsStoragePlugin } from '@ngxs/storage-plugin';
// провайд стора и импорт состояний
import { provideStore } from '@ngxs/store';
import { AuthState } from './shared/store/auth/auth.state';
import { ProfileState } from './shared/store/profile/profile.state';
import { CoursesState } from './shared/store/courses/courses.state';

const LANG_STORAGE_KEY = 'app-lang';

function initLangFromStorage(transloco: TranslocoService) {
  return () => {
    if (typeof localStorage === 'undefined') return;
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    const lang = stored === 'ru' || stored === 'en' ? stored : 'ru';
    if (!stored) {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    }
    transloco.setActiveLang(lang);
  };
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withFetch(), withInterceptors([authTokenInterceptor, cacheInterceptor, unauthorizedInterceptor])),
    provideClientHydration(withEventReplay()),
    provideTransloco({
        config: {
            availableLangs: ['ru', 'en'],
            defaultLang: 'ru',
            reRenderOnLangChange: true,
            prodMode: !isDevMode(),
            missingHandler: {
                useFallbackTranslation: true,
            },
        },
        loader: TranslocoHttpLoader,
    }),
    {
        provide: APP_INITIALIZER,
        useFactory: initLangFromStorage,
        deps: [TranslocoService],
        multi: true,
    },
    // провайд стора и импорт состояний
    provideStore(
      [AuthState, ProfileState, CoursesState],
      withNgxsReduxDevtoolsPlugin({ disabled: !isDevMode() }),
      withNgxsLoggerPlugin({ disabled: !isDevMode(), collapsed: false }),
      withNgxsStoragePlugin({ keys: ['auth'] })
    )
  ],
};
