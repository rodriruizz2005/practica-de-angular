import { Injectable } from '@angular/core';
export interface Inscripcion {
  dni: string;
  precio: number;
  precioFinal: number;
  categoria: string;
  fechaInscripcion: Date;
  email: string;
  curso: string;
}
@Injectable({
  providedIn: 'root',
})
export class InscripcionService {
  private listaInscripciones: Inscripcion[] = [];

  constructor() {}

  // CREATE
  registrar(nueva: Inscripcion) {
    this.listaInscripciones.push(nueva);
  }

  // READ
  getInscripciones(): Inscripcion[] {
    return this.listaInscripciones;
  }

  // UPDATE
  actualizar(dni: string, actualizada: Inscripcion) {
    const index = this.listaInscripciones.findIndex((ins) => ins.dni === dni);
    if (index !== -1) {
      this.listaInscripciones[index] = actualizada;
    }
  }

  // DELETE
  eliminar(dni: string) {
    this.listaInscripciones = this.listaInscripciones.filter((ins) => ins.dni !== dni);
  }

  getResumen() {
    const resumen = { estudiante: 0, egresado: 0, particular: 0, total: 0 };
    this.listaInscripciones.forEach((ins) => {
      if (ins.categoria === '1') resumen.estudiante++;
      if (ins.categoria === '2') resumen.egresado++;
      if (ins.categoria === '3') resumen.particular++;
      resumen.total += ins.precioFinal;
    });
    return resumen;
  }
}
