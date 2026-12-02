import { Injectable, inject, signal } from '@angular/core';
import { catchError, firstValueFrom, of } from 'rxjs';
import { ApiService } from '../api/api.service';
import { BRAND } from '../config/brand.config';
import { environment, isApiConfigured } from '../../../environments/environment';

interface ShipmentConfigDto {
  contactPhone?: string | null;
}

/**
 * Datos de contacto/marca del sitio. Arranca con BRAND (estático) y, si el backend está
 * vinculado, los sobreescribe con la configuración pública de la empresa.
 */
@Injectable({ providedIn: 'root' })
export class SiteConfigService {
  private readonly api = inject(ApiService);

  readonly brandName = signal<string>(BRAND.name);
  readonly whatsappNumber = signal<string>(BRAND.whatsappNumber);
  readonly siteConfig = signal<Record<string, unknown> | null>(null);

  /** Se ejecuta al iniciar la app (provideAppInitializer). Nunca lanza: el sitio debe abrir siempre. */
  async loadConfig(): Promise<void> {
    if (!isApiConfigured()) return; // Modo estático hasta vincular la empresa.

    const domain = environment.companyDomain;
    const query = { domain, companyId: environment.companyId };

    const shipment = await firstValueFrom(
      this.api
        .get<ShipmentConfigDto | ShipmentConfigDto[]>('/public/ecm-shipment-configs', query)
        .pipe(catchError(() => of(null))),
    );
    const cfg = Array.isArray(shipment) ? shipment[0] : shipment;
    const wa = this.formatWhatsAppNumber(cfg?.contactPhone);
    if (wa) this.whatsappNumber.set(wa);

    const settings = await firstValueFrom(
      this.api
        .get<Record<string, unknown>>('/public/company-settings-public', { domain })
        .pipe(catchError(() => of(null))),
    );
    const name = settings?.['companyName'] ?? settings?.['name'];
    if (typeof name === 'string' && name.trim()) this.brandName.set(name);

    // TODO (opcional): el slug del CompanySite se define al crearlo en el backend.
    const site = await firstValueFrom(
      this.api
        .get<{ siteConfig?: Record<string, unknown> }>(`/company-sites/public/${domain}/${domain}`)
        .pipe(catchError(() => of(null))),
    );
    if (site?.siteConfig) this.siteConfig.set(site.siteConfig);
  }

  /** "315 352 8900" -> "573153528900". */
  formatWhatsAppNumber(raw: string | null | undefined): string {
    const digits = String(raw ?? '').replace(/\D/g, '');
    if (!digits) return '';
    return digits.length === 10 && digits.startsWith('3') ? `57${digits}` : digits;
  }

  /** Enlace wa.me con mensaje prellenado: toda acción del sitio termina aquí. */
  whatsappLink(message: string = BRAND.whatsappGreeting): string {
    return `https://wa.me/${this.whatsappNumber()}?text=${encodeURIComponent(message)}`;
  }
}
