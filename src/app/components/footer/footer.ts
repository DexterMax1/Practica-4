// Importa el decorador Component para definir un componente en Angular.
import { Component } from '@angular/core';
// Importamos RouterLink para poder usar enlaces de navegación dinámicos sin recargar la página.
import { RouterLink } from '@angular/router';

// Decorador que configura el componente Footer.
@Component({

  // Nombre de la etiqueta HTML que se utilizará para mostrar este componente.
  selector: 'app-footer',

  // Arreglo donde se importan otros componentes, directivas o módulos
  // que serán utilizados por este componente.
  // Agregamos RouterLink para que el botón de administración de abajo funcione.
  imports: [RouterLink],

  // Archivo HTML que contiene la estructura visual del pie de página.
  templateUrl: './footer.html',

  // Archivo CSS que contiene los estilos del componente Footer.
  styleUrl: './footer.css',

})

// Clase que representa el componente Footer.
// Actualmente no posee variables ni métodos, ya que únicamente
// muestra información estática en la parte inferior de la aplicación.
export class Footer {}