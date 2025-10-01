// Importa el decorador Injectable de Angular, permite que la clase sea utilizada como un servicio inyectable.
import { Injectable } from '@angular/core';

// BehaviorSubject de RxJS, una clase que permite manejar un flujo de datos reactivo con un valor inicial.
import { BehaviorSubject } from 'rxjs';

// Importa la interfaz Producto, que define la estructura de un producto en el modelo de datos.
import { Producto } from '../modelos/producto.model';

@Injectable({
  providedIn: 'root' // Indica que este servicio estará disponible en toda la aplicación (nivel raíz).
})
// Define la clase CarritoService, que encapsula la lógica para gestionar el carrito de compras.
export class CarritoService {
  // Define un BehaviorSubject que mantiene el estado del carrito como un arreglo de objetos.
  // Cada objeto contiene un producto y su cantidad asociada.
  private carritoSubject = new BehaviorSubject<{ producto: Producto; cantidad: number }[]>([]);
  
  // Expone el BehaviorSubject como un Observable para que otros componentes puedan suscribirse
  // y reaccionar a los cambios en el estado del carrito.
  carrito$ = this.carritoSubject.asObservable();

  // Método público para agregar un producto al carrito.
  agregarAlCarrito(producto: Producto) {
    // Obtiene el estado actual del carrito (un arreglo de productos con sus cantidades).
    const productos = this.carritoSubject.getValue();
    
    // Busca si el producto ya existe en el carrito comparando los IDs.
    const encontrado = productos.find(p => p.producto.id === producto.id);

    if (encontrado) {
      // Si el producto ya existe, incrementa su cantidad en 1.
      encontrado.cantidad++;
      // Emite una nueva copia del estado del carrito para notificar a los suscriptores.
      this.carritoSubject.next([...productos]);
    } else {
      // Si el producto no existe en el carrito, lo agrega con una cantidad inicial de 1.
      this.carritoSubject.next([...productos, { producto, cantidad: 1 }]);
    }
  }

  // Método público para eliminar un producto del carrito utilizando su ID.
  eliminarDelCarrito(productoId: number) {
    // Filtra el estado actual del carrito para excluir el producto con el ID especificado.
    const productos = this.carritoSubject.getValue().filter(p => p.producto.id !== productoId);
    // Emite el nuevo estado del carrito sin el producto eliminado.
    this.carritoSubject.next(productos);
  }

  // Método público para vaciar completamente el carrito.
  vaciarCarrito() {
    // Emite un arreglo vacío como nuevo estado del carrito.
    this.carritoSubject.next([]);
  }

  // Método público para actualizar la cantidad de un producto específico en el carrito.
  actualizarCantidad(productoId: number, nuevaCantidad: number) {
    // Recorre el estado actual del carrito y actualiza la cantidad del producto con el ID especificado.
    const productos = this.carritoSubject.getValue().map(item => {
      if (item.producto.id === productoId) {
        // Retorna una copia del objeto con la cantidad actualizada.
        return { ...item, cantidad: nuevaCantidad };
      }
      // Retorna el objeto sin cambios si no coincide el ID.
      return item;
    });

    // Emite el nuevo estado del carrito con las cantidades actualizadas.
    this.carritoSubject.next(productos);
  }

  // Método público para obtener el estado actual del carrito como un arreglo de productos con sus cantidades.
  obtenerProductos(): { producto: Producto; cantidad: number }[] {
    // Retorna el valor actual del BehaviorSubject.
    return this.carritoSubject.getValue();
  }

  // Método público para calcular el total a pagar en el carrito.
  obtenerTotal(): number {
    // Obtiene el estado actual del carrito.
    const productos = this.carritoSubject.getValue();
    // Calcula el total sumando el precio de cada producto multiplicado por su cantidad.
    return productos.reduce((total, item) => total + item.producto.precio * item.cantidad, 0);
  }
}