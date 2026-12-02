import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../../environments/environment';

/**
 * Modo "catálogo público" de la guía de integración: agrega el API token y el companyId
 * a las llamadas /api/ para que el backend resuelva la empresa (multi-tenant).
 * Si aún no hay token configurado, no toca la petición.
 * TODO (al vincular): si agregas login de clientes, suma el modo JWT como en Site-Morasurco.
 */
export const apiTokenInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.includes('/api/') || !environment.apiToken) {
    return next(req);
  }
  const headers: Record<string, string> = {
    Authorization: `Bearer ${environment.apiToken}`,
    'x-api-token': environment.apiToken,
  };
  if (environment.companyId) headers['x-workspace-id'] = environment.companyId;
  return next(req.clone({ setHeaders: headers }));
};
