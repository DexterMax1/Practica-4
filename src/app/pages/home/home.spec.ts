// Importa las herramientas necesarias para realizar pruebas unitarias
// de componentes en Angular.
import { ComponentFixture, TestBed } from '@angular/core/testing';

// Importa el componente Home que será evaluado.
import { Home } from './home';

// Describe el conjunto de pruebas para el componente Home.
describe('Home', () => {

  // Variable que almacenará la instancia del componente.
  let component: Home;

  // Variable que permite acceder al componente y a su plantilla HTML
  // durante las pruebas.
  let fixture: ComponentFixture<Home>;

  // Se ejecuta antes de cada prueba.
  beforeEach(async () => {

    // Configura el entorno de pruebas e importa el componente Home.
    await TestBed.configureTestingModule({
      imports: [Home],
    }).compileComponents();

    // Crea una instancia del componente Home.
    fixture = TestBed.createComponent(Home);

    // Obtiene la instancia del componente creado.
    component = fixture.componentInstance;

    // Espera a que Angular termine de inicializar el componente.
    await fixture.whenStable();
  });

  // Prueba unitaria que verifica que el componente se cree correctamente.
  it('should create', () => {

    // Comprueba que la instancia del componente exista.
    expect(component).toBeTruthy();

  });

});