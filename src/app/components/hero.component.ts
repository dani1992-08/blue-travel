import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IconComponent } from '../shared/icon.component';
import { SiteConfigService } from '../core/services/site-config.service';
import { SUGGESTED_DESTINATIONS } from '../core/config/brand.config';

/** Portada con titular, flyers flotantes y cotizador rápido que abre WhatsApp prellenado. */
@Component({
  selector: 'app-hero',
  imports: [FormsModule, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="inicio"
      class="relative isolate overflow-hidden bg-linear-to-b from-bt-blue via-bt-blue to-bt-cyan pt-32 pb-28 text-white sm:pt-40"
    >
      <!-- Luces y olas decorativas -->
      <div aria-hidden="true" class="absolute inset-0 -z-10">
        <div
          class="absolute -top-24 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-bt-cyan/40 blur-3xl"
        ></div>
        <div class="absolute -right-24 bottom-20 size-96 rounded-full bg-white/10 blur-3xl"></div>
        <svg
          class="absolute inset-x-0 bottom-0 w-full text-white"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path
            d="M0 64c120 28 240 36 360 20s240-56 360-52 240 44 360 56 240-4 360-32v64H0z"
            opacity=".35"
          />
          <path d="M0 88c160-24 320-24 480-4s320 36 480 20 320-24 480-8v24H0z" />
        </svg>
      </div>

      <!-- Flyers flotantes (solo pantallas grandes) -->
      <div aria-hidden="true" class="pointer-events-none hidden xl:block">
        <img
          src="/images/punta-cana-inolvidable-sm.webp"
          alt=""
          width="480"
          height="600"
          fetchpriority="high"
          class="absolute top-36 left-[3%] w-44 -rotate-6 animate-float rounded-3xl border-4 border-white/80 shadow-lift"
        />
        <img
          src="/images/turquia-especial-sm.webp"
          alt=""
          width="480"
          height="600"
          loading="lazy"
          class="absolute top-[18rem] left-[12%] w-32 rotate-6 animate-float-slow rounded-3xl border-4 border-white/80 shadow-lift"
        />
        <img
          src="/images/cartagena-sensacional-sm.webp"
          alt=""
          width="480"
          height="600"
          loading="lazy"
          class="absolute top-40 right-[4%] w-40 rotate-6 animate-float-slow rounded-3xl border-4 border-white/80 shadow-lift"
        />
        <img
          src="/images/peru-magico-sm.webp"
          alt=""
          width="480"
          height="600"
          loading="lazy"
          class="absolute top-[18.5rem] right-[13%] w-32 -rotate-6 animate-float rounded-3xl border-4 border-white/80 shadow-lift"
        />
      </div>

      <div class="relative mx-auto max-w-6xl px-5 text-center sm:px-8">
        <p
          class="mx-auto inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold tracking-wide backdrop-blur sm:text-sm"
        >
          <app-icon name="pin" class="size-4" /> Agencia de viajes en Pasto, Nariño
        </p>
        <h1
          class="mx-auto mt-6 max-w-3xl text-5xl leading-[1.02] font-extrabold tracking-tight text-balance sm:text-7xl"
        >
          Bienvenido <span class="text-bt-gold-soft">a bordo</span>
        </h1>
        <p class="mx-auto mt-5 max-w-xl text-base text-pretty text-white/90 sm:text-lg">
          Diseñamos tu viaje de principio a fin: vuelos, hoteles all inclusive y experiencias
          exclusivas, con atención personalizada.
        </p>

        <!-- Cotizador rápido -->
        <form
          (ngSubmit)="submit()"
          class="mx-auto mt-10 grid max-w-5xl gap-2 rounded-4xl bg-white p-3 text-left text-bt-ink shadow-lift sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto]"
          aria-label="Cotizador rápido"
        >
          <label
            class="flex items-center gap-3 rounded-3xl bg-bt-mist px-4 py-3 focus-within:ring-2 focus-within:ring-bt-blue"
          >
            <app-icon name="pin" class="text-bt-blue" />
            <span class="grid w-full">
              <span class="text-xs font-bold tracking-wide text-bt-blue uppercase"
                >¿A dónde quieres ir?</span
              >
              <input
                name="destino"
                type="text"
                list="destinos"
                autocomplete="off"
                placeholder="Ej. Punta Cana, Turquía…"
                [ngModel]="destination()"
                (ngModelChange)="destination.set($event)"
                class="w-full bg-transparent text-base font-semibold outline-none placeholder:font-normal placeholder:text-bt-ink/50"
              />
              <datalist id="destinos">
                @for (d of destinations; track d) {
                  <option [value]="d"></option>
                }
              </datalist>
            </span>
          </label>

          <label
            class="flex items-center gap-3 rounded-3xl bg-bt-mist px-4 py-3 focus-within:ring-2 focus-within:ring-bt-blue"
          >
            <app-icon name="calendar" class="text-bt-blue" />
            <span class="grid w-full">
              <span class="text-xs font-bold tracking-wide text-bt-blue uppercase"
                >Fecha aproximada</span
              >
              <input
                name="fecha"
                type="date"
                [min]="today"
                [ngModel]="date()"
                (ngModelChange)="date.set($event)"
                class="w-full bg-transparent text-base font-semibold outline-none"
              />
            </span>
          </label>

          <div class="flex items-center gap-3 rounded-3xl bg-bt-mist px-4 py-3">
            <app-icon name="users" class="text-bt-blue" />
            <span class="grid w-full">
              <span id="lbl-viajeros" class="text-xs font-bold tracking-wide text-bt-blue uppercase"
                >Viajeros</span
              >
              <span
                class="flex items-center justify-between"
                role="group"
                aria-labelledby="lbl-viajeros"
              >
                <button
                  type="button"
                  (click)="travelers.set(max(1, travelers() - 1))"
                  aria-label="Menos viajeros"
                  class="grid size-8 place-items-center rounded-full bg-white text-lg font-bold text-bt-blue shadow-sm hover:bg-bt-blue hover:text-white"
                >
                  −
                </button>
                <output class="text-base font-bold" aria-live="polite">{{ travelers() }}</output>
                <button
                  type="button"
                  (click)="travelers.set(min(20, travelers() + 1))"
                  aria-label="Más viajeros"
                  class="grid size-8 place-items-center rounded-full bg-white text-lg font-bold text-bt-blue shadow-sm hover:bg-bt-blue hover:text-white"
                >
                  +
                </button>
              </span>
            </span>
          </div>

          <button
            type="submit"
            class="flex items-center justify-center gap-2 rounded-3xl bg-bt-gold px-6 py-4 text-base font-extrabold text-bt-ink transition hover:-translate-y-0.5 hover:brightness-110 sm:col-span-2 lg:col-span-1"
          >
            Consultar disponibilidad <app-icon name="arrow" />
          </button>
        </form>
        <p class="mx-auto mt-4 max-w-xl text-sm text-white/85">
          Sin registros ni formularios largos: te respondemos por WhatsApp con opciones y precios.
          <a
            href="#paquetes"
            class="ml-1 font-bold underline underline-offset-4 hover:text-bt-gold-soft"
            >Ver paquetes sugeridos</a
          >
        </p>
      </div>
    </section>
  `,
})
export class HeroComponent {
  private readonly config = inject(SiteConfigService);

  protected readonly destinations = SUGGESTED_DESTINATIONS;
  protected readonly today = new Date().toISOString().slice(0, 10);
  protected readonly destination = signal('');
  protected readonly date = signal('');
  protected readonly travelers = signal(2);

  protected readonly message = computed(() => {
    const dest = this.destination().trim();
    const parts = ['¡Hola Blue Travel! Quiero cotizar un viaje.'];
    parts.push(dest ? `Destino: ${dest}.` : 'Destino: aún no lo defino, ¿qué me recomiendan?');
    if (this.date()) {
      const d = new Date(`${this.date()}T00:00`);
      parts.push(
        `Fecha aproximada: ${d.toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })}.`,
      );
    }
    parts.push(`Viajeros: ${this.travelers()}.`);
    return parts.join(' ');
  });

  protected readonly max = Math.max;
  protected readonly min = Math.min;

  protected submit(): void {
    window.open(this.config.whatsappLink(this.message()), '_blank', 'noopener');
  }
}
