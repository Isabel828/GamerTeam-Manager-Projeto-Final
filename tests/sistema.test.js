const { test } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');

const raiz = path.join(__dirname, '..');

function executar(respostas) {
  return execFileSync(process.execPath, ['-r', './tests/prompt-simulado.js', 'sistemaDeGames.js'], {
    cwd: raiz,
    env: { ...process.env, RESPOSTAS: JSON.stringify(respostas) },
    encoding: 'utf-8',
    timeout: 10000,
  });
}

const cadastrarDois = ['2', 'Ana', 'Suporte', '80', 'Bruno', 'Atirador', '95', '0'];

test('cadastra jogadores com o nome em maiúsculas', () => {
  const saida = executar([...cadastrarDois, '1']);
  assert.match(saida, /JOGADOR ADICIONADO COM SUCESSO! ANA/);
  assert.match(saida, /Nome: BRUNO \| Atirador\|95/);
});

test('calcula a média das pontuações da equipe', () => {
  assert.match(executar([...cadastrarDois, '4', '1']), /MEDIA DA EQUIPE É: 87.5/);
});

test('acrescenta pontos ao jogador informado', () => {
  const saida = executar([...cadastrarDois, '5', 'ANA', '10', '1']);
  assert.match(saida, /A pontuação de ANA subiu para: 90 pontos/);
});

test('encontra jogador pela busca sem diferenciar maiúsculas', () => {
  const saida = executar([...cadastrarDois, '6', 'bruno', '1']);
  assert.match(saida, /JOGADOR ENCONTRADO!/);
  assert.match(saida, /Função: Atirador \| Pontos: 95/);
});

test('remove jogador pelo nome', () => {
  const saida = executar([...cadastrarDois, '3', 'ANA', '1']);
  assert.match(saida, /JOGADOR DELETADO COM SUCESSO!!/);
});

test('informa quando não há jogadores para calcular a média', () => {
  assert.match(executar(['4', '1']), /não ha jogadores para calcular a média/);
});

test('rejeita opção inexistente do menu', () => {
  assert.match(executar(['9', '1']), /opção inválida/);
});
