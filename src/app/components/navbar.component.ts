import { ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { SiteConfigService } from '../core/services/site-config.service';

/** Barra flotante tipo "píldora", fija (sticky), con menú móvil. */
@Component({
  selector: 'app-navbar',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-6">
      <nav
        aria-label="Principal"
        class="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-white/60 py-2 pr-2 pl-5 shadow-soft backdrop-blur-xl transition-colors duration-300"
        [class]="scrolled() ? 'bg-white/95' : 'bg-white/80'"
      >
        <a href="#inicio" class="flex items-center" aria-label="Blue Travel, ir al inicio">
          <img
            src="/images/logo-blue-travel-blue.webp"
            alt="Blue Travel"
            width="804"
            height="261"
            class="h-9 w-auto sm:h-10"
          />
        </a>

        <ul class="hidden items-center gap-1 lg:flex">
          @for (link of links; track link.href) {
            <li>
              <a
                [href]="link.href"
                class="rounded-full px-4 py-2 text-sm font-semibold text-bt-ink/80 transition hover:bg-bt-blue/10 hover:text-bt-blue"
                >{{ link.label }}</a
              >
            </li>
          }
        </ul>

        <div class="flex items-center gap-2">
          <a
            [href]="config.whatsappLink('Hola, quiero cotizar un viaje con Blue Travel.')"
            target="_blank"
            rel="noopener"
            class="hidden items-center gap-2 rounded-full bg-bt-gold px-5 py-3 text-sm font-bold text-bt-ink transition hover:-translate-y-0.5 hover:brightness-110 sm:inline-flex"
          >
            <app-icon name="whatsapp" class="size-4" />
            Cotizar por WhatsApp
          </a>
          <button
            type="button"
            class="grid size-11 place-items-center rounded-full bg-bt-blue text-white lg:hidden"
            [attr.aria-expanded]="open()"
            aria-controls="menu-movil"
            [attr.aria-label]="open() ? 'Cerrar menú' : 'Abrir menú'"
            (click)="open.set(!open())"
          >
            <app-icon [name]="open() ? 'close' : 'menu'" />
          </button>
        </div>
      </nav>

      @if (open()) {
        <div
          id="menu-movil"
          class="mx-auto mt-2 max-w-6xl animate-pop rounded-3xl bg-white p-4 shadow-lift lg:hidden"
        >
          <ul class="flex flex-col">
            @for (link of links; track link.href) {
              <li>
                <a
                  [href]="link.href"
                  (click)="open.set(false)"
                  class="block rounded-2xl px-4 py-3 font-semibold text-bt-ink hover:bg-bt-mist"
                  >{{ link.label }}</a
                >
              </li>
            }
          </ul>
          <a
            [href]="config.whatsappLink('Hola, quiero cotizar un viaje con Blue Travel.')"
            target="_blank"
            rel="noopener"
            class="mt-3 flex items-center justify-center gap-2 rounded-full bg-bt-gold px-5 py-3.5 font-bold text-bt-ink"
          >
            <app-icon name="whatsapp" class="size-5" />
            Cotizar por WhatsApp
          </a>
        </div>
      }
    </header>
  `,
})
export class NavbarComponent {
  protected readonly config = inject(SiteConfigService);
  protected readonly open = signal(false);
  protected readonly scrolled = signal(false);

  protected readonly links = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Paquetes', href: '#paquetes' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Financiación', href: '#financiacion' },
    { label: 'Contacto', href: '#contacto' },
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 24);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.open.set(false);
  }
}
