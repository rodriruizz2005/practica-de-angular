import { Component } from '@angular/core';

@Component({
  selector: 'app-punto1-component',
  imports: [],
  templateUrl: './punto1-component.html',
  styleUrl: './punto1-component.css',
})
export class Punto1Component {
  eventos = [
    { nombre: 'Taller de Yoga', descripcion: 'Relajación total', img: '/img/yoga.webp' },
    { nombre: 'Curso Angular', descripcion: 'Aprendiendo componentes', img: '/img/Angular.png' },
  ];
  indice: number = 0;

  siguiente() {
    if (this.indice < this.eventos.length - 1) this.indice++;
  }

  anterior() {
    if (this.indice > 0) this.indice--;
  }
}
