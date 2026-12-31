/**
 * Pinta en la página la pregunta actual o el resultado y avisa de lo que pulsa el usuario.
 * No decide nada: recibe los datos ya preparados y llama a las funciones que le pasan.
 */
class QuizView {
  // En el navegador, Texts ya está cargado como global.
  static #texts = typeof module !== "undefined" ? require("./Texts.js") : Texts;

  #root;
  #handlers;

  /**
   * @param {HTMLElement} root zona de la página donde se pinta
   * @param {{onAnswer: Function, onBack: Function, onRestart: Function}} handlers
   */
  constructor(root, handlers) {
    this.#root = root;
    this.#handlers = handlers;
  }

  /**
   * Pinta una pregunta con su progreso, la ayuda y los tres botones (RF-1, RF-9, RF-10).
   * @param {{progress: string, question: string, canGoBack: boolean}} data
   * @param {boolean} moveFocus si el foco pasa al texto de la pregunta
   */
  showQuestion({ progress, question, canGoBack }, moveFocus) {
    const texts = QuizView.#texts;
    const heading = this.#element("h2", "screen__heading", question);
    this.#replace([
      this.#element("p", "screen__progress", progress),
      heading,
      this.#element("p", "screen__hint", texts.hint),
      this.#answerButtons(),
      this.#actions(canGoBack, false),
    ]);
    if (moveFocus) this.#focus(heading);
  }

  /**
   * Pinta el resultado: recomendación, motivo (una línea por frase), primer paso y aviso (RF-6).
   * @param {{recommendation: string, reason: string[], firstStep: string, warning: string}} result
   */
  showResult({ recommendation, reason, firstStep, warning }) {
    const heading = this.#element("h2", "screen__heading", recommendation);
    const reasonBlock = this.#element("div", "screen__reason");
    reason.forEach((line) => reasonBlock.append(this.#element("p", "", line)));
    const warningBlock = this.#element("p", "screen__warning", warning);
    warningBlock.setAttribute("role", "note");
    this.#replace([
      heading,
      reasonBlock,
      this.#element("p", "screen__step", firstStep),
      warningBlock,
      this.#actions(true, true),
    ]);
    this.#focus(heading);
  }

  // Los tres botones de respuesta. Al pulsar uno se desactivan todos, para que
  // una doble pulsación rápida no responda también a la pregunta siguiente (RF-12).
  #answerButtons() {
    const group = this.#element("div", "screen__answers");
    const buttons = Object.entries(QuizView.#texts.answers).map(([value, label]) =>
      this.#button(label, "button", () => {
        buttons.forEach((button) => (button.disabled = true));
        this.#handlers.onAnswer(value);
      })
    );
    group.append(...buttons);
    return group;
  }

  // «Atrás» de P2 a P4 y en el resultado (RF-7); «Empezar de nuevo» solo en el resultado (RF-8).
  #actions(canGoBack, isResult) {
    const texts = QuizView.#texts;
    const group = this.#element("div", "screen__actions");
    if (canGoBack) {
      group.append(this.#button(texts.back, "button button--secondary", this.#handlers.onBack));
    }
    if (isResult) {
      group.append(this.#button(texts.restart, "button", this.#handlers.onRestart));
    }
    return group;
  }

  #button(label, className, onClick) {
    const button = this.#element("button", className, label);
    button.type = "button";
    button.addEventListener("click", onClick);
    return button;
  }

  // Se usa textContent y no innerHTML: los textos nunca se interpretan como código.
  #element(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  #replace(children) {
    this.#root.replaceChildren(...children);
  }

  // El texto recibe el foco para que el lector de pantalla lo lea y Tab siga desde ahí.
  #focus(element) {
    element.tabIndex = -1;
    element.focus();
  }
}

// En el navegador la clase queda global; en Node se exporta.
if (typeof module !== "undefined") module.exports = QuizView;
