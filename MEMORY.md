# MEMORY.md — IABag

Memoria del proyecto entre sesiones. Máximo 50 líneas: resume o elimina lo que ya no aporte.

## Estado actual
- Fase de diseño. Hechos: README.md, AGENTS.md y constitución. No hay código.
- Spec 001 aprobada (RF-1 a RF-12). Plan 001 aprobado. Tareas en `specs/001-chat-o-proyecto/tasks.md` (T1–T9). Hechas: T1 (`js/Texts.js`) y T2 (`js/Recommender.js`) y T3 (`js/ResultBuilder.js`); 23 tests en verde.

## Decisiones (y por qué)
- Sirve para cualquier IA: porque ha de ser para cualquier persona.
- Genera una ficha y una memoria para copiar y pegar: es lo único que funciona en todas las IA.
- Empieza por recomendar chat o proyecto: si se elige mal, todo lo demás se complica: se repite el contexto o se mezclan temas.
- Sin framework: la primera versión es pequeña y quiero entender todo el código.
- Será una web instalable en GitHub Pages: se abre con un enlace, sin instalar nada.
- Spec 001 (RF-9): solo se responde con botones generados «Sí», «No», «No lo sé», sin campos de texto: más fácil para no técnicos y nadie puede escribir datos sensibles.
- Plan 001: `<script>` clásicos con `module.exports` condicional, porque la web se abre con doble clic (los módulos no cargan desde archivo local) y aun así se prueba con `node --test`.
- Textos literales de la spec en una sola clase `Texts`: se comparan fácilmente con la spec.

## Aprendizajes y errores a evitar
- Dependencias entre clases: campo `static #` con `require` en Node o la global en el navegador; nunca `const` de nivel superior (en scripts clásicos chocan entre archivos).
- El shell es bash: usar `tail`, no `Select-Object`.
- «Pregunta N de 4» no está en `Texts`: lo construye `QuizSession.progress()` (T4), como dice el plan.
- Leer MEMORY.md al empezar cada sesión, como pide AGENTS.md (se olvidó una vez).

## Próximos pasos
1. T4 de `tasks.md` (QuizSession), cuando se apruebe; luego una tarea cada vez.
2. Más adelante: convertir PDF y Excel a texto. Las fotos, después.