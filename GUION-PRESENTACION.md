# Guion de presentación — ORGANIC LAB

Duración prevista: **10 a 12 minutos**. Todo se puede mostrar sin conexión a internet.

## Antes de empezar

1. Abrir la aplicación y dejarla cargada (una vez cargada, ya funciona sin internet).
2. Entrar a **Mi progreso → Borrar progreso**, para arrancar en cero delante del curso.
3. Dejar el navegador en pantalla completa (F11).
4. Tener un plan B: la carpeta `dist/` en un pendrive, o el proyecto abierto en otra pestaña.

---

## 1. El problema (1 min)

> «La química orgánica se enseña con estructuras dibujadas en la pizarra que quedan quietas.
> Pero una molécula no es un dibujo: es una estructura con reglas. Hice una aplicación para
> que esas reglas se puedan tocar.»

Mostrar el **panel principal**. Señalar que hay un recorrido de aprendizaje, un laboratorio,
un constructor y una evaluación.

---

## 2. Aprender: una cápsula completa (2 min)

Ir a **Aprender → Fundamentos → Propiedades del carbono**.

Mostrar las partes de la cápsula:

- explicación corta,
- ejemplo cotidiano,
- estructura dibujada,
- actividad interactiva (resolverla en vivo),
- pregunta de comprensión.

> «Cuando la respuesta es incorrecta, la aplicación nunca dice sólo "incorrecto": explica por qué.»

Responder **mal a propósito** una pregunta para que se vea la explicación.

---

## 3. El laboratorio y el 3D (2 min)

Ir a **Laboratorio → Metano**.

Mostrar la fórmula desarrollada, y después cambiar a **Modelo 3D** y girarlo con el mouse.

> «En el papel el metano parece una cruz plana. En realidad es una pirámide, porque los cuatro
> enlaces del carbono se separan lo más posible entre sí: 109,5 grados. Estas coordenadas no
> están copiadas de ningún archivo, las calcula la aplicación a partir de la química.»

Después ir a **Ciclohexano → Modelo 3D**: se ve que el anillo no es plano, es una silla.

---

## 4. El constructor: equivocarse enseña (2 min)

Ir a **Construir molécula**.

1. Armar el **etanol**: 2 carbonos + grupo hidroxilo. Aparece el nombre, la fórmula y el aviso
   de que esa molécula existe de verdad.
2. Provocar un error: 2 carbonos + **enlace triple** + **carboxilo** en el carbono 1.

> «El carbono forma 4 enlaces. Acá le estoy pidiendo 6, y la aplicación me lo explica en vez de
> simplemente rechazarlo.»

3. Probar una **cetona de 2 carbonos** y leer la explicación: no existe, porque el C=O necesita
   un carbono a cada lado.

---

## 5. Evaluación (2 min)

Ir a **Quiz → Principiante**, responder tres o cuatro preguntas (una mal a propósito) y saltar
a los resultados: puntaje, porcentaje, correctas, incorrectas y la revisión pregunta por pregunta.

Si sobra tiempo, mostrar una ronda del **Desafío Orgánico**: molécula sin nombre, cinco pasos.

---

## 6. Cierre pedagógico (1 min)

Ir a **Mi progreso** y mostrar el mapa de temas, el historial y la sección **«Lo que conviene
repasar»**, que detecta sola en qué temas se falló más.

Después ir a un módulo terminado y mostrar **«¿Qué aprendí?»**.

> «Esta parte es la que más me importa: la aplicación no sólo entrega información, le pide al
> estudiante que escriba con sus palabras qué entendió y qué le costó.»

---

## 7. Modo Profesor (1 min)

Ir a **Modo Profesor**.

> «Esta vista es para usted: están los objetivos de aprendizaje de cada módulo, sugerencias de
> uso en clase, los errores frecuentes que conviene anticipar y los resultados de este
> dispositivo. Se puede imprimir. Y no guarda ningún dato personal: ni nombres, ni RUT, ni notas.»

---

## Preguntas probables y cómo responderlas

**¿Lo hiciste vos o lo bajaste de internet?**
Está hecho desde cero. La parte más difícil no fue la interfaz, fue el motor químico: un
programa que, dada una cadena de carbonos, calcula dónde va cada átomo, cuántos hidrógenos
faltan y si la estructura puede existir. Las fórmulas moleculares no están escritas en ninguna
parte: se calculan contando los átomos del dibujo.

**¿Funciona sin internet?**
Sí. Todo el contenido, las moléculas y las preguntas están dentro de la aplicación. No se
conecta a ningún servidor.

**¿Guarda datos de los estudiantes?**
No. No hay cuentas ni servidor. El avance queda en el navegador del propio dispositivo y se
puede borrar desde la aplicación.

**¿Cómo sabés que los datos químicos están bien?**
Hay pruebas automáticas que revisan que las fórmulas coincidan con las estructuras, que ningún
átomo se pase de su cantidad de enlaces, que los ángulos del modelo 3D sean los correctos
(109,5° / 120° / 180°) y que cada pregunta del quiz tenga la respuesta que realmente corresponde
a la molécula que muestra.

**¿Qué le falta?**
El constructor trabaja con cadenas lineales de hasta 10 carbonos y un solo grupo funcional.
Las ramificaciones y los ciclos se pueden ver en el laboratorio, pero todavía no se pueden
construir. Es lo próximo.

---

## Frase de cierre

> «No quería una aplicación que se viera linda. Quería una donde cada cosa que se puede tocar
> enseñe algo, y donde equivocarse también sirva.»
