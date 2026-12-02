import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { apiTokenInterceptor } from './core/interceptors/api-token.interceptor';
import { SiteConfigService } from './core/services/site-config.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([apiTokenInterceptor])),
    // Carga la config pública de la empresa si el backend está vinculado (si no, no hace nada).
    provideAppInitializer(() => inject(SiteConfigService).loadConfig()),
  ],
};
