// contato.component.ts
import { Component } from '@angular/core';
@Component({
  standalone: true,
  template: `
  <section class="container py-5">
    <h1 class="h2 mb-3">Contato</h1>
    <p>Fale direto no WhatsApp:</p>
    <a class="btn btn-success" href="https://wa.me/5511994976489" target="_blank">
      <i class="fab fa-whatsapp me-1"></i>(11) 99497-6489
    </a>
    <p class="mt-4 text-muted">Adicionaremos e-mail e formulário simples se desejar.</p>
  </section>`
})
export class ContatoComponent {}
