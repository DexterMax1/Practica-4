// Importa el decorador Component para crear un componente en Angular.
import { Component } from '@angular/core';

// Importa RouterLink para permitir la navegación entre rutas
// y RouterLinkActive para resaltar el enlace de la página activa.
import { RouterLink, RouterLinkActive } from '@angular/router';

// Decorador que configura el componente Navbar.
@Component({

  // Nombre de la etiqueta HTML que se utilizará para mostrar este componente.
  selector: 'app-navbar',

  // Indica que este componente es independiente (Standalone Component)
  // y no necesita declararse dentro de un NgModule.
  standalone: true,

  // Importa las directivas que utilizará la plantilla HTML.
  // RouterLink permite navegar entre páginas.
  // RouterLinkActive aplica estilos cuando una ruta está activa.
  imports: [RouterLink, RouterLinkActive],

  // Archivo HTML que contiene la estructura de la barra de navegación.
  templateUrl: './navbar.html',

  // Archivo CSS que contiene los estilos de la barra de navegación.
  styleUrl: './navbar.css'

})

// Clase que representa el componente Navbar.
// En este caso no contiene propiedades ni métodos,
// ya que toda la funcionalidad se encuentra en la plantilla HTML.
export class Navbar {}