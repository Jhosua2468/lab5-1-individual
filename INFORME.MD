# Informe de Laboratorio 5.1: Práctica Individual
**Estudiante:** Josué Saygua Romero

**Materia:** Trabajando en la Nube (COM610)

## 1. Descripción del Proyecto
Se ha desarrollado una API REST funcional utilizando el framework **Express.js**. La aplicación gestiona una entidad de dominio denominada `Tasks` (Tareas), permitiendo realizar operaciones CRUD básicas (Create, Read, Delete) a través de los endpoints definidos en el servidor.

## 2. Descripción del Pipeline de CI
El flujo de Integración Continua (CI) se ha configurado mediante un archivo YAML en **GitHub Actions**. El pipeline se dispara ante cualquier `push` o `pull_request` a la rama principal y consta de las siguientes fases:
* **Checkout:** Obtención del código fuente desde el repositorio.
* **Entorno:** Configuración de Node.js v20.
* **Instalación:** Ejecución de `npm ci` para garantizar dependencias exactas.
* **Linting:** Análisis estático con ESLint para asegurar la calidad del código.
* **Tests y Cobertura:** Ejecución de pruebas unitarias con Jest y generación automática de reportes de cobertura.

## 3. Evidencias del Funcionamiento

### A. Historial de Ejecuciones en Actions
Se observa el rastro de ejecuciones, incluyendo correcciones y pruebas de flujo.
![Historial](./capturas/01_historial.png)

### B. Detalle de Workflow Exitoso y Cobertura
Evidencia del paso de todas las pruebas y la tabla de cobertura generada por Jest.
![Cobertura](./capturas/02_cobertura.png)

### C. Detalle de Workflow Fallido
Demostración de la capacidad del pipeline para detectar errores (ej. fallo en el script de linting).
![Fallido](./capturas/03_fallido.png)

### D. Configuración y Validación de Protección de Rama
Se muestra la restricción de Merge hasta que los checks de CI sean exitosos.
![Protección](./capturas/04_proteccion.png)

## 4. Conclusiones y Reflexión
La implementación de GitHub Actions en este proyecto ha demostrado ser una herramienta vital para la entrega de software confiable. La automatización del linting y los tests permite identificar errores antes de que lleguen a la rama principal, mientras que las reglas de protección de rama aseguran que ningún código defectuoso sea integrado sin supervisión técnica.