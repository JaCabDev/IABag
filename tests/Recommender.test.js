// Comprueba cómo se decide entre chat y proyecto (spec 001, RF-3, RF-4 y RF-5).
const test = require("node:test");
const assert = require("node:assert/strict");
const Recommender = require("../js/Recommender.js");

test("0 y 1 «Sí» recomiendan chat (RF-4)", () => {
  assert.equal(Recommender.decide(["no", "no", "no", "no"]), "chat");
  assert.equal(Recommender.decide(["no", "no", "yes", "no"]), "chat");
});

test("2, 3 y 4 «Sí» recomiendan proyecto (RF-3)", () => {
  assert.equal(Recommender.decide(["yes", "no", "no", "yes"]), "project");
  assert.equal(Recommender.decide(["yes", "yes", "no", "yes"]), "project");
  assert.equal(Recommender.decide(["yes", "yes", "yes", "yes"]), "project");
});

test("«No lo sé» cuenta como «No» (RF-5)", () => {
  assert.equal(Recommender.countYes(["unknown", "yes", "unknown", "no"]), 1);
  assert.equal(Recommender.decide(["unknown", "yes", "unknown", "unknown"]), "chat");
});

// Casos de prueba de la spec, literales (P1, P2, P3, P4).
const specCases = [
  ["Traducir un correo", ["no", "no", "no", "no"], "chat"],
  ["Factura de hoy", ["no", "no", "no", "no"], "chat"],
  ["Tareas de casa cada semana", ["yes", "yes", "yes", "yes"], "project"],
  ["Viaje de dos meses", ["yes", "yes", "yes", "yes"], "project"],
  ["Un consejo puntual sobre tu caso", ["no", "no", "yes", "no"], "chat"],
  ["Un solo «Sí»", ["yes", "no", "no", "no"], "chat"],
  ["Límite", ["yes", "yes", "unknown", "unknown"], "project"],
  ["Todo «No lo sé»", ["unknown", "unknown", "unknown", "unknown"], "chat"],
];

for (const [name, answers, expected] of specCases) {
  test(`caso de la spec: ${name} → ${expected}`, () => {
    assert.equal(Recommender.decide(answers), expected);
  });
}
