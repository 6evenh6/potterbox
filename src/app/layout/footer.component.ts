import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
  <footer class="py-5 mt-5 border-top bg-light">
    <div class="container d-flex flex-wrap justify-content-between align-items-center">
      <span>© {{year}} PotterBox Impressão 3D</span>
      <div class="d-flex gap-3">
        <a class="text-dark" href="https://wa.me/5511994976489" target="_blank" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
        <!-- adicionar Instagram quando tiver -->
      </div>
    </div>
  </footer>`,
})
export class FooterComponent {
  year = new Date().getFullYear();
}
