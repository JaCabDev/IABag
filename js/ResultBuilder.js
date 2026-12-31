/**
 * Prepara lo que se enseña en el resultado (RF-6): recomendación con su
 * explicación, motivo, primer paso y aviso de contraseñas. No toca la página.
 */
class ResultBuilder {
  // En el navegador, Texts y Recommender ya están cargados como globales;
  // en Node hay que pedirlos. Se guardan aquí para no crear nombres globales nuevos.
  static #texts = typeof module !== "undefined" ? require("./Texts.js") : Texts;
  static #recommender = typeof module !== "undefined" ? require("./Recommender.js") : Recommender;

  /**
   * Devuelve los textos del resultado para estas respuestas.
   * `reason` es una lista: la pantalla pinta una línea por frase.
   * @param {string[]} answers "yes" | "no" | "unknown", de P1 a P4
   */
  static build(answers) {
    const result = ResultBuilder.#recommender.decide(answers);
    return {
      result,
      recommendation: ResultBuilder.#texts.recommendation[result],
      reason: ResultBuilder.#buildReason(answers, result),
      firstStep: ResultBuilder.#texts.firstStep[result],
      warning: ResultBuilder.#texts.warning,
    };
  }

  // Proyecto: una frase por cada «Sí», en orden de P1 a P4.
  // Chat: solo puede haber 0 o 1 «Sí», y cada caso tiene su frase.
  static #buildReason(answers, result) {
    const texts = ResultBuilder.#texts;
    if (result === "project") {
      return texts.reasonProject.filter((_, index) => answers[index] === "yes");
    }
    const yesCount = ResultBuilder.#recommender.countYes(answers);
    return [yesCount === 0 ? texts.reasonChatNone : texts.reasonChatOne];
  }
}

// En el navegador la clase queda global; en Node se exporta para los tests.
if (typeof module !== "undefined") module.exports = ResultBuilder;
