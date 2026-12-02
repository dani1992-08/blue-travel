import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';
import { SiteConfigService } from '../core/services/site-config.service';
import { SERVICES } from '../core/data/services.data';

/** Grid de categorías de servicio: imagen, 2 líneas de descripción y CTA a WhatsApp. */
@Component({
  selector: 'app-services',
  imports: [IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="servicios" class="scroll-mt-24 bg-white py-20 sm:py-28">
      <div class="mx-auto max-w-7xl px-5 sm:px-8">
        <div appReveal class="mx-auto max-w-2xl text-center">
          <p class="text-sm font-bold tracking-widest text-bt-blue uppercase">Servicios</p>
          <h2 class="mt-3 text-3xl font-extrabold tracking-tight text-balance sm:text-5xl">
            Todo lo que necesitas para viajar
          </h2>
          <p class="mt-4 text-bt-ink/70">
            Elige el servicio y escríbenos: armamos tu plan sin complicaciones.
          </p>
        </div>

        <ul class="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          @for (s of services; track s.id; let i = $index) {
            <li
              appReveal
              [revealDelay]="i * 80"
              class="group flex flex-col overflow-hidden rounded-(--radius-card) bg-bt-mist shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-lift"
              [class]="i >= 3 ? 'lg:col-span-3' : 'lg:col-span-2'"
            >
              <div class="relative aspect-[2.45/1] overflow-hidden">
                <img
                  [src]="s.image"
                  alt=""
                  width="720"
                  height="293"
                  loading="lazy"
                  class="size-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span
                  class="absolute bottom-3 left-3 grid size-11 place-items-center rounded-2xl bg-white text-bt-blue shadow-soft"
                >
                  <app-icon [name]="s.icon" />
                </span>
              </div>
              <div class="flex flex-1 flex-col p-6">
                <h3 class="text-lg font-extrabold text-balance">{{ s.title }}</h3>
                <p class="mt-2 line-clamp-2 text-sm text-bt-ink/70">{{ s.description }}</p>
                <a
                  [href]="config.whatsappLink('¡Hola Blue Travel! ' + s.message)"
                  target="_blank"
                  rel="noopener"
                  class="mt-5 inline-flex items-center gap-2 self-start font-bold text-bt-blue transition group-hover:gap-3"
                >
                  Ver más / Cotizar <app-icon name="arrow" class="size-4" />
                </a>
              </div>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class ServicesComponent {
  protected readonly config = inject(SiteConfigService);
  protected readonly services = SERVICES;
}
