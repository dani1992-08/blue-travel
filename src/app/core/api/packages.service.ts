import { Injectable, inject, signal } from '@angular/core';
import { catchError, of } from 'rxjs';
import { ApiService } from './api.service';
import { FEATURED_PACKAGES } from '../data/packages.data';
import { TravelPackage } from '../models/travel-package';
import { isApiConfigured } from '../../../environments/environment';

/** Forma mínima de un producto de `GET /crm-products/hydrated` que usamos. */
interface CrmProduct {
  id: string;
  name: string;
  description?: string | null;
  image?: string | null;
  basePrice?: number | string | null;
  discountPercent?: number | null;
  isActive?: boolean;
  ecmImages?: { url?: string; externalUrl?: string; sortOrder?: number }[];
}

/**
 * Paquetes destacados. Empieza con los datos estáticos (core/data/packages.data.ts) y,
 * cuando el backend está vinculado, los reemplaza por los productos del CRM de la empresa.
 */
@Injectable({ providedIn: 'root' })
export class PackagesService {
  private readonly api = inject(ApiService);

  readonly items = signal<TravelPackage[]>(FEATURED_PACKAGES);

  /** Llamar desde un componente (ngOnInit). Sin backend configurado no hace nada. */
  load(): void {
    if (!isApiConfigured()) return;
    this.api
      .get<{ data: CrmProduct[] }>('/crm-products/hydrated', { limit: 12 })
      .pipe(catchError(() => of(null)))
      .subscribe((res) => {
        if (res?.data?.length) this.items.set(res.data.map((p) => this.toPackage(p)));
      });
  }

  /**
   * TODO (al vincular): el CRM no tiene campos de viaje. Opciones: usar `tags` para
   * duración/incluye, o `description` con formato fijo. Por ahora se mapea lo básico.
   */
  private toPackage(p: CrmProduct): TravelPackage {
    const image =
      [...(p.ecmImages ?? [])].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))[0] ?? null;
    const base = Number(p.basePrice ?? 0);
    const price = base > 0 ? Math.round(base * (1 - (p.discountPercent ?? 0) / 100)) : null;
    return {
      id: p.id,
      name: p.name,
      summary: p.description ?? '',
      duration: 'Consultar duración',
      includes: [],
      price,
      currency: 'COP',
      image:
        image?.externalUrl ?? image?.url ?? p.image ?? '/images/viaja-sin-preocupaciones-card.webp',
    };
  }
}
