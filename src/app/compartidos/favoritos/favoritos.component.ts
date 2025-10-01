import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FavoritosService } from '../../servicio/favoritos.service';
import { Producto } from '../../modelos/producto.model';
import { CarritoService } from '../../servicio/carrito.service';

import { Router} from '@angular/router';

@Component({
  selector: 'app-favoritos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './favoritos.component.html',
})

export class FavoritosComponent implements OnInit {
  productosEnFavoritos: { producto: Producto; cantidad: number }[] = [];

  constructor(private favoritosService: FavoritosService, private router: Router, private carritoService: CarritoService) { }

  ngOnInit(): void {
    this.favoritosService.favorito$.subscribe((productos) => {
      this.productosEnFavoritos = productos;
    });
  }

  eliminarProducto(productoId: number) {
    this.favoritosService.eliminarDeFavoritos(productoId);
  }
  vaciarFavoritos() {
    this.favoritosService.vaciarFavoritos();
  }
  // NUEVO MÉTODO: Agrega un producto favorito al carrito
  agregarAlCarritoDesdeFavoritos(producto: Producto): void{
    this.carritoService.agregarAlCarrito(producto);
    alert("Producto agregado al carrito");
  }
}