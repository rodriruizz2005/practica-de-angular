import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-punto2-component',
  imports: [CommonModule],
  templateUrl: './punto2-component.html',
  styleUrl: './punto2-component.css',
})
export class Punto2Component {
  productos = [
    { nombre: 'Notebook Asus', descripcion: '40GB, 15"', precio: 45.5, img: '/img/asus.jfif' },
    { nombre: 'Monitor LG', descripcion: '14 pulgadas', precio: 99, img: '/img/lg.webp' },
  ];
  // Estructura para el carrito
  carrito: any[] = [];

  agregarAlCarrito(producto: any) {
    // Buscamos si el producto ya está en el carrito
    const item = this.carrito.find((i) => i.nombre === producto.nombre);

    if (item) {
      item.cantidad++;
    } else {
      // Si es nuevo, lo agregamos con cantidad 1
      this.carrito.push({ ...producto, cantidad: 1 });
    }
  }

  incrementar(item: any) {
    item.cantidad++;
  }

  decrementar(item: any) {
    if (item.cantidad > 1) {
      item.cantidad--;
    } else {
      // Si llega a 0, podrías eliminarlo o dejarlo en 1 según prefieras
      this.carrito = this.carrito.filter((i) => i !== item);
    }
  }

  get total() {
    return this.carrito.reduce((sum, item) => sum + item.precio * item.cantidad, 0);
  }
}
