import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { RouterLink } from '@angular/router';
import { CarritoService } from '../../carrito.service';
import emailjs from '@emailjs/browser'; 

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink], 
  templateUrl: './carrito.html',
  styleUrl: './carrito.css'
})
export class Carrito {
  carritoService = inject(CarritoService);
  items = this.carritoService.obtenerCarrito();

  // 1. Declaramos las variables locales que se conectan al HTML
  nombreCliente: string = '';
  correoCliente: string = '';
  direccionCliente: string = '';

  sumar(id: number) {
    this.carritoService.incrementarCantidad(id);
  }

  restar(id: number) {
    this.carritoService.decrementarCantidad(id);
  }

  eliminar(id: number) {
    this.carritoService.eliminarProductoCompleto(id);
  }

  limpiarTodo() {
    if (confirm('¿Estás seguro de que deseas vaciar todo el carrito? 🛒')) {
      this.carritoService.vaciarCarrito();
    }
  }

  // ENVÍO DE CORREO ELECTRÓNICO REAL CON EMAILJS
  procesarCompra() {
    // 2. Forzamos a que si las cajas están vacías, no se envíe nada a EmailJS
    if (!this.correoCliente || this.correoCliente.trim() === '') {
      alert('⚠️ Por favor, escribe un correo electrónico en la casilla antes de finalizar la compra.');
      return;
    }

    const totalCompra = this.carritoService.obtenerSubtotal();

    const listaArticulos = this.items().map(item => 
      `• ${item.cantidad}x ${item.nombre} - ($${item.precio * (item.cantidad || 1)})`
    ).join('\n');

    // 2. CONFIGURACIÓN: Coloca aquí tus claves reales de tu panel de EmailJS
    const SERVICE_ID = 'service_d1knhtc';   // Reemplaza con tu ID de Email Services
    const TEMPLATE_ID = 'template_19cwa8o'; // Reemplaza con tu ID de Email Templates
    const PUBLIC_KEY = 'tNr2PNiTe5kB-k4bZ'; // Reemplaza con tu Public Key de Account

    const parametrosPlantilla = {
      nombre: this.nombreCliente,
      correo: this.correoCliente.trim(), // Enviamos el valor directo de la variable
      direccion: this.direccionCliente,
      articulos: listaArticulos,
      total: totalCompra
    };

    alert('Procesando tu orden y preparando el envío de la factura... ⏳');

    emailjs.send(SERVICE_ID, TEMPLATE_ID, parametrosPlantilla, PUBLIC_KEY)
      .then((resultado) => {
        alert(`¡Compra finalizada con éxito! 🎉\nLa factura oficial ha sido enviada al correo auténtico: ${this.correoCliente}`);
        
        // Limpiamos los campos y el carrito
        this.nombreCliente = '';
        this.correoCliente = '';
        this.direccionCliente = '';
        this.carritoService.vaciarCarrito();
      })
      .catch((error) => {
        console.error('Error de EmailJS:', error);
        alert('Hubo un pequeño error al enviar el correo. Revisa tus IDs de configuración en el código. ❌');
      });
  }
}