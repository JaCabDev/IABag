# Tareas 001 — ¿Chat o proyecto?
Basadas en: spec 001 y plan 001 (aprobados). Una tarea cada vez; al acabar cada una, parar y esperar.

## Lógica y tests

- [x] **T1. Textos** — `js/Texts.js` y `tests/Texts.test.js` (20 min)
  RF: RF-1, RF-6, RF-10
  Hecho cuando: `node --test` en verde; el test compara las 4 preguntas, «Piensa en lo que quieres hacer con la IA» y todos los textos de «Textos» con la spec, y comprueba que ninguno contiene «.md», «prompt», «token» ni «contexto».

- [x] **T2. Recomendación** — `js/Recommender.js` y `tests/Recommender.test.js` (20 min)
  RF: RF-3, RF-4, RF-5
  Hecho cuando: `node --test` en verde con 0, 1, 2, 3 y 4 «Sí» y los 8 casos de prueba de la spec dando el resultado indicado.

- [x] **T3. Resultado** — `js/ResultBuilder.js` y `tests/ResultBuilder.test.js` (30 min)
  RF: RF-6
  Hecho cuando: `node --test` en verde; para chat y proyecto devuelve la recomendación, el primer paso y el aviso literales; el motivo del proyecto trae una frase por cada «Sí» en orden de P1 a P4; el de chat, la frase de 0 o de 1 «Sí».

- [x] **T4. Sesión** — `js/QuizSession.js` y `tests/QuizSession.test.js` (30 min)
  RF: RF-2, RF-7, RF-8, RF-10, RF-11
  Hecho cuando: `node --test` en verde; avanza de una en una y termina tras P4; ignora respuestas una vez terminada; `canGoBack` es falso en P1; «Atrás» borra esa respuesta y las siguientes y desde el resultado vuelve a P4; `restart` vacía y vuelve a P1; `progress` da de «Pregunta 1 de 4» a «Pregunta 4 de 4»; una sesión nueva empieza vacía.

## Pantalla

- [x] **T5. Página base** — `index.html` y `css/styles.css` (20 min)
  RF: RNF 375 px y foco visible
  Hecho cuando: al abrir `index.html` con doble clic carga sin errores en la consola, con los scripts en el orden del plan, y a 375 px no hay barra de desplazamiento horizontal.

- [x] **T6. Preguntas en pantalla** — `js/QuizView.js` (parte de preguntas) y `js/App.js` (30 min)
  RF: RF-1, RF-2, RF-9, RF-10, RF-12
  Hecho cuando: en el navegador se ve P1 con «Pregunta 1 de 4», «Piensa en lo que quieres hacer con la IA» y los botones «Sí», «No», «No lo sé»; al pulsar uno se desactivan los tres y aparece la siguiente; no hay ningún campo donde escribir.

- [x] **T7. Resultado y navegación en pantalla** — `js/QuizView.js` (resultado, «Atrás», «Empezar de nuevo») (30 min)
  RF: RF-6, RF-7, RF-8
  Hecho cuando: tras P4 se ven la recomendación, el motivo (una línea por frase), el primer paso y el aviso; «Atrás» aparece solo de P2 a P4 y en el resultado; «Empezar de nuevo» aparece solo en el resultado y vuelve a P1 sin confirmar; `node --test` sigue en verde.

- [x] **T8. Foco y teclado** — `js/QuizView.js` y `css/styles.css` (20 min)
  RF: RNF teclado y foco
  Hecho cuando: al cambiar de pregunta o mostrar el resultado el foco pasa a su texto; Tab recorre los botones, Enter los pulsa y siempre se ve cuál está seleccionado.

## Comprobación final

- [x] **T9. Comprobación a mano** — sin código nuevo (20 min)
  RF: RF-9, RF-12, RNF foco, teclado y 375 px; casos límite
  Hecho cuando: en el navegador, a 375 px y con solo el teclado, se recorre todo sin problemas; no hay `input` ni `textarea` (RF-9) ni uso de localStorage o sessionStorage (RF-11); una doble pulsación rápida no salta preguntas (RF-12); el foco pasa al texto en cada pantalla; recargar vuelve a P1; los 8 casos de prueba dan el resultado indicado; `node --test` en verde.
