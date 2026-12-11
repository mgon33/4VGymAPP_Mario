# 4V GYM

Aplicación en Angular para gestionar las actividades y los monitores del gimnasio 4V GYM. Está pensada para usarse en tablet o portátil.

## Qué se puede hacer

**Actividades:** elegir un día en el calendario o pasar de un día a otro con las flechas. Cada día tiene 3 bloques (10:00, 13:30 y 17:30). En los bloques libres se puede añadir una actividad con el +, y las que ya existen se pueden editar o borrar.

**Monitores:** ver los monitores en un carrusel, buscarlos por nombre, crear nuevos y editarlos o borrarlos. Un monitor que tiene actividades no se puede borrar.

## Entorno de desarrollo

- Node.js 24
- Angular 22 (Angular CLI)
- Visual Studio Code
- Una API de prueba hecha con Express, en la carpeta `mock-api`

## Cómo arrancarlo

Primero hay que instalar las dependencias:

```bash
npm install
```

Después se arranca la API en una terminal:

```bash
node mock-api/server.js
```

Y la aplicación en otra:

```bash
ng serve
```

La aplicación se abre en `http://localhost:4200` y la API está en `http://localhost:3000`. Los datos de la API se guardan en memoria, así que al reiniciarla vuelven los de ejemplo.

## Diagrama de componentes

```mermaid
flowchart TD
    App --> Header
    App --> NavBar
    NavBar --> NavItem
    App --> ActivitiesPage
    App --> MonitorsPage

    ActivitiesPage --> Calendario
    ActivitiesPage --> DateNavigator
    ActivitiesPage --> BloqueActividad
    BloqueActividad --> ActivityCard
    BloqueActividad --> BloqueLibre
    ActivityCard --> MonitorAvatar1[MonitorAvatar]
    ActivitiesPage --> Modal1[Modal]
    Modal1 --> FormularioActividad

    MonitorsPage --> Buscador
    MonitorsPage --> CarruselMonitores
    CarruselMonitores --> TarjetaMonitor
    TarjetaMonitor --> MonitorAvatar2[MonitorAvatar]
    MonitorsPage --> Modal2[Modal]
    Modal2 --> FormularioMonitor
```

`IconButton` (el botón de los iconos) y `Modal` se reutilizan en varias partes de la aplicación.

## Cómo seguir desarrollándolo

- Los componentes están en `src/app`, cada uno en su carpeta. Para crear uno nuevo: `ng generate component nombre`.
- Las llamadas a la API están en los servicios de `src/app/services`, y la dirección de la API está en `api-config.ts`.
- Los modelos de datos están en `src/app/models`.
- Los colores y los estilos de los formularios están en `src/styles.scss`.
- Los datos de ejemplo de la API están en `mock-api/mock-data`.
