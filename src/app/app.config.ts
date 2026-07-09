// Importa la interfaz ApplicationConfig, que permite definir
// la configuración principal de la aplicación Angular.
// También importa el proveedor para manejar errores globales del navegador.
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';

// Importa el proveedor encargado de habilitar el sistema de rutas
// para navegar entre los diferentes componentes de la aplicación.
import { provideRouter } from '@angular/router';

// Importa el arreglo de rutas definido en el archivo app.routes.ts.
import { routes } from './app.routes';

// Configuración principal de la aplicación Angular.
export const appConfig: ApplicationConfig = {

  // Arreglo de proveedores (services) que estarán disponibles
  // en toda la aplicación.
  providers: [

    // Habilita el manejo global de errores del navegador.
    // Permite que Angular capture y procese excepciones de forma centralizada.
    provideBrowserGlobalErrorListeners(),

    // Configura el sistema de navegación utilizando
    // las rutas definidas en el archivo app.routes.ts.
    provideRouter(routes)

  ]
};