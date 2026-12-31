// Comprueba que los textos de la web coinciden literalmente con la spec 001
// y que ninguno usa palabras prohibidas en la interfaz.
const test = require("node:test");
const assert = require("node:assert/strict");
const Texts = require("../js/Texts.js");

test("hay 4 preguntas con el texto literal de la spec (RF-1)", () => {
  assert.deepEqual(Texts.questions, [
    "¿Vas a volver a este tema otro día?",
    "¿Vas a usar los mismos documentos o datos varias veces?",
    "¿Quieres que la IA te responda siempre de una forma concreta?",
    "¿Tiene varias partes o pasos?",
  ]);
});

test("los botones tienen el texto de la spec (RF-1, RF-7, RF-8)", () => {
  assert.deepEqual(Texts.answers, { yes: "Sí", no: "No", unknown: "No lo sé" });
  assert.equal(Texts.back, "Atrás");
  assert.equal(Texts.restart, "Empezar de nuevo");
});

test("la ayuda de cada pregunta es literal (RF-10)", () => {
  assert.equal(Texts.hint, "Piensa en lo que quieres hacer con la IA");
});

test("recomendación y explicación literales (RF-6)", () => {
  assert.deepEqual(Texts.recommendation, {
    chat: "Te basta con un chat: una conversación para algo puntual.",
    project: "Te conviene un proyecto: un espacio donde la IA recuerda tus instrucciones y documentos.",
  });
});

test("motivos literales, en orden de P1 a P4 (RF-6)", () => {
  assert.deepEqual(Texts.reasonProject, [
    "Vas a volver a este tema.",
    "Vas a reutilizar los mismos documentos.",
    "Quieres respuestas siempre con el mismo estilo.",
    "Tiene varias partes.",
  ]);
  assert.equal(Texts.reasonChatNone, "Parece algo que se resuelve de una vez.");
  assert.equal(
    Texts.reasonChatOne,
    "Solo una de tus respuestas apunta a un proyecto, así que un chat es suficiente."
  );
});

test("primer paso y aviso literales (RF-6)", () => {
  assert.deepEqual(Texts.firstStep, {
    chat: "Abre un chat nuevo y explica qué necesitas, para qué y cómo lo quieres.",
    project: "Busca en tu IA la opción de crear un proyecto. Si no la tiene, abre un chat solo para este tema.",
  });
  assert.equal(Texts.warning, "No escribas nunca contraseñas ni datos bancarios en una IA.");
});

test("ningún texto usa palabras prohibidas en la interfaz", () => {
  const forbidden = [".md", "prompt", "token", "contexto"];
  for (const text of collectStrings(Texts)) {
    for (const word of forbidden) {
      assert.ok(!text.toLowerCase().includes(word), `«${text}» contiene «${word}»`);
    }
  }
});

test("los textos no se pueden modificar por error", () => {
  assert.ok(Object.isFrozen(Texts.questions));
  assert.ok(Object.isFrozen(Texts.reasonProject));
  assert.ok(Object.isFrozen(Texts.recommendation));
});

// Recorre la clase y devuelve todos sus textos, estén donde estén.
function collectStrings(value) {
  if (typeof value === "string") return [value];
  if (value === null || (typeof value !== "object" && typeof value !== "function")) return [];
  return Object.getOwnPropertyNames(value)
    .filter((key) => !["length", "name", "prototype"].includes(key))
    .flatMap((key) => collectStrings(value[key]));
}
