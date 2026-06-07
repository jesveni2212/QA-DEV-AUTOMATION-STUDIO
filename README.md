# QA - DEV Automation Studio

QA - DEV Automation Studio es un proyecto publico de portfolio para disenar respuestas de APIs mock y generar ejemplos de automatizacion frontend desde un workspace visual.

El proyecto conecta criterios de QA, contratos de API, validacion JSON, flujos de interfaz y generacion de tests orientados a Playwright dentro de una demo segura que corre en el navegador.

## Descripcion General

La aplicacion incluye dos areas principales de trabajo:

- **API Builder:** permite configurar un endpoint mock, editar una respuesta JSON, validar el payload y generar snippets de implementacion.
- **Automation Builder:** permite elegir un escenario comun de QA, revisar los pasos del test, ejecutar una simulacion visual y generar un ejemplo de test con Playwright.

Todas las interacciones corren en el navegador. El proyecto no ejecuta codigo externo, no se conecta a servicios privados y no automatiza sitios de terceros.

## Funcionalidades

- Landing page responsive.
- Workspace del Studio disponible en `/studio`.
- Editor de rutas para APIs mock.
- Selector de metodos `GET` y `POST`.
- Editor de cuerpo JSON.
- Validacion JSON con feedback visible.
- Generacion de codigo para `fetch`, `curl` y route handlers de Next.js.
- Escenarios de automatizacion para login y formularios de contacto.
- Generacion de tests Playwright.
- Accion para copiar codigo al portapapeles.
- Simulacion de requests y automatizaciones solo en el navegador.
- Separacion clara entre UI, validacion, datos de escenarios y generadores de codigo.

## Stack Tecnico

- Next.js
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Zod
- lucide-react

## Primeros Pasos

Clonar el repositorio:

```bash
git clone https://github.com/jesveni2212/QA-DEV-AUTOMATION-STUDIO.git
cd QA-DEV-AUTOMATION-STUDIO
```

Instalar dependencias:

```bash
npm install
```

Ejecutar el servidor de desarrollo:

```bash
npm run dev
```

Abrir la aplicacion localmente:

```txt
http://localhost:3000
```

## Scripts Disponibles

```bash
npm run dev
```

Inicia el servidor local de desarrollo.

```bash
npm run build
```

Crea una build de produccion.

```bash
npm run start
```

Inicia el servidor de produccion despues de crear la build.

```bash
npm run lint
```

Ejecuta las validaciones de lint del proyecto.

## Estructura del Proyecto

```txt
src/app
Rutas de la aplicacion, layout, estilos globales y paginas.

src/components
Componentes reutilizables de interfaz.

src/data
Contenido estatico usado por la landing page.

src/features/api-builder
Tipos, validacion, interfaz del workspace y generadores de codigo del API Builder.

src/features/automation-builder
Escenarios de automatizacion, tipos de dominio y generador Playwright.

src/lib
Funciones auxiliares compartidas.
```

## Notas de Seguridad

- No incluye capa de autenticacion.
- No requiere conexion a base de datos.
- No necesita claves privadas ni variables de entorno.
- Los snippets generados son ejemplos para revision y aprendizaje.
- Las simulaciones se limitan a la interfaz local del navegador.

## Proposito

Este proyecto fue construido para demostrar habilidades practicas de QA y desarrollo frontend en una misma experiencia de producto: contratos de API, validacion, criterio de casos de prueba, comportamiento de UI y generacion de codigo orientado a automatizacion.

## Autor

Jesus Venialgo  
QA Tester y Web Developer de Asuncion, Paraguay.
