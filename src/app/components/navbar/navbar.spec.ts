// Importa las herramientas necesarias para realizar pruebas unitarias
// de componentes en Angular.
import { ComponentFixture, TestBed } from '@angular/core/testing';

// Importa el componente Navbar que será sometido a prueba.
import { Navbar } from './navbar';

// Describe el conjunto de pruebas correspondiente al componente Navbar.
describe('Navbar', () => {

  // Variable que almacenará la instancia del componente.
  let component: Navbar;

  // Variable que proporciona acceso al componente y a su plantilla HTML
  // durante la ejecución de las pruebas.
  let fixture: ComponentFixture<Navbar>;

  // Se ejecuta antes de cada prueba para preparar el entorno.
  beforeEach(async () => {

    // Configura el módulo de pruebas e importa el componente Navbar.
    await TestBed.configureTestingModule({
      imports: [Navbar],
    }).compileComponents();

    // Crea una instancia del componente Navbar.
    fixture = TestBed.createComponent(Navbar);

    // Obtiene la instancia del componente creado.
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