/**
 * Textos que ve el usuario, copiados literalmente de la spec 001.
 * Están todos juntos para poder compararlos con la spec de un vistazo.
 * No tiene lógica: solo guarda textos.
 */
class Texts {
  /** Preguntas P1 a P4, en orden. */
  static questions = Object.freeze([
    "¿Vas a volver a este tema otro día?",
    "¿Vas a usar los mismos documentos o datos varias veces?",
    "¿Quieres que la IA te responda siempre de una forma concreta?",
    "¿Tiene varias partes o pasos?",
  ]);

  /** Texto de los tres botones de respuesta. */
  static answers = Object.freeze({ yes: "Sí", no: "No", unknown: "No lo sé" });

  /** Botón para volver a la pregunta anterior. */
  static back = "Atrás";

  /** Botón para borrar las respuestas y volver a P1. */
  static restart = "Empezar de nuevo";

  /** Ayuda que acompaña a cada pregunta. */
  static hint = "Piensa en lo que quieres hacer con la IA";

  /** Recomendación con su explicación, según el resultado. */
  static recommendation = Object.freeze({
    chat: "Te basta con un chat: una conversación para algo puntual.",
    project: "Te conviene un proyecto: un espacio donde la IA recuerda tus instrucciones y documentos.",
  });

  /** Motivo de proyecto: una frase por pregunta, en orden de P1 a P4. */
  static reasonProject = Object.freeze([
    "Vas a volver a este tema.",
    "Vas a reutilizar los mismos documentos.",
    "Quieres respuestas siempre con el mismo estilo.",
    "Tiene varias partes.",
  ]);

  /** Motivo de chat cuando no hay ningún «Sí». */
  static reasonChatNone = "Parece algo que se resuelve de una vez.";

  /** Motivo de chat cuando hay un solo «Sí». */
  static reasonChatOne = "Solo una de tus respuestas apunta a un proyecto, así que un chat es suficiente.";

  /** Primer paso que se propone, según el resultado. */
  static firstStep = Object.freeze({
    chat: "Abre un chat nuevo y explica qué necesitas, para qué y cómo lo quieres.",
    project: "Busca en tu IA la opción de crear un proyecto. Si no la tiene, abre un chat solo para este tema.",
  });

  /** Aviso de contraseñas que se muestra siempre con el resultado. */
  static warning = "No escribas nunca contraseñas ni datos bancarios en una IA.";
}

// En el navegador la clase queda global; en Node se exporta para los tests.
if (typeof module !== "undefined") module.exports = Texts;
