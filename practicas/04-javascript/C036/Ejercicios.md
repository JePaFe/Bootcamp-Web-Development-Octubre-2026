# Ejercicios de DOM

## E01

1. Hacé clic derecho sobre CSS y elegí Inspeccionar. En la pestaña Elementos, identificá la etiqueta de CSS y la etiqueta que la contiene directamente.
2. Desde el inspector, cambiá CSS por JavaScript. Comprobá que la página muestre el texto nuevo.
3. Recargá la página y anotá qué texto vuelve a aparecer.

## E02

1. En C036/index.html, agregá id="titulo-cartelera" al <h1> e id="titulo-talleres" al <h2>. Antes de </body>, agregá <script src="js/app.js"></script>.
2. Creá C036/js/app.js. Usá document.querySelector() para guardar cada título en una constante distinta. Mostrá las dos constantes con console.log().
3. Abrí la consola del navegador. Deben aparecer el <h1> con Cartelera y el <h2> con Talleres de hoy.

## E03

Seguí en C036/js/app.js y reutilizá tituloCartelera y tituloTalleres.

1. Antes de cambiar nada, leé el texto de tituloCartelera con textContent y guardalo en tituloOriginal.
2. Creá const dia = "jueves". Usá un template literal y textContent para que el título principal diga Cartelera del jueves.
3. Cambiá el segundo título a Talleres disponibles. Mostrá en la consola Título anterior: Cartelera usando tituloOriginal.
4. Cambiá dia a "viernes" y recargá. Comprobá que el título principal muestre Cartelera del viernes y que el mensaje de la consola siga mostrando el título anterior.

## E04

1. Agregá id="lista-talleres" al <ul> de C036/index.html.
2. En app.js, seleccioná todos los <li> de esa lista con querySelectorAll(). Mostrá cuántos encontraste.
3. Recorré la colección con forEach() y mostrá el texto de cada taller. Compará las líneas nuevas de la consola:

Talleres encontrados: 2
HTML
CSS

## E05

1. Crear en C036/css/styles.css la clase destacado:

```css
.destacado {
  font-weight: bold;
  background-color: #dbeafe;
}
```

1. En el <head> de C036/index.html, agregá esta regla link para incluir styles.css:

```html
<link rel="stylesheet" href="css/styles.css" />
```

2. En app.js, creá const tallerDelDia = "CSS". Recorré listaTalleres con forEach(). Si el texto del taller coincide con tallerDelDia, agregale la clase destacado.
3. Recargá y comprobá que solo CSS quede resaltado. Cambiá tallerDelDia a "HTML" y recargá. Ahora debe quedar resaltado solo HTML.

## E06

1. Agregá id="talleres-hoy" a la sección que ya tiene HTML y CSS. Debajo, agregá otra sección dentro de <main>:
   <section id="talleres-proximos">
     <h2>Próximos talleres</h2>
     <ul>
       <li>JavaScript</li>
     </ul>
   </section>

2. En app.js, creá mostrarCantidad(seccion). La función recibe un elemento <section>. Buscá su <h2> y sus <li> dentro de esa sección. Mostrá el texto del título y la cantidad de talleres en una sola línea.

3. Seleccioná las dos secciones por ID y llamá a mostrarCantidad() con cada una. Si conservaste E03, las dos líneas nuevas deben ser:

   Talleres disponibles: 2
   Próximos talleres: 1
