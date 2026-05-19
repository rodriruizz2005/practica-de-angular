import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-punto2-component',
  imports: [CommonModule, FormsModule],
  templateUrl: './punto2-component.html',
  styleUrl: './punto2-component.css',
})
export class Punto2Component {
  productos = [
    {
      nombre: 'Notebook Asus',
      descripcion: '40GB, 15"',
      precio: 45.5,
      descuentoInput: 0,
      img: '/img/asus.jfif',
    },
    {
      nombre: 'Monitor LG',
      descripcion: '14 pulgadas',
      precio: 99,
      descuentoInput: 0,
      img: '/img/lg.webp',
    },
  ];

  carrito: any[] = [];

  getPrecioFinal(producto: any): number {
    const descuento = Number(producto.descuentoInput) || 0;
    if (descuento > 0) {
      const descFiltrado = Math.min(Math.max(descuento, 0), 100);
      return producto.precio * (1 - descFiltrado / 100);
    }
    return producto.precio;
  }

  agregarAlCarrito(producto: any) {
    // Buscamos si ya existe en el carrito
    const item = this.carrito.find((i) => i.nombre === producto.nombre);
    const precioConDescuento = this.getPrecioFinal(producto);
    const descuentoAplicado = Number(producto.descuentoInput) || 0;

    if (item) {
      item.cantidad++;
      item.precioFinal = precioConDescuento;
      item.descuento = descuentoAplicado;
    } else {
      this.carrito.push({
        ...producto,
        precioFinal: precioConDescuento,
        descuento: descuentoAplicado,
        cantidad: 1,
      });
    }
  }

  incrementar(item: any) {
    item.cantidad++;
  }

  decrementar(item: any) {
    if (item.cantidad > 1) {
      item.cantidad--;
    } else {
      this.carrito = this.carrito.filter((i) => i !== item);
    }
  }

  get total() {
    return this.carrito.reduce((sum, item) => sum + item.precioFinal * item.cantidad, 0);
  }
}

  


