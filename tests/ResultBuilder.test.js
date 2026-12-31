// Comprueba los textos del resultado según las respuestas (spec 001, RF-6).
const test = require("node:test");
const assert = require("node:assert/strict");
const ResultBuilder = require("../js/ResultBuilder.js");

const WARNING = "No escribas nunca contraseñas ni datos bancarios en una IA.";

test("resultado de chat sin ningún «Sí»: textos literales", () => {
  assert.deepEqual(ResultBuilder.build(["no", "unknown", "no", "no"]), {
    result: "chat",
    recommendation: "Te basta con un chat: una conversación para algo puntual.",
    reason: ["Parece algo que se resuelve de una vez."],
    firstStep: "Abre un chat nuevo y explica qué necesitas, para qué y cómo lo quieres.",
    warning: WARNING,
  });
});

test("resultado de chat con un «Sí»: motivo literal", () => {
  const built = ResultBuilder.build(["no", "no", "yes", "unknown"]);
  assert.equal(built.result, "chat");
  assert.deepEqual(built.reason, [
    "Solo una de tus respuestas apunta a un proyecto, así que un chat es suficiente.",
  ]);
});

test("resultado de proyecto: textos literales", () => {
  const built = ResultBuilder.build(["yes", "yes", "no", "yes"]);
  assert.equal(built.result, "project");
  assert.equal(
    built.recommendation,
    "Te conviene un proyecto: un espacio donde la IA recuerda tus instrucciones y documentos."
  );
  assert.equal(
    built.firstStep,
    "Busca en tu IA la opción de crear un proyecto. Si no la tiene, abre un chat solo para este tema."
  );
  assert.equal(built.warning, WARNING);
});

test("motivo de proyecto: una frase por cada «Sí», en orden de P1 a P4", () => {
  assert.deepEqual(ResultBuilder.build(["yes", "yes", "no", "yes"]).reason, [
    "Vas a volver a este tema.",
    "Vas a reutilizar los mismos documentos.",
    "Tiene varias partes.",
  ]);
  assert.deepEqual(ResultBuilder.build(["no", "unknown", "yes", "yes"]).reason, [
    "La IA necesita saber cosas de ti para ayudarte bien.",
    "Tiene varias partes.",
  ]);
  assert.equal(ResultBuilder.build(["yes", "yes", "yes", "yes"]).reason.length, 4);
});

test("el aviso de contraseñas aparece siempre", () => {
  const cases = [
    ["no", "no", "no", "no"],
    ["yes", "no", "no", "no"],
    ["yes", "yes", "unknown", "unknown"],
    ["yes", "yes", "yes", "yes"],
  ];
  for (const answers of cases) {
    assert.equal(ResultBuilder.build(answers).warning, WARNING);
  }
});
