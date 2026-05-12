import { Routes } from '@angular/router';
import { Punto1Component } from './punto1-component/punto1-component';
import { Punto2Component } from './punto2-component/punto2-component';
import { Punto3Component } from './punto3-component/punto3-component';
import { InscripcionComponent } from './inscripcion-component/inscripcion-component';

export const routes: Routes = [
  { path: 'punto1', component: Punto1Component },
  { path: 'punto2', component: Punto2Component },
  { path: 'punto3', component: Punto3Component },
  { path: 'parte2', component: InscripcionComponent },
  { path: '', redirectTo: '/punto1', pathMatch: 'full' },
];
