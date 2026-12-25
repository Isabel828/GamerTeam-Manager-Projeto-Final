// Substitui o prompt-sync por respostas pré-definidas (variável RESPOSTAS, em JSON),
// permitindo testar o programa sem digitação no terminal.
const Module = require('module');
const respostas = JSON.parse(process.env.RESPOSTAS || '[]');
const carregarOriginal = Module._load;
Module._load = function (pedido, ...resto) {
  if (pedido === 'prompt-sync') {
    return () => (pergunta) => {
      const resposta = respostas.shift() ?? '1';
      process.stdout.write(pergunta + resposta + '\n');
      return resposta;
    };
  }
  return carregarOriginal.call(this, pedido, ...resto);
};
