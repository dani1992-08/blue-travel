/**
 * Variables de entorno (Angular 21 inyecta las NG_APP_* desde `.env` en build/serve).
 * Si `companyId` y `apiToken` están vacíos, el sitio NO llama al backend y usa los datos
 * estáticos (core/config/brand.config.ts y core/data/*.ts).
 * Nunca escribas aquí un token real: va en `.env` (ignorado por git).
 */
const env = (import.meta as unknown as { env?: Record<string, string> }).env ?? {};

export const environment = {
  apiUrl: env['NG_APP_API_URL'] ?? '',
  geoApiUrl: env['NG_APP_URL_GEO_API'] ?? 'https://geoapi.opcion.digital/api/v1',
  companyDomain: env['NG_APP_COMPANY_DOMAIN'] ?? '',
  companyId: env['NG_APP_COMPANY_ID'] ?? '',
  apiToken: env['NG_APP_API_TOKEN'] ?? '',
};

/** true cuando ya se vinculó la empresa en el backend (companyId + apiToken). */
export const isApiConfigured = (): boolean => !!environment.companyId && !!environment.apiToken;
