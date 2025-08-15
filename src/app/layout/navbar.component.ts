import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
  <nav class="navbar navbar-expand-lg bg-light fixed-top border-bottom">
    <div class="container">
      <a class="navbar-brand fw-bold" routerLink="/">
        <i class="fa-solid fa-bolt me-2"></i>PotterBox
      </a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div id="nav" class="collapse navbar-collapse">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item"><a routerLink="/servicos" routerLinkActive="active" class="nav-link">Serviços</a></li>
          <li class="nav-item"><a routerLink="/portfolio" routerLinkActive="active" class="nav-link">Portfólio</a></li>
          <li class="nav-item"><a routerLink="/sobre" routerLinkActive="active" class="nav-link">Sobre</a></li>
          <li class="nav-item"><a routerLink="/contato" routerLinkActive="active" class="nav-link">Contato</a></li>
          <li class="nav-item ms-lg-2">
            <a routerLink="/orcamento" class="btn btn-primary">Pedir Orçamento</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
  `,
})
export class NavbarComponent {}
