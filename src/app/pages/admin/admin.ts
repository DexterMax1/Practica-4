import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CarritoService, Producto } from '../../carrito.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.html'
})
export class Admin {
  carritoService = inject(CarritoService);

  // Estados de inicio de sesión tipicos
  usuarioInput = '';
  contrasenaInput = '';
  isAdminAutenticado = signal(false);

  // Variables vinculadas al formulario de Producto (Crear/Editar)
  idProductoEnEdicion = signal<number | null>(null);
  nombreForm = '';
  descripcionForm = '';
  precioForm = 0;
  imagenForm = 'img/teclado.png'; // Imagen por defecto por si no ponen ruta

  // Credenciales típicas de prueba
  login() {
    if (this.usuarioInput === 'admin' && this.contrasenaInput === 'admin123') {
      this.isAdminAutenticado.set(true);
    } else {
      alert('⚠️ Credenciales incorrectas. Intenta con usuario: admin y clave: admin123');
    }
  }

  guardarProducto() {
    if (!this.nombreForm.trim() || this.precioForm <= 0) {
      alert('Por favor rellena los campos mínimos.');
      return;
    }

    if (this.idProductoEnEdicion() !== null) {
      // MODO EDICIÓN: Modificamos el objeto existente
      const prodEditado: Producto = {
        id: this.idProductoEnEdicion()!,
        nombre: this.nombreForm,
        descripcion: this.descripcionForm,
        precio: this.precioForm,
        imagen: this.imagenForm
      };
      this.carritoService.modificarProductoAdmin(prodEditado);
      alert('¡Producto modificado con éxito! ✏️');
    } else {
      // MODO CREACIÓN: Generamos un ID único usando la fecha actual
      const nuevoProd: Producto = {
        id: Date.now(),
        nombre: this.nombreForm,
        descripcion: this.descripcionForm,
        precio: this.precioForm,
        imagen: this.imagenForm
      };
      this.carritoService.crearProductoAdmin(nuevoProd);
      alert('¡Nuevo producto agregado al catálogo global! 🚀');
    }

    this.resetearFormulario();
  }

  // Función mágica para leer el archivo guardado en tu computadora
  capturarArchivoImagen(evento: any) {
    const archivoSeleccionado = evento.target.files[0];

    if (archivoSeleccionado) {
      const lector = new FileReader();

      // Cuando termine de leer el archivo de tu PC, lo guarda en la variable de la imagen
      lector.onload = (e: any) => {
        this.imagenForm = e.target.result; // Convierte tu foto en formato legible por la etiqueta <img>
      };

      lector.readAsDataURL(archivoSeleccionado);
    }
  }

  prepararEdicion(producto: Producto) {
    // Sube los datos del producto elegido al formulario para modificarlos
    this.idProductoEnEdicion.set(producto.id);
    this.nombreForm = producto.nombre;
    this.descripcionForm = producto.descripcion;
    this.precioForm = producto.precio;
    this.imagenForm = producto.imagen;
  }

  eliminarProducto(id: number) {
    if (confirm('❌ ¿Estás completamente seguro de borrar este artículo de la tienda?')) {
      this.carritoService.borrarProductoAdmin(id);
    }
  }

resetearFormulario() {
    this.idProductoEnEdicion.set(null);
    this.nombreForm = '';
    this.descripcionForm = '';
    this.precioForm = 0;
    this.imagenForm = ''; // Lo dejamos vacío para que pida un archivo nuevo
  }

  cerrarSesion() {
    this.isAdminAutenticado.set(false);
    this.usuarioInput = '';
    this.contrasenaInput = '';
  }
}