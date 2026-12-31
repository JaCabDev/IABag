# AGENTS.md — IABag

Web que ayuda a personas no técnicas a saber qué necesitan de la IA y cómo usarla.
Funciona con cualquier IA: genera texto para copiar y pegar, no se conecta a ninguna.

## Stack y estructura
- HTML, CSS y JavaScript puros: sin frameworks, dependencias ni build.
- Código dividido en clases, con una sola responsabilidad y un archivo por clase.
- Las clases de lógica no tocan la página ni guardan datos: así se pueden probar. La interfaz va en clases aparte.
- `specs/`: una carpeta por funcionalidad. `docs/`: constitución. `tests/`: pruebas.

## Comandos
- Tests: `node --test`

## Convenciones
- Interfaz y documentación en español; código en inglés.
- Los textos los tiene que entender alguien que no sabe de informática.
- No usar en la interfaz: «.md», «prompt», «token», «contexto».
- Comentarios en español: cada clase y cada método público explica para qué sirve.
- Dentro del código, comentar el porqué de lo que no sea evidente, no lo que ya se lee.
- Nombres descriptivos y métodos cortos, que hagan una sola cosa.

## Forma de trabajar
- Proyecto con SDD: sin spec aprobada, no se escribe código.
- Una sola tarea cada vez. Al acabarla, para y espera.
- Al terminar, explica qué ha cambiado, por qué y qué debo revisar.
- Lee docs/constitution.md y la spec activa antes de tocar código.

## Memoria
- Al empezar, lee `MEMORY.md`.
- Al terminar cada tarea, actualízalo: estado, decisiones con su porqué y errores a evitar.
- No guardes nunca contraseñas, claves ni datos personales.

## Límites
- Siempre: avisar al usuario de la web de que no escriba contraseñas.
- Pregunta antes: crear archivos que no estén en el plan, instalar algo o cambiar cómo se guardan los datos.
- Nunca: hacer commits, push, merges ni crear o borrar ramas. Git lo llevo yo; solo puedes consultarlo (`git status`, `git diff`).
- Nunca: borrar, saltarse o debilitar un test para que pase.
- Nunca: enviar los datos del usuario fuera de su navegador.

## Verificación
- `node --test` en verde y prueba en el navegador, también a 375 px de ancho.