// Importa el decorador Component para definir un componente en Angular.
import { Component } from '@angular/core';

// Importa RouterOutlet, que permite mostrar los componentes
// correspondientes a las rutas definidas en la aplicación.
import { RouterOutlet } from '@angular/router';

// Importa el componente de la barra de navegación.
import { Navbar } from './components/navbar/navbar';

// Importa el componente del pie de página.
import { Footer } from './components/footer/footer';

// Decorador que configura el componente principal de la aplicación.
@Component({

  // Nombre de la etiqueta HTML con la que se utilizará este componente.
  selector: 'app-root',

  // Indica que este componente es independiente (Standalone Component)
  // y no necesita estar declarado en un módulo (NgModule).
  standalone: true,

  // Componentes y módulos que utilizará este componente.
  // RouterOutlet permite la navegación entre páginas.
  // Navbar muestra la barra de navegación.
  // Footer muestra el pie de página.
  imports: [RouterOutlet, Navbar, Footer],

  // Archivo HTML que contiene la estructura visual del componente.
  templateUrl: './app.html',

  // Archivo CSS encargado de los estilos del componente.
  styleUrl: './app.css'
})

// Clase principal del componente raíz de la aplicación.
export class AppComponent {

  // Variable que almacena el nombre de la aplicación.
  // Puede utilizarse para mostrar el título en la interfaz si se desea.
  title = 'techstore';
}