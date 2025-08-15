import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  template: `
  <section class="container py-5">
    <h1 class="h2 mb-4">Pedir orçamento</h1>

    <form [formGroup]="f" (ngSubmit)="submit()" novalidate class="row g-3">
      <div class="col-md-6">
        <label class="form-label">Nome</label>
        <input class="form-control" formControlName="nome" required>
      </div>

      <div class="col-md-6">
        <label class="form-label">E-mail</label>
        <input type="email" class="form-control" formControlName="email" required>
      </div>

      <div class="col-md-6">
        <label class="form-label">WhatsApp</label>
        <input class="form-control" formControlName="whats" placeholder="(11) 9 9999-9999">
      </div>

      <div class="col-md-6">
        <label class="form-label">Tipo de projeto</label>
        <select class="form-select" formControlName="tipo">
          <option>Faculdade</option><option>Engenharia</option>
          <option>Cosplay</option><option>Decoração</option><option>Outros</option>
        </select>
      </div>

      <div class="col-md-4">
        <label class="form-label">Material</label>
        <select class="form-select" formControlName="material">
          <option>PLA</option><option>PETG</option><option>ABS</option>
        </select>
      </div>

      <div class="col-md-4">
        <label class="form-label">Cor desejada</label>
        <input class="form-control" formControlName="cor">
      </div>

      <div class="col-md-4">
        <label class="form-label">Resistência</label>
        <select class="form-select" formControlName="resistencia">
          <option>Baixa</option><option>Média</option><option>Alta</option>
        </select>
      </div>

      <div class="col-md-6">
        <label class="form-label">Dimensões aproximadas (L x A x P)</label>
        <input class="form-control" formControlName="dimensoes" placeholder="ex.: 120 x 80 x 60 mm">
      </div>

      <div class="col-md-6">
        <label class="form-label">Prazo desejado</label>
        <input type="date" class="form-control" formControlName="prazo">
      </div>

      <div class="col-12">
        <label class="form-label">Arquivo (STL/OBJ/3MF) — até 50MB</label>
        <input type="file" class="form-control" (change)="onFile($event)">
      </div>

      <div class="col-12">
        <label class="form-label">Observações</label>
        <textarea class="form-control" formControlName="obs" rows="4"></textarea>
      </div>

      <div class="col-12">
        <button class="btn btn-primary" [disabled]="f.invalid">Enviar orçamento</button>
        <a class="btn btn-outline-dark ms-2" href="https://wa.me/5511994976489" target="_blank">
          <i class="fab fa-whatsapp me-1"></i>Enviar pelo WhatsApp
        </a>
      </div>
    </form>

    <div *ngIf="sent" class="alert alert-success mt-4">
      Recebemos seu pedido! Vamos responder em até 4 horas úteis.
    </div>
  </section>
  `
})
export class OrcamentoComponent {
  f!: FormGroup;
  file?: File;
  sent = false;

  constructor(private fb: FormBuilder) {
    this.f = this.fb.group({
      nome: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      whats: [''],
      tipo: ['Faculdade', Validators.required],
      material: ['PLA', Validators.required],
      cor: [''],
      resistencia: ['Média', Validators.required],
      dimensoes: [''],
      prazo: [''],
      obs: [''],
    });
  }

  onFile(e: any){ this.file = e.target.files?.[0]; }
  submit(){
    if (this.f.invalid) return;
    console.log(this.f.value, this.file);
    this.sent = true;
    this.f.reset({ tipo:'Faculdade', material:'PLA', resistencia:'Média' });
  }
}
