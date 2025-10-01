import { Component } from '@angular/core';
import { Producto } from '../../modelos/producto.model';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CarritoService } from '../../servicio/carrito.service';
import { FavoritosService } from '../../servicio/favoritos.service';

@Component({
  selector: 'app-inicio',
  imports: [CommonModule],
  standalone: true,

  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent {
  inicio: Producto[]=[
      {
        id: 100,
        nombre: 'Desfibrilador',
        descripcion: 'Precio Anterior: $30,000.00',
        precio: 15000,
        imagen: '/inicio1.png',
        disponibilidad: true
      },
      {
        id: 101,
        nombre: 'Historias de Cronopios y de Fama',
        descripcion: 'Precio Anterior: $15,000.00',
        precio: 7500,
        imagen: '/inicio2.jpg',
        disponibilidad: true
      },
      {
        id: 102,
        nombre: 'Kim Ji-young nacida en 1982',
        descripcion: 'Precio Anterior: $20,000.00',
        precio: 10000,
        imagen: '/inicio3.jpg',
        disponibilidad: true
      }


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
