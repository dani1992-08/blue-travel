import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';
import { SiteConfigService } from '../core/services/site-config.service';
import { BRAND } from '../core/config/brand.config';

/** Ubicación, horarios, contacto y mapa interactivo. */
@Component({
  selector: 'app-contact',
  imports: [IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contacto" class="scroll-mt-24 bg-white py-20 sm:py-28">
      <div class="mx-auto max-w-7xl px-5 sm:px-8">
        <div appReveal class="mx-auto max-w-2xl text-center">
          <p class="text-sm font-bold tracking-widest text-bt-blue uppercase">Contacto</p>
          <h2 class="mt-3 text-3xl font-extrabold tracking-tight text-balance sm:text-5xl">
            Visítanos o escríbenos
          </h2>
        </div>

        <div class="mt-14 grid gap-6 lg:grid-cols-5">
          <div appReveal class="grid content-start gap-4 lg:col-span-2">
            <article class="flex gap-4 rounded-3xl bg-bt-mist p-5">
              <span
                class="grid size-12 shrink-0 place-items-center rounded-2xl bg-bt-blue text-white"
                ><app-icon name="pin"
              /></span>
              <div>
                <h3 class="font-extrabold">Oficina</h3>
                <p class="text-sm text-bt-ink/75">
                  {{ brand.address.line1 }}<br />{{ brand.address.line2 }}<br />{{
                    brand.address.city
                  }}
                </p>
              </div>
            </article>
            <article class="flex gap-4 rounded-3xl bg-bt-mist p-5">
              <span
                class="grid size-12 shrink-0 place-items-center rounded-2xl bg-bt-blue text-white"
                ><app-icon name="clock"
              /></span>
              <div>
                <h3 class="font-extrabold">Horarios de atención</h3>
                <!-- TODO: completar horarios reales en core/config/brand.config.ts -->
                <ul class="text-sm text-bt-ink/75">
                  @for (h of brand.hours; track h.day) {
                    <li>
                      {{ h.day }}: <span class="font-semibold">{{ h.time }}</span>
                    </li>
                  }
                </ul>
              </div>
            </article>
            <article class="flex gap-4 rounded-3xl bg-bt-mist p-5">
              <span
                class="grid size-12 shrink-0 place-items-center rounded-2xl bg-bt-blue text-white"
                ><app-icon name="phone"
              /></span>
              <div>
                <h3 class="font-extrabold">WhatsApp y llamadas</h3>
                <p class="text-sm text-bt-ink/75">
                  @for (p of brand.phones; track p; let last = $last) {
                    <a [href]="'tel:+57' + digits(p)" class="font-semibold hover:text-bt-blue">{{
                      p
                    }}</a>
                    @if (!last) {
                      ·
                    }
                  }
                </p>
              </div>
            </article>
            <a
              [href]="config.whatsappLink()"
              target="_blank"
              rel="noopener"
              class="flex items-center justify-center gap-2 rounded-full bg-bt-gold px-6 py-4 font-extrabold text-bt-ink transition hover:-translate-y-0.5 hover:brightness-110"
            >
              <app-icon name="whatsapp" class="size-5" /> Escribir por WhatsApp
            </a>
          </div>

          <div
            appReveal
            [revealDelay]="120"
            class="overflow-hidden rounded-(--radius-card) shadow-lift lg:col-span-3"
          >
            <iframe
              [src]="mapUrl"
              title="Mapa de la oficina de Blue Travel en Pasto"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
              class="h-80 w-full border-0 sm:h-full sm:min-h-[26rem]"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactComponent {
  protected readonly config = inject(SiteConfigService);
  protected readonly brand = BRAND;

  // URL constante construida a partir de la dirección de marca (no contiene datos del usuario).
  protected readonly mapUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(
    `https://www.google.com/maps?q=${encodeURIComponent('Calle 20 #35-35, Pasto, Nariño, Colombia')}&output=embed`,
  );

  protected digits(phone: string): string {
    return phone.replace(/\D/g, '');
  }
}
