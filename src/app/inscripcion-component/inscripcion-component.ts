import { Component } from '@angular/core';
import { Inscripcion, InscripcionService } from '../service/inscripcion-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-inscripcion-component',
  imports: [CommonModule, FormsModule],
  templateUrl: './inscripcion-component.html',
  styleUrl: './inscripcion-component.css',
})
export class InscripcionComponent {
  nuevaInsc: Inscripcion = {
    dni: '',
    precio: 0,
    precioFinal: 0,
    categoria: '',
    fechaInscripcion: new Date(),
    email: '',
    curso: '',
  };

  lista: Inscripcion[] = [];

  constructor(private service: InscripcionService) {
    this.lista = this.service.getInscripciones();
  }

  calcularTotal() {
    let descuento = 0;
    if (this.nuevaInsc.categoria === '1')
      descuento = 0.35; // Estudiante
    else if (this.nuevaInsc.categoria === '2') descuento = 0.5; // Egresado

    this.nuevaInsc.precioFinal = this.nuevaInsc.precio * (1 - descuento);
  }

  get resumen() {
    return this.service.getResumen();
  }

  limpiarFormulario() {
    this.nuevaInsc = {
      dni: '',
      precio: 0,
      precioFinal: 0,
      categoria: '',
      fechaInscripcion: new Date(),
      email: '',
      curso: '',
    };
  }
  editando: boolean = false;

  // Método para DELETE
  borrar(dni: string) {
    this.service.eliminar(dni);
    this.lista = this.service.getInscripciones(); // Refrescar lista
  }

  // Método para preparar el UPDATE
  prepararEdicion(item: Inscripcion) {
    this.nuevaInsc = { ...item }; // Clonamos el objeto para el formulario
    this.editando = true;
  }

  // Modificamos el método registrar para que detecte si es edición
  registrar() {
    if (this.nuevaInsc.dni && this.nuevaInsc.precio > 0) {
      if (this.editando) {
        this.service.actualizar(this.nuevaInsc.dni, { ...this.nuevaInsc });
        this.editando = false;
      } else {
        this.nuevaInsc.fechaInscripcion = new Date();
        this.service.registrar({ ...this.nuevaInsc });
      }
      this.lista = this.service.getInscripciones();
      this.limpiarFormulario();
    }
  }

  cancelarEdicion() {
    this.editando = false;
    this.limpiarFormulario();
  }
}
