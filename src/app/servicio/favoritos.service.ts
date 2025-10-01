import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs'; // Asegúrate de importar Observable
import { Producto } from '../modelos/producto.model';

@Injectable({
  providedIn: 'root'
})
export class FavoritosService {
  // BehaviorSubject para mantener el estado de los favoritos.
  // Cada elemento es un objeto con el producto y su cantidad (útil si quieres que un favorito también tenga una "cantidad", aunque es menos común que en un carrito).
  private favoritosSubject = new BehaviorSubject<{ producto: Producto; cantidad: number }[]>([]);

  // Observable público para que los componentes puedan suscribirse a los cambios.
  favorito$: Observable<{ producto: Producto; cantidad: number }[]> = this.favoritosSubject.asObservable();
  carritoService: any;
  constructor() { }

  //Agrega un producto a la lista de favoritos.
  //Si el producto ya existe, incrementa su cantidad. Si no, lo añade con cantidad 1.
  agregarAFavoritos(producto: Producto): void {
    const productosActuales = this.favoritosSubject.getValue(); // Obtiene la lista actual de favoritos
    const indiceEncontrado = productosActuales.findIndex(p => p.producto.id === producto.id); // Busca si el producto ya está en la lista

    if (indiceEncontrado !== -1) {
      // Si el producto ya está, creamos una nueva lista con la cantidad actualizada
      const nuevosFavoritos = [...productosActuales]; // Copia la lista actual
      nuevosFavoritos[indiceEncontrado].cantidad++; // Incrementa la cantidad del producto existente
      this.favoritosSubject.next(nuevosFavoritos); // Emite la nueva lista
    } else {
      // Si el producto no está, lo añadimos con cantidad 1
      const nuevosFavoritos = [...productosActuales, { producto: producto, cantidad: 1 }]; // Añade el nuevo producto
      this.favoritosSubject.next(nuevosFavoritos); // Emite la nueva lista
    }
  }

  //Vacía completamente la lista de favoritos.
   
  vaciarFavoritos(): void {
    // Emitimos un arreglo vacío para limpiar los favoritos
    this.favoritosSubject.next([]);
  }

  //Elimina un producto específico de la lista de favoritos por su ID.
  eliminarDeFavoritos(productoId: number): void {
    // Filtramos la lista para excluir el producto con el ID dado
    const productosFiltrados = this.favoritosSubject.getValue().filter(item => item.producto.id !== productoId);
    this.favoritosSubject.next(productosFiltrados); // Emite la nueva lista sin el producto eliminado
  }

  // Este es el método que usa el CarritoService
  agregarAlCarritoDesdeFavoritos(producto: Producto): void {
    this.carritoService.agregarAlCarrito(producto); //Aquí se llama al CarritoService
    alert('Producto "' + producto.nombre + '" agregado al carrito!');
  }
}