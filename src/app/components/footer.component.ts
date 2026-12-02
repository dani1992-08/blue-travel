import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { SiteConfigService } from '../core/services/site-config.service';
import { BRAND } from '../core/config/brand.config';

@Component({
  selector: 'app-footer',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="bg-bt-navy px-3 pt-4 pb-3 sm:px-6">
      <div class="mx-auto max-w-7xl rounded-[2.5rem] bg-bt-ink px-6 py-12 text-white sm:px-12">
        <div class="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <img
              src="/images/logo-blue-travel-white.webp"
              alt="Blue Travel · Bienvenido a bordo"
              width="804"
              height="261"
              loading="lazy"
              class="h-12 w-auto"
            />
            <p class="mt-4 max-w-xs text-sm text-white/70">
              Diseñamos tu viaje de principio a fin. Agencia de viajes en Pasto, Nariño.
            </p>
            <p class="mt-3 text-sm font-semibold text-bt-gold-soft">RNT {{ brand.rnt }}</p>
          </div>

          <nav aria-label="Pie de página">
            <h2 class="text-sm font-bold tracking-widest text-bt-cyan uppercase">Navegación</h2>
            <ul class="mt-4 grid gap-2 text-sm text-white/80">
              <li><a href="#inicio" class="hover:text-white">Inicio</a></li>
              <li><a href="#paquetes" class="hover:text-white">Paquetes</a></li>
              <li><a href="#servicios" class="hover:text-white">Servicios</a></li>
              <li><a href="#financiacion" class="hover:text-white">Financiación</a></li>
              <li><a href="#contacto" class="hover:text-white">Contacto</a></li>
            </ul>
          </nav>

          <div>
            <h2 class="text-sm font-bold tracking-widest text-bt-cyan uppercase">Oficina</h2>
            <address class="mt-4 text-sm text-white/80 not-italic">
              {{ brand.address.line1 }}<br />{{ brand.address.line2 }}<br />{{ brand.address.city }}
            </address>
          </div>

          <div>
            <h2 class="text-sm font-bold tracking-widest text-bt-cyan uppercase">Síguenos</h2>
            <ul class="mt-4 flex gap-3">
              <li>
                <a
                  [href]="config.whatsappLink()"
                  target="_blank"
                  rel="noopener"
                  aria-label="WhatsApp Business"
                  class="grid size-11 place-items-center rounded-full bg-white/10 transition hover:bg-bt-gold hover:text-bt-ink"
                >
                  <app-icon name="whatsapp" />
                </a>
              </li>
              @if (brand.socials.instagram) {
                <li>
                  <a
                    [href]="brand.socials.instagram"
                    target="_blank"
                    rel="noopener"
                    aria-label="Instagram"
                    class="grid size-11 place-items-center rounded-full bg-white/10 transition hover:bg-bt-gold hover:text-bt-ink"
                  >
                    <app-icon name="instagram" />
                  </a>
                </li>
              }
              @if (brand.socials.tiktok) {
                <li>
                  <a
                    [href]="brand.socials.tiktok"
                    target="_blank"
                    rel="noopener"
                    aria-label="TikTok"
                    class="grid size-11 place-items-center rounded-full bg-white/10 transition hover:bg-bt-gold hover:text-bt-ink"
                  >
                    <app-icon name="tiktok" />
                  </a>
                </li>
              }
            </ul>
          </div>
        </div>

        <p class="mt-10 border-t border-white/15 pt-6 text-xs text-white/60">
          © {{ year }} Blue Travel · Todos los derechos reservados.
        </p>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  protected readonly config = inject(SiteConfigService);
  protected readonly brand = BRAND;
  protected readonly year = new Date().getFullYear();
}
