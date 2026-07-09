import { Injectable, signal, effect } from '@angular/core'; 

// DEFINICIÓN DEL MODELO DE DATOS
// Interfaz que define la estructura exacta que debe tener cada producto en la tienda.
export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  cantidad?: number; // Propiedad opcional, exclusiva para cuando el producto entra al carrito.
}

@Injectable({
  providedIn: 'root' // Hace que el servicio sea un "Singleton" (único y global para toda la app).
})
export class CarritoService {
  // Lista global reactiva de productos (Empieza con tus 8 artículos)
  listaProductosGlobal = signal<Producto[]>([
    { id: 1, nombre: 'Laptop Gamer Pro X', descripcion: 'Intel Core i7, 16GB RAM, SSD 512GB.', precio: 1200, imagen: 'img/Laptop Gamer Pro X.png' },
    { id: 2, nombre: 'iPhone 15 Pro', descripcion: 'Smartphone Apple con cámara avanzada.', precio: 999, imagen: 'img/Screenshot -06-17 140907.png' },
    { id: 3, nombre: 'Samsung Galaxy S25', descripcion: 'Pantalla AMOLED y procesamiento TOP.', precio: 899, imagen: 'img/jjjjjj.png' },
    { id: 4, nombre: 'Monitor LG UltraWide', descripcion: 'Monitor profesional de 27 pulgadas.', precio: 350, imagen: 'img/hhhhh.png' },
    { id: 6, nombre: 'Teclado Mecánico RGB', descripcion: 'Switches mecánicos ideales para juego.', precio: 89, imagen: 'img/teclado.png' },
    { id: 7, nombre: 'Mouse Gamer Logitech', descripcion: 'Sensor óptico de alta precisión.', precio: 59, imagen: 'img/mouse.png' },
    { id: 8, nombre: 'Auriculares HyperX', descripcion: 'Sonido envolvente 7.1 confortable.', precio: 120, imagen: 'img/rrrrr.png' },
    { id: 9, nombre: 'Steam Deck OLED', descripcion: 'Consola portátil para videojuegos modernos.', precio: 650, imagen: 'img/shot.png' }
  ]);

  // 2. Modificamos la inicialización del carrito: intenta leer del navegador; si no hay nada, inicia vacío ([])
  private carrito = signal<Producto[]>(this.cargarCarritoInicial());

  constructor() {
    // 3. Este guardián automático se ejecuta cada vez que agregas, quitas o modificas productos en el carrito
    effect(() => {
      localStorage.setItem('carrito_novatech', JSON.stringify(this.carrito()));
    });
  }

  // Función interna para recuperar los productos guardados al refrescar la página
  private cargarCarritoInicial(): Producto[] {
    const datosGuardados = localStorage.getItem('carrito_novatech');
    return datosGuardados ? JSON.parse(datosGuardados) : [];
  }

  obtenerCarrito() { return this.carrito; }

  agregarProducto(productoBase: Producto) {
    const listaActual = this.carrito();
    const existe = listaActual.find(p => p.id === productoBase.id);

    if (existe) {
      if (existe.cantidad !== undefined) existe.cantidad++;
      this.carrito.set([...listaActual]);
    } else {
      this.carrito.set([...listaActual, { ...productoBase, cantidad: 1 }]);
    }
  }

  incrementarCantidad(id: number) {
    const lista = this.carrito();
    const prod = lista.find(p => p.id === id);
    if (prod && prod.cantidad !== undefined) { prod.cantidad++; this.carrito.set([...lista]); }
  }

  decrementarCantidad(id: number) {
    let lista = this.carrito();
    const prod = lista.find(p => p.id === id);
    if (prod && prod.cantidad !== undefined) {
      prod.cantidad--;
      if (prod.cantidad <= 0) lista = lista.filter(p => p.id !== id);
      this.carrito.set([...lista]);
    }
  }

  eliminarProductoCompleto(id: number) { this.carrito.set(this.carrito().filter(p => p.id !== id)); }
  
  vaciarCarrito() { 
    this.carrito.set([]); 
    localStorage.removeItem('carrito_novatech'); // Limpiamos también el almacén del navegador al vaciar
  }
  
  obtenerSubtotal() { return this.carrito().reduce((acc, p) => acc + (p.precio * (p.cantidad || 1)), 0); }

  // ==========================================
  // METODOS DEL PANEL DE ADMINISTRACIÓN (CRUD)
  // ==========================================
  crearProductoAdmin(nuevo: Producto) {
    this.listaProductosGlobal.set([...this.listaProductosGlobal(), nuevo]);
  }

  modificarProductoAdmin(actualizado: Producto) {
    this.listaProductosGlobal.set(
      this.listaProductosGlobal().map(p => p.id === actualizado.id ? actualizado : p)
    );
  }

  borrarProductoAdmin(id: number) {
    this.listaProductosGlobal.set(this.listaProductosGlobal().filter(p => p.id !== id));
    this.eliminarProductoCompleto(id); 
  }
}