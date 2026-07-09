// Importa las herramientas necesarias para realizar pruebas unitarias
// de componentes en Angular.
import { ComponentFixture, TestBed } from '@angular/core/testing';

// Importa el componente que será probado.
import { Productos } from './productos';

// Describe el conjunto de pruebas para el componente Productos.
describe('Productos', () => {

  // Variable que almacenará la instancia del componente.
  let component: Productos;

  // Variable que permitirá acceder al componente y a su plantilla HTML
  // durante las pruebas.
  let fixture: ComponentFixture<Productos>;

  // Se ejecuta antes de cada prueba.
  beforeEach(async () => {

    // Configura el entorno de pruebas e importa el componente.
    await TestBed.configureTestingModule({
      imports: [Productos],
    }).compileComponents();

    // Crea una instancia del componente para realizar las pruebas.
    fixture = TestBed.createComponent(Productos);

    // Obtiene la instancia del componente creado.
    component = fixture.componentInstance;

    // Espera a que Angular termine de inicializar el componente.
    await fixture.whenStable();
  });

  // Prueba que verifica que el componente se haya creado correctamente.
  it('should create', () => {

    // Comprueba que la instancia del componente exista.
    expect(component).toBeTruthy();

  });
});