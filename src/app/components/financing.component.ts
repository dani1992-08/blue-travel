import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';
import { SiteConfigService } from '../core/services/site-config.service';

/** Sección de confianza: facilidades de pago, con el Plan de Ahorro como opción estrella. */
@Component({
  selector: 'app-financing',
  imports: [IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="financiacion" class="scroll-mt-24 bg-white py-20 sm:py-28">
      <div class="mx-auto max-w-7xl px-5 sm:px-8">
        <div appReveal class="mx-auto max-w-2xl text-center">
          <p class="text-sm font-bold tracking-widest text-bt-blue uppercase">
            Facilidades de pago
          </p>
          <h2 class="mt-3 text-3xl font-extrabold tracking-tight text-balance sm:text-5xl">
            Viajar es fácil, tú eliges cómo pagar
          </h2>
        </div>

        <div class="mt-14 grid gap-6 lg:grid-cols-5">
          <!-- Opción estrella -->
          <article
            appReveal
            class="relative overflow-hidden rounded-(--radius-card) bg-linear-to-br from-bt-navy via-bt-blue to-bt-cyan p-8 text-white shadow-lift sm:p-10 lg:col-span-3"
          >
            <div
              aria-hidden="true"
              class="absolute -right-16 -bottom-16 size-72 rounded-full bg-white/10 blur-2xl"
            ></div>
            <span
              class="inline-flex items-center gap-2 rounded-full bg-bt-gold px-4 py-1.5 text-xs font-extrabold tracking-wide text-bt-ink uppercase"
            >
              <app-icon name="star" class="size-4" /> Opción estrella
            </span>
            <h3 class="mt-5 text-3xl font-extrabold text-balance sm:text-4xl">
              Plan de Ahorro Programado Blue Travel
            </h3>
            <p class="mt-4 max-w-lg text-pretty text-white/90">
              Planea tu viaje sin deudas: ahorras por cuotas a tu ritmo y, cuando llegue el momento,
              viajas con todo pago.
            </p>
            <ul class="mt-6 grid gap-3 text-sm font-semibold sm:grid-cols-2">
              <li class="flex items-center gap-2">
                <app-icon name="check" class="size-5 text-bt-gold-soft" /> Sin intereses ni deudas
              </li>
              <li class="flex items-center gap-2">
                <app-icon name="check" class="size-5 text-bt-gold-soft" /> Tú defines tu meta y tus
                cuotas
              </li>
              <li class="flex items-center gap-2">
                <app-icon name="check" class="size-5 text-bt-gold-soft" /> Asesoría personalizada
              </li>
              <li class="flex items-center gap-2">
                <app-icon name="check" class="size-5 text-bt-gold-soft" /> Para viajes nacionales e
                internacionales
              </li>
            </ul>
            <!-- TODO: confirmar condiciones reales del plan (cuotas, plazos, requisitos) antes de publicar -->
            <a
              [href]="
                config.whatsappLink(
                  '¡Hola Blue Travel! Quiero información del Plan de Ahorro Programado.'
                )
              "
              target="_blank"
              rel="noopener"
              class="mt-8 inline-flex items-center gap-2 rounded-full bg-bt-gold px-6 py-3.5 font-extrabold text-bt-ink transition hover:-translate-y-0.5 hover:brightness-110"
            >
              Quiero ahorrar para mi viaje <app-icon name="arrow" />
            </a>
          </article>

          <div class="grid gap-6 lg:col-span-2">
            <article
              appReveal
              [revealDelay]="100"
              class="rounded-(--radius-card) bg-bt-mist p-7 shadow-soft"
            >
              <span class="grid size-12 place-items-center rounded-2xl bg-bt-blue text-white"
                ><app-icon name="zap"
              /></span>
              <h3 class="mt-4 text-xl font-extrabold">Crédito inmediato con Addi</h3>
              <p class="mt-2 text-sm text-bt-ink/70">
                Solicita tu crédito en minutos y viaja ya; paga después en cuotas.
              </p>
            </article>
            <article
              appReveal
              [revealDelay]="200"
              class="rounded-(--radius-card) bg-bt-mist p-7 shadow-soft"
            >
              <span class="grid size-12 place-items-center rounded-2xl bg-bt-blue text-white"
                ><app-icon name="card"
              /></span>
              <h3 class="mt-4 text-xl font-extrabold">Tarjetas, efectivo y transferencias</h3>
              <p class="mt-2 text-sm text-bt-ink/70">
                Débito y crédito (datáfono o enlace de pago), efectivo, Nequi y Bre-B.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class FinancingComponent {
  protected readonly config = inject(SiteConfigService);
}
