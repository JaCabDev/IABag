// Comprueba el recorrido por las preguntas (spec 001, RF-2, RF-7, RF-8, RF-10, RF-11).
const test = require("node:test");
const assert = require("node:assert/strict");
const QuizSession = require("../js/QuizSession.js");
const Recommender = require("../js/Recommender.js");

function answered(...values) {
  const session = new QuizSession();
  values.forEach((value) => session.answer(value));
  return session;
}

test("una sesión nueva empieza vacía, en P1 (RF-11)", () => {
  const session = new QuizSession();
  assert.deepEqual(session.answers, []);
  assert.equal(session.current, 0);
  assert.equal(session.isFinished(), false);
});

test("avanza de una en una y termina tras P4 (RF-2)", () => {
  const session = new QuizSession();
  ["yes", "no", "unknown"].forEach((value, index) => {
    session.answer(value);
    assert.equal(session.current, index + 1);
    assert.equal(session.isFinished(), false);
  });
  session.answer("yes");
  assert.equal(session.isFinished(), true);
  assert.deepEqual(session.answers, ["yes", "no", "unknown", "yes"]);
});

test("una vez terminada, ignora más respuestas (RF-2, RF-12)", () => {
  const session = answered("yes", "yes", "yes", "yes");
  session.answer("no");
  assert.deepEqual(session.answers, ["yes", "yes", "yes", "yes"]);
});

test("«Atrás» no está en P1 y sí de P2 a P4 y en el resultado (RF-7)", () => {
  const session = new QuizSession();
  assert.equal(session.canGoBack(), false);
  for (let i = 0; i < 4; i++) {
    session.answer("no");
    assert.equal(session.canGoBack(), true);
  }
});

test("«Atrás» en P1 no hace nada (RF-7)", () => {
  const session = new QuizSession();
  session.back();
  assert.equal(session.current, 0);
});

test("«Atrás» vuelve a la anterior y borra su respuesta y las siguientes (RF-7)", () => {
  const session = answered("yes", "no", "unknown");
  session.back();
  assert.equal(session.current, 2);
  assert.deepEqual(session.answers, ["yes", "no"]);
  session.back();
  assert.deepEqual(session.answers, ["yes"]);
});

test("«Atrás» desde el resultado vuelve a P4 y borra su respuesta (RF-7)", () => {
  const session = answered("yes", "yes", "no", "yes");
  session.back();
  assert.equal(session.isFinished(), false);
  assert.equal(session.current, 3);
  assert.deepEqual(session.answers, ["yes", "yes", "no"]);
});

test("al cambiar una respuesta con «Atrás», el resultado se calcula de nuevo", () => {
  const session = answered("yes", "no", "no", "yes");
  assert.equal(Recommender.decide(session.answers), "project");
  session.back();
  session.answer("no");
  assert.equal(Recommender.decide(session.answers), "chat");
});

test("«Empezar de nuevo» lo vacía y vuelve a P1 (RF-8)", () => {
  const session = answered("yes", "yes", "yes", "yes");
  session.restart();
  assert.deepEqual(session.answers, []);
  assert.equal(session.current, 0);
});

test("progreso de «Pregunta 1 de 4» a «Pregunta 4 de 4» (RF-10)", () => {
  const session = new QuizSession();
  for (let n = 1; n <= 4; n++) {
    assert.equal(session.progress(), `Pregunta ${n} de 4`);
    session.answer("no");
  }
});

test("las respuestas que se leen no cambian la sesión", () => {
  const session = answered("yes");
  session.answers.push("no");
  assert.deepEqual(session.answers, ["yes"]);
});
