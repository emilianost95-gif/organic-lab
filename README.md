# ORGANIC LAB — Explorador Interactivo de Química Orgánica

Aplicación web educativa para aprender química orgánica explorando, construyendo y comprobando.
Proyecto escolar de Ciencias Naturales (1º–2º medio).

Funciona **sin conexión a internet** y **sin guardar ningún dato personal**.

## Cómo levantarlo

```bash
npm install
npm run dev
```

Se abre en `http://localhost:5173/organic-lab/`.

Otros comandos:

```bash
npm run typecheck   # revisa TypeScript sin compilar
npm run build       # typecheck + build a dist/
npm run preview     # sirve dist/ para probar el build real
```

## Publicar en GitHub Pages

1. Crear el repositorio `organic-lab` en GitHub y subir el proyecto.
2. En **Settings → Pages → Build and deployment**, elegir **GitHub Actions**.
3. Cada push a `main` publica solo (workflow en `.github/workflows/deploy.yml`).

Queda en `https://<usuario>.github.io/organic-lab/`.
Si cambiás el nombre del repo, actualizá `base` en `vite.config.ts`.

## Qué incluye

| Sección | Qué hace |
|---|---|
| Aprender | 6 módulos, 20 temas: explicación, ejemplo cotidiano, estructura, actividad y pregunta |
| Grupos funcionales | Tabla de las 10 familias con buscador, filtros y pregunta rápida |
| Laboratorio | 17 moléculas con ficha completa, visor 2D con zoom y modelo 3D girable |
| Construir molécula | Armado con validación de valencias y nomenclatura aproximada |
| Quiz | 30 preguntas en 3 niveles, 5 tipos, con explicación siempre |
| Desafío Orgánico | Identificar una molécula sin nombre en 5 pasos |
| Mi progreso | Mapa de temas, historial, temas a repasar y reflexiones |
| Pregúntale a la Química | Asistente local con 50 respuestas, sin internet ni API |
| Modo Profesor | Objetivos, sugerencias de clase, inventario y resultados; imprimible |

## Estructura

```
src/
├── types/        Contrato de datos: química, contenido, evaluación, progreso
├── data/         Contenido editable: moléculas, familias, módulos, quiz, asistente
├── engine/       Lógica pura sin React: valencias, layout 2D y 3D, fórmulas,
│                 nomenclatura, constructor, quiz, puntaje
├── components/   layout/ · ui/ · molecule/ · learning/ · quiz/ · progress/ · chemistry/
├── pages/        Una por ruta
├── hooks/        useProgress (localStorage)
└── styles/       Tokens, capas de Tailwind y estilos de impresión
```

Reglas del proyecto:

- Los archivos de `data/` no importan React; los de `engine/` no importan nada.
- El contenido educativo nunca se escribe dentro de un componente.
- **Ningún dato químico se escribe dos veces.** Las fórmulas moleculares, la cantidad de
  carbonos, los hidrógenos y las coordenadas 2D y 3D se calculan desde la estructura. Las
  respuestas del Desafío y del asistente se leen del catálogo.

## Estado por fases

| Fase | Contenido | Estado |
|-----|-----------|--------|
| 1 | Arquitectura, diseño y dashboard | ✅ |
| 2 | Módulos educativos (20 cápsulas), motor 2D y vida cotidiana | ✅ |
| 3 | Tabla de grupos funcionales con buscador y filtros | ✅ |
| 4 | Laboratorio, visor 2D con zoom y modelo 3D propio | ✅ |
| 5 | Constructor de moléculas con validación y nomenclatura | ✅ |
| 6 | Quiz por niveles y Desafío Orgánico | ✅ |
| 7 | Sistema de progreso completo | ✅ |
| 8 | Asistente educativo local | ✅ |
| 9 | Modo Profesor | ✅ |
| 10 | Optimización, accesibilidad y presentación | ✅ |

## Accesibilidad

- Todo el texto cumple contraste AA (mínimo 7,3:1 sobre las superficies de la app).
- Navegación completa por teclado, incluido el visor 3D (flechas para girar, `+` y `-` para el zoom).
- Enlace «Saltar al contenido», landmarks (`main`, `nav` con nombre), un solo `h1` por página.
- Ningún estado se transmite sólo por color: siempre hay texto o ícono acompañando.
- Respeta `prefers-reduced-motion`.

## Privacidad

No hay cuentas de usuario ni datos personales. El progreso se guarda sólo en `localStorage`
del navegador, bajo la clave `organic-lab:progress:v1`, y se puede borrar desde «Mi progreso».
La aplicación no contacta ningún dominio externo.

## Presentación

Ver [`GUION-PRESENTACION.md`](./GUION-PRESENTACION.md): recorrido de 10 a 12 minutos, qué
mostrar en cada sección y respuestas a las preguntas más probables.
