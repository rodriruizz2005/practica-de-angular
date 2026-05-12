import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-punto3-component',
  imports: [CommonModule],
  templateUrl: './punto3-component.html',
  styleUrl: './punto3-component.css',
})
export class Punto3Component {
  // Configuración inicial [cite: 41]
  imagenesReales = ['🍎', '🍌', '🍇', '🍒', '🍓', '🍍'];
  tablero: any[] = [];
  intentosRestantes: number = 0;
  cartasSeleccionadas: any[] = [];

  juegoIniciado = false;
  habilitadoParaVoltear = false; // Controlado por el botón "INTENTAR"

  constructor() {
    this.prepararTablero();
  }

  prepararTablero() {
    // Crear 6 parejas (12 elementos) [cite: 41]
    let cartas = [...this.imagenesReales, ...this.imagenesReales];
    // Mezclar aleatoriamente [cite: 41]
    cartas = cartas.sort(() => Math.random() - 0.5);

    this.tablero = cartas.map((img, index) => ({
      id: index,
      valor: img,
      visible: false,
      descubierta: false,
    }));
  }

  iniciarJuego() {
    this.intentosRestantes = 5; // Puedes definir los XX intentos aquí
    this.juegoIniciado = true;
    this.habilitadoParaVoltear = false;
  }

  reiniciar() {
    this.prepararTablero();
    this.iniciarJuego();
  }

  habilitarIntento() {
    if (this.intentosRestantes > 0 && this.juegoIniciado) {
      this.habilitadoParaVoltear = true;
      this.cartasSeleccionadas = [];
    }
  }

  voltearCarta(carta: any) {
    // No hacer nada si ya está descubierta, si ya se volteó o si no se presionó "INTENTAR"
    if (
      !this.habilitadoParaVoltear ||
      carta.visible ||
      carta.descubierta ||
      this.cartasSeleccionadas.length >= 2
    ) {
      return;
    }

    carta.visible = true;
    this.cartasSeleccionadas.push(carta);

    if (this.cartasSeleccionadas.length === 2) {
      this.verificarPareja();
    }
  }

  verificarPareja() {
    const [c1, c2] = this.cartasSeleccionadas;
    this.habilitadoParaVoltear = false; // Se bloquea hasta el próximo "INTENTAR"

    if (c1.valor === c2.valor) {
      // Coincidencia [cite: 44]
      c1.descubierta = true;
      c2.descubierta = true;
      this.verificarVictoria();
    } else {
      // Fallo: se tapan tras un breve delay y resta intento
      setTimeout(() => {
        c1.visible = false;
        c2.visible = false;
      }, 1000);
      this.intentosRestantes--;
      this.verificarVictoria();
    }
  }

  verificarVictoria() {
    const todasDescubiertas = this.tablero.every((c) => c.descubierta);
    if (todasDescubiertas) {
      alert('¡Victoria! Has descubierto todo el tablero.');
      this.juegoIniciado = false;
    } else if (this.intentosRestantes <= 0) {
      alert('Juego terminado. Te quedaste sin intentos.');
      this.juegoIniciado = false;
    }
  }
}
