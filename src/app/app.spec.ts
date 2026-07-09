// 1. IMPORTACIONES DE PRUEBAS
// 'TestBed' es la herramienta principal de Angular para configurar y ejecutar pruebas unitarias.
import { TestBed } from '@angular/core/testing';
// Importamos el componente que vamos a probar (en este caso, el componente raíz 'App').
import { App } from './app';

// 2.BLOQUE PRINCIPAL DE PRUEBAS (SUITE)
// 'describe' agrupa un conjunto de pruebas relacionadas, en este caso, para el componente 'App'.
describe('App', () => {

  // 'beforeEach' se ejecuta automáticamente ANTES de cada prueba ('it').
  // Es ideal para preparar el entorno de pruebas de manera limpia.
  beforeEach(async () => {
    // Configuramos el módulo de pruebas simulando cómo se comportaría Angular en producción.
    await TestBed.configureTestingModule({
      // Al ser 'App' un componente autónomo (Standalone Component), se importa en lugar de declararse.
      imports: [App],
    }).compileComponents(); // Compila las plantillas (HTML) y estilos (CSS) del componente de forma asíncrona.
  });

  // 3. PRIMERA PRUEBA: VERIFICAR QUE EL COMPONENTE SE INSTANCIA CORRECTAMENTE
  it('should create the app', () => {
    // 'TestBed.createComponent' crea una instancia del componente y devuelve un "fixture" 
    // (un envoltorio que nos permite interactuar con el componente y su HTML).
    const fixture = TestBed.createComponent(App);
    
    // Obtenemos la instancia lógica de la clase TypeScript del componente.
    const app = fixture.componentInstance;
    
    // Afirmación (Assertion): Esperamos que el componente exista/sea válido ('toBeTruthy').
    expect(app).toBeTruthy();
  });

  // 4. SEGUNDA PRUEBA: VERIFICAR QUE SE RENDERIZA EL TÍTULO CORRECTO EN EL HTML
  it('should render title', async () => {
    // Volvemos a crear el entorno/fixture para esta prueba específica.
    const fixture = TestBed.createComponent(App);
    
    // 'whenStable' espera a que terminen todas las tareas asíncronas de Angular 
    // (como la detección de cambios inicial o promesas) antes de continuar.
    await fixture.whenStable();
    
    // Accedemos al elemento del DOM (HTML real renderizado por el componente).
    const compiled = fixture.nativeElement as HTMLElement;
    
    // Buscamos la etiqueta <h1> dentro del HTML y verificamos que su texto contenga 'Hello, techstore'.
    // El operador '?.' evita que el test rompa catastróficamente si por alguna razón el <h1> no existiera.
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, techstore');
  });
});