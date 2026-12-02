import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnInit,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { IconComponent, IconName } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';
import { SiteConfigService } from '../core/services/site-config.service';
import { PackagesService } from '../core/api/packages.service';
import { PackageInclude, TravelPackage } from '../core/models/travel-package';

const INCLUDE_META: Record<PackageInclude, { icon: IconName; label: string }> = {
  flight: { icon: 'plane', label: 'Vuelos' },
  hotel: { icon: 'hotel', label: 'Hotel' },
  meals: { icon: 'meals', label: 'Alimentación' },
  assistance: { icon: 'shield', label: 'Asistencia' },
  transport: { icon: 'bus', label: 'Transporte' },
  tours: { icon: 'tours', label: 'Tours' },
};

/** Carrusel de destinos y promociones; cada tarjeta lleva directo a WhatsApp o al flyer completo. */
@Component({
  selector: 'app-packages',
  imports: [IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="paquetes" class="scroll-mt-24 bg-bt-mist py-20 sm:py-28">
      <div class="mx-auto max-w-7xl px-5 sm:px-8">
        <div appReveal class="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div class="max-w-2xl">
            <p class="text-sm font-bold tracking-widest text-bt-blue uppercase">
              Destinos y promociones
            </p>
            <h2 class="mt-3 text-3xl font-extrabold tracking-tight text-balance sm:text-5xl">
              Planes listos para salir
            </h2>
            <p class="mt-4 text-bt-ink/70">
              Precios "desde" por persona. Confirma disponibilidad y fechas por WhatsApp, sin
              registro.
            </p>
          </div>
          <div class="flex gap-2">
            <button
              type="button"
              (click)="scroll(-1)"
              aria-label="Anterior"
              class="grid size-12 place-items-center rounded-full bg-white text-bt-blue shadow-soft transition hover:bg-bt-blue hover:text-white"
            >
              <app-icon name="left" />
            </button>
            <button
              type="button"
              (click)="scroll(1)"
              aria-label="Siguiente"
              class="grid size-12 place-items-center rounded-full bg-bt-blue text-white shadow-soft transition hover:brightness-125"
            >
              <app-icon name="right" />
            </button>
          </div>
        </div>
      </div>

      <div
        #track
        tabindex="0"
        aria-label="Carrusel de paquetes"
        class="mx-auto mt-12 flex max-w-7xl snap-x snap-mandatory [scrollbar-width:none] gap-5 overflow-x-auto scroll-smooth px-5 pt-2 pb-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
      >
        @for (p of packages.items(); track p.id) {
          <article
            class="group flex w-[82%] shrink-0 snap-start flex-col overflow-hidden rounded-(--radius-card) bg-white shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-lift sm:w-80"
          >
            <button
              type="button"
              class="relative block aspect-[2/1] overflow-hidden text-left"
              [disabled]="!p.flyer"
              (click)="p.flyer && flyer.set(p)"
              [attr.aria-label]="'Ver flyer de ' + p.name"
            >
              <img
                [src]="p.image"
                [alt]="p.name"
                width="720"
                height="360"
                loading="lazy"
                class="size-full object-cover transition duration-500 group-hover:scale-105"
              />
              @if (p.badge) {
                <span
                  class="absolute top-3 left-3 rounded-full bg-bt-gold px-3 py-1 text-xs font-extrabold text-bt-ink shadow"
                  >{{ p.badge }}</span
                >
              }
            </button>

            <div class="flex flex-1 flex-col p-5">
              <h3 class="text-lg font-extrabold text-balance">{{ p.name }}</h3>
              <p class="mt-1 flex items-center gap-1.5 text-sm font-semibold text-bt-blue">
                <app-icon name="clock" class="size-4" /> {{ p.duration }}
              </p>
              <p class="mt-2 line-clamp-2 text-sm text-bt-ink/70">{{ p.summary }}</p>

              @if (p.includes.length) {
                <ul class="mt-4 flex flex-wrap gap-2" aria-label="Incluye">
                  @for (inc of p.includes; track inc) {
                    <li
                      class="flex items-center gap-1.5 rounded-full bg-bt-mist px-2.5 py-1 text-xs font-semibold text-bt-blue"
                    >
                      <app-icon [name]="meta[inc].icon" class="size-3.5" /> {{ meta[inc].label }}
                    </li>
                  }
                </ul>
              }

              <div class="mt-auto flex items-end justify-between gap-3 pt-5">
                <div>
                  <p class="text-xs font-semibold tracking-wide text-bt-ink/60 uppercase">
                    {{ p.price ? 'Desde' : 'Precio' }}
                  </p>
                  <p class="text-2xl leading-none font-extrabold text-bt-blue">
                    {{ priceLabel(p) }}
                  </p>
                </div>
                <a
                  [href]="reserve(p)"
                  target="_blank"
                  rel="noopener"
                  class="inline-flex items-center gap-2 rounded-full bg-bt-gold px-4 py-3 text-sm font-extrabold text-bt-ink transition hover:brightness-110"
                >
                  {{ p.price ? 'Reservar' : 'Consultar' }} <app-icon name="arrow" class="size-4" />
                </a>
              </div>
            </div>
          </article>
        }
      </div>
    </section>

    <!-- Visor del flyer completo -->
    @if (flyer(); as f) {
      <div
        class="fixed inset-0 z-[60] grid place-items-center bg-bt-navy/80 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="'Flyer ' + f.name"
        (click)="flyer.set(null)"
        (keydown.escape)="flyer.set(null)"
      >
        <div class="relative max-h-full animate-pop" (click)="$event.stopPropagation()">
          <img
            [src]="f.flyer"
            [alt]="'Flyer de ' + f.name"
            width="1080"
            height="1350"
            class="max-h-[80vh] w-auto rounded-3xl shadow-lift"
          />
          <div class="mt-3 flex gap-2">
            <a
              [href]="reserve(f)"
              target="_blank"
              rel="noopener"
              class="flex flex-1 items-center justify-center gap-2 rounded-full bg-bt-gold px-5 py-3 font-extrabold text-bt-ink"
            >
              <app-icon name="whatsapp" class="size-5" /> Reservar por WhatsApp
            </a>
            <button
              type="button"
              #closeBtn
              (click)="flyer.set(null)"
              aria-label="Cerrar"
              class="grid size-12 place-items-center rounded-full bg-white text-bt-blue"
            >
              <app-icon name="close" />
            </button>
          </div>
        </div>
      </div>
    }
  `,
})
export class PackagesComponent implements OnInit {
  protected readonly packages = inject(PackagesService);
  private readonly config = inject(SiteConfigService);
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');

  protected readonly meta = INCLUDE_META;
  protected readonly flyer = signal<TravelPackage | null>(null);

  ngOnInit(): void {
    this.packages.load(); // Reemplaza los datos estáticos por los del CRM cuando hay backend.
  }

  protected priceLabel(p: TravelPackage): string {
    if (!p.price) return 'Consultar';
    const n = p.price.toLocaleString('es-CO');
    return p.currency === 'USD' ? `USD ${n}` : `$${n}`;
  }

  protected reserve(p: TravelPackage): string {
    const text = p.price
      ? `¡Hola Blue Travel! Quiero reservar el plan "${p.name}" (${p.duration}). ¿Hay disponibilidad?`
      : `¡Hola Blue Travel! Quiero cotizar el plan "${p.name}". ¿Me ayudan con precio y fechas?`;
    return this.config.whatsappLink(text);
  }

  protected scroll(direction: 1 | -1): void {
    const el = this.track().nativeElement;
    el.scrollBy({ left: direction * (el.clientWidth * 0.8), behavior: 'smooth' });
  }
}
