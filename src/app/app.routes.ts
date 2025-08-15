import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'servicos', loadComponent: () => import('./pages/servicos/servicos.component').then(m => m.ServicosComponent) },
  { path: 'portfolio', loadComponent: () => import('./pages/portfolio/portfolio.component').then(m => m.PortfolioComponent) },
  { path: 'orcamento', loadComponent: () => import('./pages/orcamento/orcamento.component').then(m => m.OrcamentoComponent) },
  { path: 'contato', loadComponent: () => import('./pages/contato/contato.component').then(m => m.ContatoComponent) },
  { path: 'sobre', loadComponent: () => import('./pages/sobre/sobre.component').then(m => m.SobreComponent) },
  { path: '**', redirectTo: '' },
];
