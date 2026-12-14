# tw-a1-sempere

Página de perfil tipo "link in bio" hecha con **Angular 21** y **Tailwind CSS 4**. Ejercicio TW-A1 de la tarea 1 (nivel fácil) de Desarrollo de Interfaces.

Muestra una foto de perfil redonda, el nombre, el usuario y una biografía corta, una fila de iconos de redes sociales, una lista de enlaces en forma de botones grandes, una tarjeta con el último proyecto y un botón para cambiar entre tema claro y oscuro. Está pensada primero para móvil (mobile-first) y centrada con `max-w-md mx-auto`. Todos los datos (perfil, enlaces, proyecto) son de ejemplo y están en objetos y arrays al inicio de cada componente, fáciles de cambiar.

## Requisitos previos

- Node.js y npm. Angular 21 necesita Node 20.19 o superior (22.12+ recomendado).
- Git.

## Instalación y ejecución

El proyecto está dentro de la carpeta `app/`.

1. Clonar el repositorio y entrar en la carpeta del proyecto:

   ```bash
   git clone <url-del-repositorio>
   cd tw-a1-sempere/app
   ```

2. Instalar las dependencias:

   ```bash
   npm install
   ```

3. Poner el proyecto en marcha en modo desarrollo:

   ```bash
   npm start
   ```

   Después hay que abrir en el navegador http://localhost:4200.

La carpeta `node_modules` no se sube al repositorio; se genera con `npm install`.

## Tecnologías

- Angular 21 con componentes standalone y control de flujo `@for`
- Tailwind CSS 4 con el plugin `@tailwindcss/postcss` (configurado en `.postcssrc.json`)
- No hay CSS propio: solo clases de utilidad de Tailwind. El único CSS de `styles.css` es `@import "tailwindcss";` y una línea `@custom-variant dark` para que el modo oscuro lo controle Angular.

## Estructura de componentes

```
app/src/
├── styles.css               @import "tailwindcss"; y la variante dark
└── app/
    ├── app.ts / app.html    Datos del proyecto destacado, tema claro/oscuro y montaje de la página
    └── components/
        ├── perfil/          Foto, nombre, usuario, bio e iconos de redes (array con @for)
        ├── lista-enlaces/   Array de enlaces; genera un botón por elemento con @for
        ├── boton-enlace/    Botón grande de un enlace (recibe el enlace con input())
        └── destacado/       Tarjeta del último proyecto (recibe el proyecto con input())
```

- **Paso de datos:** `App` pasa el proyecto a `Destacado` con `[proyecto]`. `ListaEnlaces` recorre su array con `@for` y `track`, y pasa cada enlace a `BotonEnlace` con `[enlace]` y su número de clics con `[clics]`. Todos usan `input()`.
- **Diseño mobile-first:** una sola columna con `max-w-md mx-auto` y espaciado con `gap-*`; no hace falta cambiar nada para escritorio.
- **Modo oscuro:** un `signal` en `App` guarda el tema y un `effect` añade o quita la clase `dark` de `<html>`. Los componentes usan la variante `dark:` de Tailwind.

## Ampliaciones realizadas

- **Tema guardado en `localStorage`:** al abrir la página se recupera el tema elegido la última vez.
- **Contador de clics por enlace:** `BotonEnlace` emite un `output()` al pulsarse y `ListaEnlaces` guarda los clics en un `signal`. Se reinician al recargar la página.

## Uso de inteligencia artificial

Parte del código se ha desarrollado con ayuda de **Claude Code** (Anthropic), revisándolo y probándolo paso a paso:

- Estructura inicial del proyecto, configuración de Tailwind con PostCSS y limpieza de la plantilla de Angular.
- `Perfil`: datos de ejemplo, plantilla e iconos SVG en línea; y el SVG de relleno de la foto.
- `Destacado`: datos de ejemplo.
- Ampliaciones: `localStorage` para el tema y contador de clics con `output()`.
- Este README.

