import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './layout/navbar.component';
import { FooterComponent } from './layout/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  template: `
    <app-navbar />
    <main class="pt-5" style="margin-top:70px">
      <router-outlet />
    </main>
    <app-footer />
    <a class="btn btn-success position-fixed" style="bottom:16px; right:16px"
       href="https://wa.me/5511994976489" target="_blank">
      <i class="fab fa-whatsapp me-1"></i> Falar no WhatsApp
    </a>
  `,
})
export class AppComponent {}
