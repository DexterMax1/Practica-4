// Importa las herramientas necesarias para realizar pruebas unitarias
// de componentes en Angular.
import { ComponentFixture, TestBed } from '@angular/core/testing';

// Importa el componente Footer que será evaluado en las pruebas.
import { Footer } from './footer';

// Describe el conjunto de pruebas correspondiente al componente Footer.
describe('Footer', () => {

  // Variable que almacenará la instancia del componente Footer.
  let component: Footer;

  // Variable que permite acceder al componente y a su plantilla HTML
  // durante la ejecución de las pruebas.
  let fixture: ComponentFixture<Footer>;

  // Se ejecuta antes de cada prueba para preparar el entorno de pruebas.
  beforeEach(async () => {

    // Configura el módulo de pruebas e importa el componente Footer.
    await TestBed.configureTestingModule({
      imports: [Footer],
    }).compileComponents();

    // Crea una instancia del componente Footer.
    fixture = TestBed.createComponent(Footer);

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