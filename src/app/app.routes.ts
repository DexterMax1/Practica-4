// 1. IMPORTACIONES DE CONFIGURACIÓN Y COMPONENTES
// Importamos el tipo 'Routes' del núcleo de Angular para tipar correctamente nuestro arreglo de rutas.
import { Routes } from '@angular/router';

// Importamos los componentes que se mostrarán en la pantalla principal según la URL.
import { Home } from './pages/home/home';
import { Productos } from './pages/productos/productos';
import { Carrito } from './pages/carrito/carrito';
import { Admin } from './pages/admin/admin'; // <-- Tu nuevo componente para el panel de administración

// 2. CONFIGURACIÓN DEL ENRUTADOR (ROUTING)
// Definimos y exportamos la constante 'routes' que Angular leerá para saber qué mostrar.
export const routes: Routes = [
  // Ruta raíz (Home): Cuando la URL esté vacía (ej: www.mi-web.com), carga el componente Home.
  { path: '', component: Home },

  // Ruta de Productos: Cuando el usuario vaya a '/productos', se cargará este componente.
  { path: 'productos', component: Productos },

  // Ruta del Carrito: Muestra la pantalla de compras del usuario en '/carrito'.
  { path: 'carrito', component: Carrito },

  // Ruta de Administración: Muestra el panel de control en '/admin'.
  { path: 'admin', component: Admin }, // <-- Tu nueva regla de navegación

  // Ruta Comodín (Wildcard): Captura cualquier URL que no coincida con las anteriores 
  // (ej: si el usuario escribe /inventado) y lo redirige automáticamente a la raíz ('').
  { path: '**', redirectTo: '' }
];