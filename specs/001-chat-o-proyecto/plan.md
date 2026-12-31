# Plan 001 — ¿Chat o proyecto?
Estado: aprobado
Basado en: spec 001 (aprobada), `docs/constitution.md`, `AGENTS.md` y `MEMORY.md`.

## Decisiones técnicas
- Se abre con doble clic en `index.html`. Por eso se usan `<script>` clásicos, cargados en orden y sin `import`/`export`: los navegadores no cargan módulos desde un archivo local.
- Cada clase termina con `if (typeof module !== "undefined") module.exports = Clase;` para que `node --test` la cargue con `require`.
- Las respuestas se guardan solo en memoria, dentro de `QuizSession` (RF-11). No se usa localStorage ni sessionStorage.
- Las clases de lógica (`Texts`, `Recommender`, `ResultBuilder`, `QuizSession`) no tocan la página. Solo `QuizView` y `App` la tocan.

## Archivos y clases
| Archivo | Clase | Responsabilidad |
|---|---|---|
| `index.html` | — | Estructura de la página y carga de los scripts en orden |
| `css/styles.css` | — | Estilos para móvil primero (375 px), botones grandes y foco visible |
| `js/Texts.js` | `Texts` | Todos los textos literales de la spec. Sin lógica |
| `js/Recommender.js` | `Recommender` | Decide si conviene un chat o un proyecto |
| `js/ResultBuilder.js` | `ResultBuilder` | Prepara el resultado: recomendación con explicación, motivo, primer paso y aviso |
| `js/QuizSession.js` | `QuizSession` | Respuestas en memoria y pregunta actual: avanzar, volver atrás, empezar de nuevo y texto de progreso |
| `js/QuizView.js` | `QuizView` | Pinta la pregunta y sus tres botones, «Atrás», el resultado y «Empezar de nuevo». Desactiva los botones al pulsar y mueve el foco |
| `js/App.js` | `App` | Conecta la vista con la lógica al cargar la página |

## Textos (literales de la spec)
- P1: «¿Vas a volver a este tema otro día?»
- P2: «¿Vas a usar los mismos documentos o datos varias veces?»
- P3: «¿Quieres que la IA te responda siempre de una forma concreta?»
- P4: «¿Tiene varias partes o pasos?»
- Botones: «Sí», «No», «No lo sé», «Atrás», «Empezar de nuevo».
- En cada pregunta: «Pregunta N de 4» y «Piensa en lo que quieres hacer con la IA».
- Recomendación y explicación, chat: «Te basta con un chat: una conversación para algo puntual.»
- Recomendación y explicación, proyecto: «Te conviene un proyecto: un espacio donde la IA recuerda tus instrucciones y documentos.»
- Motivo, proyecto (una frase por cada «Sí», en orden de P1 a P4, una por línea):
  - P1: «Vas a volver a este tema.»
  - P2: «Vas a reutilizar los mismos documentos.»
  - P3: «Quieres respuestas siempre con el mismo estilo.»
  - P4: «Tiene varias partes.»
- Motivo, chat sin ningún «Sí»: «Parece algo que se resuelve de una vez.»
- Motivo, chat con un «Sí»: «Solo una de tus respuestas apunta a un proyecto, así que un chat es suficiente.»
- Primer paso, chat: «Abre un chat nuevo y explica qué necesitas, para qué y cómo lo quieres.»
- Primer paso, proyecto: «Busca en tu IA la opción de crear un proyecto. Si no la tiene, abre un chat solo para este tema.»
- Aviso: «No escribas nunca contraseñas ni datos bancarios en una IA.»

## Cómo se decide el resultado
```
decide(answers):                          // 4 valores: "yes" | "no" | "unknown"
  yesCount = número de answers == "yes"   // "unknown" cuenta como "no" (RF-5)
  if yesCount >= 2: return "project"      // RF-3
  return "chat"                           // RF-4

buildReason(answers, result):             // devuelve una lista: una línea por frase
  if result == "project":
    return [Texts.reasonProject[i] for i in 0..3 if answers[i] == "yes"]  // orden P1→P4
  if yesCount == 0: return [Texts.reasonChatNone]
  return [Texts.reasonChatOne]

build(answers):
  result = decide(answers)
  return { recommendation: Texts.recommendation[result],
           reason: buildReason(answers, result),
           firstStep: Texts.firstStep[result],
           warning: Texts.warning }
```
Sesión:
```
answer(value): if finished, ignorar; answers[current] = value; current += 1
back():        if current == 0, ignorar; current -= 1; borrar answers[current..]
restart():     answers = []; current = 0
progress():    "Pregunta " + (current + 1) + " de 4"
finished:      current == 4
canGoBack:     current >= 1               // de P2 a P4 y en el resultado (RF-7)
```
Vista:
```
al pulsar un botón de respuesta: desactivar los tres (RF-12); session.answer(v); render()
render(): pinta la pregunta o el resultado; el foco pasa a su texto (tabindex="-1" + focus())
```

## Qué clase y qué test cubre cada RF
| RF | Clase | Test |
|---|---|---|
| RF-1 Preguntas de una en una con «Sí», «No», «No lo sé» | `Texts`, `QuizView` | `Texts.test.js`: hay 4 preguntas con el texto literal. A mano: se ve una sola pregunta con 3 botones |
| RF-2 Guarda la respuesta y avanza; tras P4, el resultado | `QuizSession` | `QuizSession.test.js`: avanza de una en una, termina tras P4 y luego ignora más respuestas |
| RF-3 Dos o más «Sí» dan proyecto | `Recommender` | `Recommender.test.js`: 2, 3 y 4 «Sí»; tareas de casa; viaje; límite |
| RF-4 Menos de dos «Sí» dan chat | `Recommender` | `Recommender.test.js`: 0 y 1 «Sí»; correo; factura; un solo «Sí» |
| RF-5 «No lo sé» cuenta como «No» | `Recommender` | `Recommender.test.js`: todo «No lo sé» da chat; límite (Sí, Sí, No lo sé, No lo sé) da proyecto |
| RF-6 Recomendación, explicación, motivo, primer paso y aviso | `ResultBuilder`, `Texts` | `ResultBuilder.test.js`: textos literales de chat y de proyecto; un motivo por cada «Sí» en orden de P1 a P4; motivo de chat con 0 y con 1 «Sí»; el aviso siempre aparece |
| RF-7 «Atrás» de P2 a P4 y en el resultado; borra esa respuesta y las siguientes | `QuizSession`, `QuizView` | `QuizSession.test.js`: canGoBack es falso en P1; «Atrás» borra esa respuesta y las siguientes; desde el resultado vuelve a P4; al cambiar, el resultado se calcula de nuevo |
| RF-8 «Empezar de nuevo» solo en el resultado, sin confirmación | `QuizSession`, `QuizView` | `QuizSession.test.js`: restart lo vacía y vuelve a P1. A mano: el botón solo sale en el resultado |
| RF-9 Solo botones, ningún campo donde escribir | `QuizView` | A mano y revisando el código: no hay `input` ni `textarea` |
| RF-10 «Pregunta N de 4» y «Piensa en lo que quieres hacer con la IA» | `QuizSession`, `Texts` | `QuizSession.test.js`: progress da de «Pregunta 1 de 4» a «Pregunta 4 de 4». `Texts.test.js`: frase literal |
| RF-11 Respuestas solo en memoria | `QuizSession` | `QuizSession.test.js`: una sesión nueva empieza vacía. Revisando el código: no se usa localStorage ni sessionStorage |
| RF-12 Botones desactivados tras pulsar, hasta la pantalla siguiente | `QuizView`, `QuizSession` | A mano: una doble pulsación rápida no salta preguntas. `QuizSession.test.js`: terminada, ignora más respuestas |

Además, `Texts.test.js` comprueba que ningún texto contiene «.md», «prompt», «token» ni «contexto».

Se prueban a mano en el navegador: los requisitos no funcionales (375 px; Tab, Enter y foco visible; el foco pasa al texto al cambiar de pantalla) y que al recargar la página se vuelve a P1.

## Alternativas descartadas
- **Módulos ES (`import`/`export`):** no funcionan al abrir `index.html` con doble clic.
- **Framework o archivo único:** `AGENTS.md` pide JavaScript puro y una clase por archivo, y se quiere entender todo el código.
- **localStorage o sessionStorage:** lo impide RF-11.
- **Textos repartidos por las clases:** si están todos en `Texts`, se comparan fácilmente con la spec y se prueban juntos.
- **Calcular el resultado en la vista:** no se podría probar con `node --test` (principio 5).
- **Conservar las respuestas siguientes al volver atrás:** lo impide RF-7.
- **Test automático que busque `input` o `localStorage` en el código:** se descartó; RF-9 y RF-11 se revisan a mano.
