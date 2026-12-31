# Spec 001 — ¿Chat o proyecto?
Estado: implementada

## Contexto y objetivo
Quien no conoce bien la IA suele usar un chat para todo y repite lo mismo cada vez.
Con unas preguntas sencillas, IABag le dice si le conviene un chat o un proyecto, por qué y cómo empezar.

## Usuarios
Personas sin conocimientos técnicos, usen la IA que usen.

## Definiciones
- Chat: conversación para algo puntual.
- Proyecto: espacio al que se vuelve, con las mismas instrucciones y documentos.
- P1: ¿Vas a volver a este tema otro día?
- P2: ¿Vas a usar los mismos documentos o datos varias veces?
- P3: ¿La IA necesita saber cosas de ti para ayudarte?
- P4: ¿Tiene varias partes o pasos?

## Requisitos funcionales
- RF-1: EL SISTEMA muestra las preguntas P1 a P4 de una en una, con los botones «Sí», «No» y «No lo sé».
- RF-2: CUANDO el usuario pulsa un botón, EL SISTEMA guarda esa respuesta y pasa a la siguiente pregunta o, tras P4, al resultado.
- RF-3: CUANDO hay dos o más respuestas «Sí», EL SISTEMA recomienda un proyecto.
- RF-4: CUANDO hay menos de dos respuestas «Sí», EL SISTEMA recomienda un chat.
- RF-5: SI la respuesta es «No lo sé», ENTONCES EL SISTEMA la cuenta como «No».
- RF-6: CUANDO muestra el resultado, EL SISTEMA enseña la recomendación, su explicación, el motivo, el primer paso y el aviso de contraseñas, con los textos de «Textos».
- RF-7: CUANDO el usuario pulsa «Atrás» (de P2 a P4 y en el resultado), EL SISTEMA vuelve a la pregunta anterior y borra su respuesta y las siguientes.
- RF-8: CUANDO el usuario pulsa «Empezar de nuevo» (solo en el resultado), EL SISTEMA borra las respuestas y muestra P1, sin pedir confirmación.
- RF-9: EL SISTEMA solo admite respuestas con esos botones; no hay ningún campo donde escribir.
- RF-10: EL SISTEMA muestra en cada pregunta «Pregunta N de 4» y «Piensa en lo que quieres hacer con la IA».
- RF-11: EL SISTEMA mantiene las respuestas solo en memoria.
- RF-12: CUANDO el usuario pulsa un botón de respuesta, EL SISTEMA desactiva los tres botones hasta mostrar la pregunta siguiente o el resultado.

## Textos
- Recomendación y explicación, chat: «Te basta con un chat: una conversación para algo puntual.»
- Recomendación y explicación, proyecto: «Te conviene un proyecto: un espacio donde la IA recuerda tus instrucciones y documentos.»
- Motivo, proyecto (una frase por cada «Sí», en orden de P1 a P4, una por línea):
  - P1: «Vas a volver a este tema.»
  - P2: «Vas a reutilizar los mismos documentos.»
  - P3: «La IA necesita saber cosas de ti para ayudarte bien.»
  - P4: «Tiene varias partes.»
- Motivo, chat sin ningún «Sí»: «Parece algo que se resuelve de una vez.»
- Motivo, chat con un «Sí»: «Solo una de tus respuestas apunta a un proyecto, así que un chat es suficiente.»
- Primer paso, chat: «Abre un chat nuevo y explica qué necesitas, para qué y cómo lo quieres.»
- Primer paso, proyecto: «Busca en tu IA la opción de crear un proyecto. Si no la tiene, abre un chat solo para este tema.»
- Aviso: «No escribas nunca contraseñas ni datos bancarios en una IA.»

## Casos de prueba (P1, P2, P3, P4)
- Traducir un correo: No, No, No, No → chat
- Factura de hoy: No, No, No, No → chat
- Tareas de casa cada semana: Sí, Sí, Sí, Sí → proyecto
- Viaje de dos meses: Sí, Sí, Sí, Sí → proyecto
- Un consejo puntual sobre tu caso: No, No, Sí, No → chat
- Un solo «Sí»: Sí, No, No, No → chat
- Límite: Sí, Sí, No lo sé, No lo sé → proyecto
- Todo «No lo sé» → chat

## Requisitos no funcionales
- Se puede usar en un móvil de 375 px de ancho.
- Se puede usar solo con el teclado: Tab recorre los botones, Enter los pulsa y siempre se ve cuál está seleccionado.
- Al cambiar de pregunta o mostrar el resultado, el foco pasa a su texto.

## Casos límite
- Cambia una respuesta con «Atrás»: el resultado se calcula de nuevo.
- Recarga la página: empieza desde P1.

## Fuera de alcance
- Preguntar si su IA permite proyectos y ayudar a prepararlo (spec 002).
- Guardar respuestas al cerrar y leer documentos.
- El botón atrás del navegador y el uso sin JavaScript.

## Criterios de finalización
- Todos los RF comprobados.
- Todos los casos de prueba dan el resultado indicado.

## Dudas abiertas
- Ninguna.
