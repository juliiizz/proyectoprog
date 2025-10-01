import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Producto } from '../../modelos/producto.model';
import { CarritoService } from '../../servicio/carrito.service';
import { FavoritosService } from '../../servicio/favoritos.service';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css'
})
export class ProductosComponent {
  //variable que almacena el texto que el usuario escribe para filtrar los productos
  textoFiltroActual: string = '';

  //Arreglo de productos basado en el modelo Producto
  Productos: Producto[] = [
    {
      id: 1,
      nombre: 'El Holocausto Rosa',
      descripcion: 'Ricard Huerta',
      precio: 40000,
      imagen: '/1.jpeg',
      disponibilidad: true
    },
    {
      id: 2,
      nombre: 'Poesía Erótica',
      descripcion: 'Rubén Darío',
      precio: 23000,
      imagen: '/2.png',
      disponibilidad: true
    },
    {
      id: 3,
      nombre: 'El Extranjero',
      descripcion: 'Albert Camus',
      precio: 15000,
      imagen: '/3.png',
      disponibilidad: true
    },
    {
      id: 4,
      nombre: 'Rebelión en la Granja',
      descripcion: 'George Orwell',
      precio: 10000,
      imagen: '/4.jpg',
      disponibilidad: true
    },
    {
      id: 5,
      nombre: '1984',
      descripcion: 'George Orwell',
      precio: 50000,
      imagen: '/5.png',
      disponibilidad: true
    },
    {
      id: 6,
      nombre: 'Un Mundo Feliz',
      descripcion: 'Aldous Huxley',
      precio: 100000,
      imagen: '/6.png',
      disponibilidad: true
    },
    {
      id: 7,
      nombre: 'Al Final Mueren los Dos',
      descripcion: 'Adam Silvera',
      precio: 15000,
      imagen: '/7.webp',
      disponibilidad: true
    },
    {
      id: 8,
      nombre: 'Los Peligros de Fumar en la Cama',
      descripcion: 'Mariana Enríquez',
      precio: 15000,
      imagen: '8.webp',
      disponibilidad: true
    },
    {
      id: 9,
      nombre: 'Crimen y Castigo',
      descripcion: 'Fiódor Dostoyevski',
      precio: 54000,
      imagen: '9.jpg',
      disponibilidad: true
    },
  ];

  //Arreglo que contiene los productos que se muestran tras aplicar el filtro 
  //Inicialmente contiene todos
  ProductosFiltrados: Producto[] = [...this.Productos];

  //constructor con inyección de servicios para carrito y favoritos 
  constructor(
    private carritoService: CarritoService, //Servicio para gestionar el carrito de compras
    private favoritosService: FavoritosService //Servicio para gestionar favoritos
  ) { }


  //Método para filtrar productos segun el texto que el usuario escribe en el filtro
  buscar() {
    //Pasa el textp del filtro a minúsculas y elmina espacios al principio y al final
    const filtro = this.textoFiltroActual.toLowerCase().trim();

    if (!filtro) {
      //Si el filtro está vacío, muestra todos los productos
      this.ProductosFiltrados = [...this.Productos];
    } else {
      //Si hay texto, filtra los productos cuyo nombre o descripcion contengan el texto del filtro
      this.ProductosFiltrados = this.Productos.filter(p => p.nombre.toLowerCase().includes(filtro) || p.descripcion.toLowerCase().includes(filtro));
    }
  }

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

  //Metodo para limpiar el filtro y mostrar nuevamente todos los productos
  limpiarFiltro(){
    this.textoFiltroActual='';  //Limpia el texto del filtro
    this.buscar(); //Actualiza la lista para mostrar todos los productos
  }
}