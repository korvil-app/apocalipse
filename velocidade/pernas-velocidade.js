// Pernas e velocidade — apocalipse. apocalipse pernas: velocidade do sistema, sempre deixando tudo mais rápido.
// Compactado por fora, extenso por dentro, tudo ligado pelo konector.
(function (global) {
  "use strict";
  var modo = { ia: "apocalipse", nome: "Pernas e velocidade", descricao: "apocalipse pernas: velocidade do sistema, sempre deixando tudo mais rápido",
    passos: ["mover rápido", "paralelo quando dá", "não travar"], ligaCom: ["omega", "sok"] };
  function executar(entrada) {
    return { modo: modo, entrada: entrada || {}, feito: true };
  }
  var api = { modo: modo, executar: executar };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.KorvilParte = global.KorvilParte || {};
  global.KorvilParte["apocalipse/pernas-velocidade"] = api;
})(typeof window !== "undefined" ? window : globalThis);
