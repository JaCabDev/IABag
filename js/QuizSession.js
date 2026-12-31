/**
 * Lleva el recorrido por las preguntas: qué se ha respondido y en cuál se está.
 * Guarda las respuestas solo en memoria (RF-11): al recargar, se pierden.
 * No toca la página.
 */
class QuizSession {
  /** Número de preguntas (P1 a P4). */
  static TOTAL = 4;

  #answers = [];

  /** Respuestas dadas hasta ahora ("yes" | "no" | "unknown"). Es una copia. */
  get answers() {
    return [...this.#answers];
  }

  /** Índice de la pregunta actual: 0 es P1; 4 es el resultado. */
  get current() {
    return this.#answers.length;
  }

  /** Indica si ya se han respondido las 4 preguntas. */
  isFinished() {
    return this.current === QuizSession.TOTAL;
  }

  /** Indica si se muestra «Atrás»: de P2 a P4 y en el resultado (RF-7). */
  canGoBack() {
    return this.current > 0;
  }

  /** Guarda la respuesta y pasa a la siguiente pregunta (RF-2). Terminada, no hace nada. */
  answer(value) {
    if (this.isFinished()) return;
    this.#answers.push(value);
  }

  /**
   * Vuelve a la pregunta anterior y borra su respuesta (RF-7).
   * Como solo se responde en orden, no hay respuestas detrás que borrar.
   */
  back() {
    if (!this.canGoBack()) return;
    this.#answers.pop();
  }

  /** Borra todas las respuestas y vuelve a P1 (RF-8). */
  restart() {
    this.#answers = [];
  }

  /** Texto de progreso de la pregunta actual: «Pregunta N de 4» (RF-10). */
  progress() {
    return `Pregunta ${this.current + 1} de ${QuizSession.TOTAL}`;
  }
}

// En el navegador la clase queda global; en Node se exporta para los tests.
if (typeof module !== "undefined") module.exports = QuizSession;
