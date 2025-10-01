// Importa la interfaz Routes de Angular Router, que define la estructura de las rutas de la aplicación.
import { Routes } from '@angular/router';

// Importa los componentes que se utilizarán como destinos en las rutas.
import { InicioComponent } from './paginas/inicio/inicio.component';
import { ProductosComponent } from './paginas/productos/productos.component';
import { OfertasComponent } from './paginas/ofertas/ofertas.component';
import { ContactoComponent } from './paginas/contacto/contacto.component';
import { CarritoComponent } from './compartidos/carrito/carrito.component';
import { CompraComponent } from './paginas/compra/compra.component';
import { FavoritosComponent } from './compartidos/favoritos/favoritos.component';
import { LoginComponent } from './auth/login/login.component';
import { RegistroComponent } from './auth/registro/registro.component';

// Define las rutas de la aplicación como un arreglo de objetos que implementan la interfaz Routes.
export const routes: Routes = [
    // Ruta para la página de inicio. Se asocia al componente InicioComponent.
    { path: 'inicio', component: InicioComponent },

    { path: 'productos', component: ProductosComponent },

    { path: 'ofertas', component: OfertasComponent },

    { path: 'contacto', component: ContactoComponent },

    { path: 'carrito', component: CarritoComponent },

    { path: 'compra', component: CompraComponent },

    { path: 'favoritos', component: FavoritosComponent },

    { path: 'login', component: LoginComponent },
    
    {path: 'registro', component: RegistroComponent},


    // Ruta por defecto. Redirige a la página de inicio si no se especifica ninguna ruta.
    { path: '', redirectTo: 'inicio', pathMatch: 'full' },

    // Ruta comodín. Redirige a la página de inicio si la ruta no coincide con ninguna definida.
    { path: '**', redirectTo: 'inicio' },
];