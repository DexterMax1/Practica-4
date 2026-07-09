// Importa las herramientas necesarias para realizar pruebas unitarias
// de componentes en Angular.
import { ComponentFixture, TestBed } from '@angular/core/testing';

// Importa el componente Carrito que será probado.
import { Carrito } from './carrito';

// Describe el conjunto de pruebas para el componente Carrito.
describe('Carrito', () => {

  // Variable que almacenará la instancia del componente.
  let component: Carrito;

  // Variable que permitirá acceder al componente y a su plantilla HTML
  // durante las pruebas.
  let fixture: ComponentFixture<Carrito>;

  // Se ejecuta antes de cada prueba para preparar el entorno.
  beforeEach(async () => {

    // Configura el módulo de pruebas e importa el componente Carrito.
    await TestBed.configureTestingModule({
      imports: [Carrito],
    }).compileComponents();

    // Crea una instancia del componente Carrito.
    fixture = TestBed.createComponent(Carrito);

    // Obtiene la instancia del componente creada.
    component = fixture.componentInstance;

    // Espera a que Angular complete la inicialización del componente.
    await fixture.whenStable();
  });

  // Prueba unitaria que verifica que el componente se cree correctamente.
  it('should create', () => {

    // Comprueba que la instancia del componente exista.
    expect(component).toBeTruthy();

  });

});