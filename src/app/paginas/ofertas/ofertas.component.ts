import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Producto } from '../../modelos/producto.model';
import { CarritoService } from '../../servicio/carrito.service';
import { FavoritosService } from '../../servicio/favoritos.service';

@Component({
  selector: 'app-ofertas',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './ofertas.component.html',
  styleUrl: './ofertas.component.css'
})
export class OfertasComponent {
  ofertas: Producto[]=[
    {
      id: 1001,
      nombre: 'Almendra',
      descripcion: 'Won-pyung Sohn',
      precio: 10500,
      imagen: '/oferta1.png',
      disponibilidad: true
    },
    {
      id: 1002,
      nombre: 'Jean Negro con Detalles',
      descripcion: 'Precio Anterior: $20000',
      precio: 15000,
      imagen: '/oferta2.png',
      disponibilidad: true
    },
    {
      id: 1003,
      nombre: 'Campera Negra Boxy Fit',
      descripcion: 'Precio Anterior: $17000',
      precio: 10000,
      imagen: '/oferta3.jpg',
      disponibilidad: true
    },
    {
      id: 1004,
      nombre: 'Blusa Blanca de Satén Plisada',
      descripcion: 'Precio Anterior: $15000',
      precio: 7000,
      imagen: '/oferta4.jpg',
      disponibilidad: true
    },
    {
      id: 1005,
      nombre: 'Bermuda de Jean con Diseño Desgastado',
      descripcion: 'Precio Anterior: $45000',
      precio: 30000,
      imagen: '/oferta5.jpg',
      disponibilidad: true
    },
    {
      id: 1006,
      nombre: 'Buzo Blanco con Capucha de Pelo',
      descripcion: 'Precio Anterior: $25000',
      precio: 15000,
      imagen: '/oferta6.jpg',
      disponibilidad: true
    },
  ];
  //constructor donde inyectamos el servicio del carrito
    constructor(
      private carritoService: CarritoService,
      private favoritosService: FavoritosService
    ) { }
  
    //mètodo para agregar un producto al carrito
    agregar(producto: Producto) {
      //llama al mètodo del servicio para agregar el producto al carrito 
      this.carritoService.agregarAlCarrito(producto);
  
      //muestra un mensaje de confirmacion al usuario
      alert("Producto agregado al carrito");
    }
  
    // Método para agregar un producto a favoritos
    agregarAFavoritos(producto: Producto): void {
      this.favoritosService.agregarAFavoritos(producto);
      // De igual manera, considera un servicio de notificación para una mejor UX.
      alert("Producto agregado a favoritos");
    }
  }


