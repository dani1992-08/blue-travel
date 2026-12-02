import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';
import { SiteConfigService } from '../core/services/site-config.service';
import { BRAND } from '../core/config/brand.config';

/** Sobre nosotros + respaldo legal (RNT). */
@Component({
  selector: 'app-about',
  imports: [IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="nosotros" class="scroll-mt-24 overflow-hidden bg-bt-mist py-20 sm:py-28">
      <div class="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div appReveal class="relative mx-auto h-[26rem] w-full max-w-md sm:h-[32rem]">
          <img
            src="/images/viaja-sin-preocupaciones-sm.webp"
            alt="Viajera sonriendo con su mochila en el aeropuerto"
            width="480"
            height="600"
            loading="lazy"
            class="absolute top-0 left-0 w-3/5 -rotate-6 rounded-3xl border-4 border-white shadow-lift"
          />
          <img
            src="/images/agenda-tu-cita-sm.webp"
            alt="Viajera con su maleta, lista para su próximo destino"
            width="480"
            height="600"
            loading="lazy"
            class="absolute right-0 bottom-0 w-3/5 rotate-6 rounded-3xl border-4 border-white shadow-lift"
          />
          <span
            class="absolute bottom-6 left-0 grid size-24 place-items-center rounded-full bg-bt-gold p-4 shadow-lift"
          >
            <img
              src="/images/logo-icon-white.webp"
              alt=""
              width="375"
              height="261"
              class="w-full"
            />
          </span>
        </div>

        <div appReveal [revealDelay]="120">
          <p class="text-sm font-bold tracking-widest text-bt-blue uppercase">Sobre nosotros</p>
          <h2 class="mt-3 text-3xl font-extrabold tracking-tight text-balance sm:text-5xl">
            Nosotros nos encargamos de todo
          </h2>
          <!-- TODO: reemplazar por la historia real de la agencia (fundación, equipo, trayectoria) -->
          <p class="mt-5 text-pretty text-bt-ink/75">
            Somos una agencia de viajes de Pasto que diseña cada plan contigo, de principio a fin.
            Te asesoramos de forma personalizada, cuidamos cada detalle y te acompañamos antes,
            durante y después de tu viaje.
          </p>
          <ul class="mt-6 grid gap-3 sm:grid-cols-2">
            <li class="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-soft">
              <app-icon name="heart" class="mt-0.5 text-bt-blue" />
              <span class="text-sm font-semibold">Asesoría personalizada, incluso a domicilio</span>
            </li>
            <li class="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-soft">
              <app-icon name="shield" class="mt-0.5 text-bt-blue" />
              <span class="text-sm font-semibold">Agencia formalmente constituida en Pasto</span>
            </li>
            <li class="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-soft">
              <app-icon name="pin" class="mt-0.5 text-bt-blue" />
              <span class="text-sm font-semibold">Oficina física: te atendemos en persona</span>
            </li>
            <li class="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-soft">
              <app-icon name="wallet" class="mt-0.5 text-bt-blue" />
              <span class="text-sm font-semibold">Múltiples medios de pago y financiación</span>
            </li>
          </ul>

          <div class="mt-8 flex flex-wrap items-center gap-4">
            <p
              class="inline-flex items-center gap-2 rounded-full border-2 border-bt-blue px-5 py-2.5 text-sm font-extrabold text-bt-blue"
            >
              <app-icon name="shield" class="size-5" /> Registro Nacional de Turismo · RNT
              {{ brand.rnt }}
            </p>
            <a
              [href]="config.whatsappLink()"
              target="_blank"
              rel="noopener"
              class="inline-flex items-center gap-2 rounded-full bg-bt-gold px-6 py-3 font-extrabold text-bt-ink transition hover:brightness-110"
            >
              Hablemos <app-icon name="arrow" class="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class AboutComponent {
  protected readonly config = inject(SiteConfigService);
  protected readonly brand = BRAND;
}
