import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { SiteConfigService } from '../core/services/site-config.service';

/** Botón flotante de WhatsApp con el ícono de Blue y un saludo amigable. */
@Component({
  selector: 'app-whatsapp-fab',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fixed right-4 bottom-4 z-40 flex items-end gap-3 sm:right-6 sm:bottom-6">
      @if (bubble()) {
        <div
          class="relative mb-2 max-w-60 animate-pop rounded-2xl rounded-br-sm bg-white p-4 pr-9 text-sm font-semibold text-bt-ink shadow-lift"
          role="status"
        >
          ¡Hola! Soy Blue, ¿planeamos tu próximo viaje?
          <button
            type="button"
            (click)="bubble.set(false)"
            aria-label="Cerrar mensaje"
            class="absolute top-2 right-2 grid size-6 place-items-center rounded-full text-bt-ink/60 hover:bg-bt-mist"
          >
            <app-icon name="close" class="size-4" />
          </button>
        </div>
      }
      <a
        [href]="
          config.whatsappLink(
            '¡Hola! Soy cliente nuevo, quiero planear mi próximo viaje con Blue Travel.'
          )
        "
        target="_blank"
        rel="noopener"
        aria-label="Escribir a Blue por WhatsApp"
        class="relative grid size-16 place-items-center rounded-full bg-bt-blue shadow-lift ring-4 ring-white transition hover:scale-105"
      >
        <img src="/images/logo-icon-white.webp" alt="" width="375" height="261" class="w-9" />
        <span
          class="absolute -right-1 -bottom-1 grid size-7 place-items-center rounded-full bg-[#25d366] text-white ring-2 ring-white"
        >
          <app-icon name="whatsapp" class="size-4" />
        </span>
      </a>
    </div>
  `,
})
export class WhatsappFabComponent implements OnInit {
  protected readonly config = inject(SiteConfigService);
  protected readonly bubble = signal(false);

  ngOnInit(): void {
    // Aparece unos segundos después para no tapar el contenido al cargar.
    setTimeout(() => this.bubble.set(true), 4000);
  }
}
