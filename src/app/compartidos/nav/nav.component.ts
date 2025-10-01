import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CarritoService } from '../../servicio/carrito.service';
import { FavoritosService } from '../../servicio/favoritos.service';

@Component({
  selector: 'app-nav',
  imports: [CommonModule, RouterModule],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css',
  standalone: true,

})
export class NavComponent implements OnInit {
  //Indica si el modo oscuro está activado o no
  modoOscuroActivado= false; // Variable para el modo oscuro


  // Variable para la cantidad de productos
  cantidadProductosCarrito: number = 0;
  cantidadProductosFavoritos: number = 0;

  // En el constructor, inyectamos AMBOS servicios que vamos a necesitar.
  constructor(
    private carritoService: CarritoService  ) { }

  // ngOnInit se ejecuta una sola vez al iniciar el componente.
  ngOnInit(): void {
    //Nos suscribimos al observable del CARRITO
    this.carritoService.carrito$.subscribe({
      next: (productos) => {
        // Actualizamos la cantidad de productos del carrito
        this.cantidadProductosCarrito = productos.reduce((total, item) => total + item.cantidad, 0);
      },
      error: (err) => {
        console.error("Error al obtener los productos del carrito", err);
        this.cantidadProductosCarrito = 0;
      }
    });

    //Al iniciar, recuperamos el localStorage si el usuario ya habia activado el modo oscuro antes
    if(typeof window !== 'undefined' && window.localStorage) {
      this.modoOscuroActivado = localStorage.getItem('modoOscuro') === 'true';
    }

    //Aplicamos el modo oscuro/claro según el valor recuperado
    this.aplicarModoOscuro();
  }

  //Método que se ejecuta al hacer click en el botón de modo claro/oscuro
  alternarModoOscuro(){
    //Cambiamos el valor al opuesto
    this.modoOscuroActivado=!this.modoOscuroActivado;

    //Guardamos el nuevo valor en localStorage si estamos en el navegador
    if(typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('modoOscuro', String(this.modoOscuroActivado));
    }

    //Aplicamos el modo correspondiente (agregando o quitando la clase)
    this.aplicarModoOscuro();
  }
  //Metodo privado que aplica o quita el modo oscuro segun el valor de "modoOscuroActivado"
  private aplicarModoOscuro(){
    //Verificar que estemos en un entorno donde existe "document" (es decir, en el navegador)
    if(typeof document!=='undefined'){

      //Si el modo oscuro esta activado 
      if(this.modoOscuroActivado){
      //agregamos la clase "dark-mode" al body del documento
      //esto hace que se apliquen todos los estilos definidos en css para el modo oscuro
      document.body.classList.add('dark-mode');
      } else{
        //si el modo oscuro NO está activado, quitamos la clase "dark-mode" del body
        //Asi vuelve al modo claro
        document.body.classList.remove('dark-mode');
      }
    }
  }

  // Método que se ejecuta cuando el usuario hace click en el icono del carrito
  onCarritoClick() {
    console.log("Carrito clicked");
  }

  // Método que se ejecuta cuando el usuario hace click en el icono de favorito
  onFavoritoClick() {
    console.log("Favorito clicked");
  }
}