import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NavbarComponent } from './components/navbar.component';
import { HeroComponent } from './components/hero.component';
import { ServicesComponent } from './components/services.component';
import { PackagesComponent } from './components/packages.component';
import { FinancingComponent } from './components/financing.component';
import { AboutComponent } from './components/about.component';
import { ContactComponent } from './components/contact.component';
import { FooterComponent } from './components/footer.component';
import { WhatsappFabComponent } from './components/whatsapp-fab.component';

@Component({
  selector: 'app-root',
  imports: [
    NavbarComponent,
    HeroComponent,
    ServicesComponent,
    PackagesComponent,
    FinancingComponent,
    AboutComponent,
    ContactComponent,
    FooterComponent,
    WhatsappFabComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      href="#contenido"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-bt-gold focus:px-4 focus:py-2 focus:font-bold"
      >Saltar al contenido</a
    >
    <app-navbar />
    <main id="contenido">
      <app-hero />
      <app-services />
      <app-packages />
      <app-financing />
      <app-about />
      <app-contact />
    </main>
    <app-footer />
    <app-whatsapp-fab />
  `,
})
export class App {}
