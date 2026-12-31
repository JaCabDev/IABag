/**
 * Decide si al usuario le conviene un chat o un proyecto según sus respuestas.
 * Las respuestas son "yes", "no" o "unknown" (No lo sé). No toca la página.
 */
class Recommender {
  /** Respuestas «Sí» necesarias para recomendar un proyecto (RF-3). */
  static PROJECT_THRESHOLD = 2;

  /**
   * Cuenta las respuestas «Sí». «No lo sé» no suma, porque cuenta como «No» (RF-5).
   * @param {string[]} answers
   * @returns {number}
   */
  static countYes(answers) {
    return answers.filter((answer) => answer === "yes").length;
  }

  /**
   * Devuelve "project" con dos o más «Sí» (RF-3) y "chat" en otro caso (RF-4).
   * @param {string[]} answers
   * @returns {"chat" | "project"}
   */
  static decide(answers) {
    return Recommender.countYes(answers) >= Recommender.PROJECT_THRESHOLD ? "project" : "chat";
  }
}

// En el navegador la clase queda global; en Node se exporta para los tests.
if (typeof module !== "undefined") module.exports = Recommender;
