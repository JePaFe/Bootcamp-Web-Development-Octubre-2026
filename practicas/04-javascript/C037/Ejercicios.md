# Ejercicios

## E01

La cartelera empieza con HTML destacado. Tu tarea es pasar el destacado a CSS desde JavaScript.

1. En el <body> de C037/index.html, creá un <main>. Dentro del <main>, creá una <section> con un <h2> que diga Talleres de hoy. Pegá esta lista justo debajo del título, dentro de la sección:

```html
<ul id="talleres">
  <li class="taller destacado">HTML</li>
  <li class="taller">CSS</li>
  <li class="taller">JavaScript</li>
</ul>
```

2. Creá C037/js/app.js. En index.html, enlazalo justo antes de </body>:

```html
<script src="js/app.js"></script>
```

3. En js/app.js, creá const tallerDelDia = "CSS". Seleccioná los <li> de #talleres y recorrelos con forEach(). Si el texto del taller coincide con tallerDelDia, agregale la clase destacado. En los demás casos, quitale esa clase.
4. Abrí la página y revisá los tres <li> en el inspector. Solo CSS debe tener destacado. Los tres deben conservar taller.

## E02

La cartelera ya tiene los talleres HTML, CSS y JavaScript. Queremos ocultar los talleres cancelados usando una lista de nombres en JavaScript.

1. En C037/index.html, agregá <li class="taller">Git</li> al final del <ul id="talleres">, dentro de la sección Talleres de hoy.

2. En C037/js/app.js, debajo del código de E01, creá const talleresCancelados = ["HTML", "Git"].

3. Volvé a recorrer talleres con forEach(). Para cada taller, usá includes() para saber si su nombre está en talleresCancelados. Asigná ese resultado a hidden del elemento.

4. Recargá la página. Deben verse solo CSS y JavaScript. En el inspector, comprobá que HTML y Git sigan dentro del <ul>.

## E03

1. En el <ul id="talleres"> de C037/index.html, agregá al <li> de cada taller el atributo indicado. Conservá su texto y sus clases.

   | Taller     | Atributo                    |
   | ---------- | --------------------------- |
   | HTML       | data-modalidad="virtual"    |
   | CSS        | data-modalidad="presencial" |
   | JavaScript | data-modalidad="virtual"    |
   | Git        | data-modalidad="presencial" |

2. En C037/js/app.js, después del recorrido de E02, creá un contador en 0 y recorré talleres. Leé data-modalidad con getAttribute(). Sumá 1 solo si el taller es virtual y está visible.

3. Mostrá el resultado una sola vez en la consola, después del recorrido. Con HTML y Git cancelados, debe aparecer Talleres virtuales disponibles: 1.

## E04

Si hay algún taller virtual disponible, el enlace debe llevar a la información de inscripción virtual. Si todos los virtuales están cancelados, debe llevar a la información presencial.

1. En C037/index.html, dentro de Talleres de hoy, pegá este enlace justo debajo del </ul>:

```html
<a id="enlace-inscripcion" href="#inscripcion-presencial"
  >Inscripción presencial</a
>
```

2. Después de cerrar la sección Talleres de hoy, pegá estas dos secciones dentro de <main>:

```html
<section id="inscripcion-virtual">
  <h2>Inscripción virtual</h2>
  <p>La inscripción se realiza en línea.</p>
</section>

<section id="inscripcion-presencial">
  <h2>Inscripción presencial</h2>
  <p>La inscripción se realiza en recepción.</p>
</section>
```

3. En C037/js/app.js, después de calcular contadorVirtuales, seleccioná #enlace-inscripcion. Si el contador es mayor que 0, usá setAttribute() para cambiar href a "#inscripcion-virtual" y textContent para mostrar Inscripción virtual. En el otro caso, asigná "#inscripcion-presencial" y el texto Inscripción presencial.

## E05

El botón debe estar habilitado si queda al menos un taller visible, sea presencial o virtual.

1. En C037/index.html, dentro de Talleres de hoy, pegá este botón justo debajo del enlace de inscripción:
```html
<button id="boton-reserva" type="button" disabled>Reservar plaza</button>
```
2. Al final de C037/js/app.js, creá un contador en 0. Recorré talleres con forEach() y sumá 1 por cada taller visible.
3. Después del recorrido, seleccioná #boton-reserva. Si el contador es mayor que 0, quitá disabled con removeAttribute(). Si el contador es 0, dejá el botón deshabilitado.
4. Probá con todos los talleres cancelados. El botón debe quedar deshabilitado. Después quitá CSS de talleresCancelados y recargá. El botón debe habilitarse, aunque el contador de talleres virtuales siga en 0.

## E06

1. En C037/index.html, dentro de la sección Talleres de hoy, pegá <p id="resumen-talleres"></p> justo debajo del botón Reservar plaza.

2. Al final de C037/js/app.js, seleccioná ese párrafo. Si contadorVisibles es 0, mostrá Hoy no hay talleres disponibles. Si quedan talleres, mostrá ambos conteos en una línea, con este formato: Disponibles: 2 · Virtuales: 1.

3. Usá hidden para ocultar enlaceInscripcion cuando no quede ningún taller visible. El resumen y el botón deben seguir en la página.