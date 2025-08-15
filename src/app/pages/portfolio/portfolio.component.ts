import { Component} from '@angular/core';
import {CommonModule} from '@angular/common'
@Component({
  standalone: true,
  imports: [CommonModule],
  template: `
  <section class="container py-5">
    <h1 class="h2 mb-4">Portfólio</h1>
    <div class="row g-3">
      <div class="col-6 col-md-4" *ngFor="let n of [1,2,3,4,5,6,7,8,9,10,11,12]">
        <img class="img-fluid rounded" src="https://placehold.co/800x600?text=Projeto+{{n}}" alt="Projeto {{n}}">
      </div>
    </div>
  </section>`,
})
export class PortfolioComponent {}
