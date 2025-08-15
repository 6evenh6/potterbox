import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

type Card = { icon:string; title:string; text:string; };

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [RouterLink],
  template: `
  <!-- HERO -->
  <section class="py-5 text-center">
    <div class="container">
      <h1 class="display-5 fw-bold">PotterBox Impressão 3D</h1>
      <p class="lead mb-4">Da ideia ao objeto: prototipagem e peças personalizadas com acabamento caprichado.</p>
      <a routerLink="/orcamento" class="btn btn-primary btn-lg me-2">Pedir orçamento</a>
      <a href="https://wa.me/5511994976489" target="_blank" class="btn btn-outline-dark btn-lg">
        <i class="fab fa-whatsapp me-1"></i>WhatsApp
      </a>
    </div>
  </section>

  <!-- CARDS DE SERVIÇOS (9) -->
  <section class="py-4">
    <div class="container">
      <h2 class="h3 mb-4">Serviços</h2>
      <div class="row g-4">
        <div class="col-12 col-sm-6 col-lg-4" *ngFor="let c of cards">
          <div class="card h-100">
            <img src="https://placehold.co/600x400?text=Serviço" class="card-img-top" alt="placeholder serviço">
            <div class="card-body">
              <h3 class="h5 card-title"><i class="{{c.icon}} me-2"></i>{{c.title}}</h3>
              <p class="card-text">{{c.text}}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CARROSSEL PLACEHOLDER -->
  <section class="py-5 bg-light">
    <div class="container">
      <h2 class="h3 mb-4">Trabalhos recentes</h2>
      <div class="d-flex gap-3 overflow-auto">
        <img *ngFor="let n of [1,2,3,4,5,6]" src="https://placehold.co/480x320?text=Print+{{n}}" 
             class="rounded" alt="placeholder {{n}}">
      </div>
    </div>
  </section>

  <!-- DEPOIMENTOS -->
  <section class="py-5">
    <div class="container">
      <h2 class="h3 mb-4">O que dizem</h2>
      <div class="row g-4">
        <div class="col-md-4" *ngFor="let t of testimonials">
          <div class="card h-100">
            <div class="card-body">
              <p class="mb-3">“{{t.text}}”</p>
              <span class="fw-semibold">{{t.name}}</span><br>
              <small class="text-muted">{{t.role}}</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- DESTAQUES TÉCNICOS -->
  <section class="py-5 bg-light">
    <div class="container">
      <h2 class="h3 mb-4">Especificações</h2>
      <ul class="list-unstyled row g-3">
        <li class="col-md-3"><i class="fa-solid fa-layer-group me-2"></i>Camada: 0,08–0,28mm</li>
        <li class="col-md-3"><i class="fa-solid fa-ruler-combined me-2"></i>Dimensões: *defina o volume útil*</li>
        <li class="col-md-3"><i class="fa-solid fa-flask me-2"></i>Materiais: PLA, PETG, ABS</li>
        <li class="col-md-3"><i class="fa-regular fa-clock me-2"></i>Prazos combinados por projeto</li>
      </ul>
    </div>
  </section>
  `,
})
export class HomeComponent {
  cards: Card[] = [
    { icon:'fa-solid fa-cubes', title:'Prototipagem Funcional', text:'Testes rápidos para validar ideias.'},
    { icon:'fa-solid fa-screwdriver-wrench', title:'Peças Sob Medida', text:'Partes únicas para sua necessidade.'},
    { icon:'fa-solid fa-rotate', title:'Peças de Reposição', text:'Reposição personalizada para uso diário.'},
    { icon:'fa-solid fa-hat-wizard', title:'Miniaturas & Props', text:'Detalhes para hobby, cena e vitrine.'},
    { icon:'fa-solid fa-wand-sparkles', title:'Cosplay & Acessórios', text:'Itens sob medida para eventos.'},
    { icon:'fa-solid fa-house', title:'Decoração & Utilidades', text:'Objetos úteis e decorativos.'},
    { icon:'fa-solid fa-grip', title:'Suportes Personalizados', text:'Suportes e organizadores práticos.'},
    { icon:'fa-solid fa-drafting-compass', title:'Modelagem 3D sob Demanda', text:'Do esboço ao STL.'},
    { icon:'fa-solid fa-comments', title:'Consultoria de Viabilidade', text:'Ajustes de custo, material e tempo.'},
  ];

  testimonials = [
    { text:'Chegou no prazo e com ótimo acabamento.', name:'Larissa', role:'Arquitetura' },
    { text:'Perfeito para meu TCC, revisei o protótipo.', name:'Gustavo', role:'Engenharia' },
    { text:'Peça sob medida salvou meu projeto.', name:'Patrícia', role:'Designer' },
  ];
}
