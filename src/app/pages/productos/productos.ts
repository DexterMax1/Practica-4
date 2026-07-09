import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CarritoService } from '../../carrito.service';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos {
  // Inyectamos el servicio global
  carritoService = inject(CarritoService);

  textoBusqueda = signal('');

  // Ahora leemos la lista viva del servicio usando this.carritoService.listaProductosGlobal()
  productosFiltrados = computed(() => {
    const texto = this.textoBusqueda().toLowerCase().trim();
    const todosLosProductos = this.carritoService.listaProductosGlobal();
    
    if (!texto) return todosLosProductos;
    
    return todosLosProductos.filter(p => 
      p.nombre.toLowerCase().includes(texto)
    );
  });

  comprar(producto: any) {
    this.carritoService.agregarProducto(producto);
    alert(`¡${producto.nombre} agregado al carrito! 🛒`);
  }
}