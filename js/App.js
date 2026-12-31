/**
 * Conecta la pantalla con la lógica: cuando el usuario pulsa algo, actualiza
 * la sesión y vuelve a pintar la pregunta o el resultado.
 */
class App {
  #session = new QuizSession();
  #view;

  /** @param {HTMLElement} root zona de la página donde se pinta */
  constructor(root) {
    this.#view = new QuizView(root, {
      onAnswer: (value) => this.#update(() => this.#session.answer(value)),
      onBack: () => this.#update(() => this.#session.back()),
      onRestart: () => this.#update(() => this.#session.restart()),
    });
  }

  /** Pinta P1 al abrir la página. */
  start() {
    // Al abrir no hay cambio de pregunta, así que el foco se queda donde lo pone el navegador.
    this.#render(false);
  }

  #update(action) {
    action();
    this.#render(true);
  }

  #render(moveFocus) {
    const session = this.#session;
    if (session.isFinished()) {
      this.#view.showResult(ResultBuilder.build(session.answers));
      return;
    }
    this.#view.showQuestion(
      {
        progress: session.progress(),
        question: Texts.questions[session.current],
        canGoBack: session.canGoBack(),
      },
      moveFocus
    );
  }
}

// Solo arranca en el navegador, donde existe la página.
if (typeof document !== "undefined") {
  new App(document.getElementById("screen")).start();
}
