## GamerTeam Manager

**Gerenciamento de jogadores e pontuações de uma equipe de e-sports**

`Node.js 20+` · `JavaScript (CommonJS)` · `prompt-sync` · `node:test` · `7 testes automatizados aprovados`

[Instalação](#instalação-e-execução) · [Funcionalidades](#funcionalidades) · [Exemplo](#exemplo-de-execução) · [Testes](#testes-automatizados)

<img src="docs/execucao.png" alt="Execução real do GamerTeam Manager no terminal" width="820">

Programa de linha de comando para cadastrar jogadores, registrar suas funções e pontuações, atualizar o ranking, calcular a média da equipe e buscar jogadores pelo nome. Projeto final de lógica de programação com JavaScript.

**Projeto final · Isabel Conceição Sousa**

### Sumário

- [Descrição do problema](#descrição-do-problema)
- [Objetivo do sistema](#objetivo-do-sistema)
- [Tecnologias](#tecnologias)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Instalação e execução](#instalação-e-execução)
- [Funcionalidades](#funcionalidades)
- [Modelo de dados](#modelo-de-dados)
- [Regras de negócio](#regras-de-negócio)
- [Exemplo de execução](#exemplo-de-execução)
- [Decisões de projeto](#decisões-de-projeto)
- [Testes automatizados](#testes-automatizados)
- [Limitações e próximos passos](#limitações-e-próximos-passos)

### Descrição do problema

Equipes amadoras de e-sports costumam acompanhar jogadores e pontuações em anotações soltas, o que dificulta saber o desempenho médio da equipe e atualizar o ranking depois de cada partida.

### Objetivo do sistema

- cadastrar jogadores com nome, função e pontuação;
- remover jogadores da equipe;
- acrescentar pontos após cada partida;
- calcular a média de pontuação da equipe;
- buscar um jogador pelo nome.

### Tecnologias

| Tecnologia | Uso |
|---|---|
| Node.js 20 ou superior | Execução do programa e dos testes |
| JavaScript (CommonJS) | Linguagem do projeto |
| prompt-sync 4.2 | Leitura das entradas no terminal |
| node:test | Executor de testes nativo do Node.js |

### Estrutura de pastas

```
GamerTeam-Manager-Projeto-Final/
├── sistemaDeGames.js          # Menu e funções do programa
├── tests/
│   ├── sistema.test.js        # Testes automatizados
│   └── prompt-simulado.js     # Simula as respostas digitadas nos testes
├── docs/
│   └── execucao.png           # Captura da execução
├── package.json
└── README.md
```

### Instalação e execução

**Pré-requisitos:** Git, Node.js 20 ou superior e npm.

```bash
git clone https://github.com/Isabel828/GamerTeam-Manager-Projeto-Final.git
cd GamerTeam-Manager-Projeto-Final
npm install
npm start
```

### Funcionalidades

| Opção | Ação | Função |
|---|---|---|
| 1 | Sair do programa | laço principal |
| 2 | Adicionar jogadores (digite `0` no nome para voltar ao menu) | `adicionarJogador()` |
| 3 | Deletar jogador pelo nome | `deletarJogador()` |
| 4 | Calcular a média das pontuações | `calcularMedia()` |
| 5 | Acrescentar pontos a um jogador | `AtualizarPontos()` |
| 6 | Buscar jogador pelo nome (busca linear) | `buscarJogador()` |

### Modelo de dados

Cada jogador é um objeto guardado no array `time`:

| Campo | Tipo | Descrição |
|---|---|---|
| `nome` | texto | Convertido para maiúsculas no cadastro |
| `funcaoDoJ` | texto | Função na equipe, como Suporte ou Atirador |
| `pontuacaoDoJ` | número | Pontuação acumulada |

### Regras de negócio

- O nome é sempre armazenado em maiúsculas; a busca e a atualização não diferenciam maiúsculas de minúsculas.
- A pontuação precisa ser numérica; um valor inválido interrompe o cadastro.
- A média só é calculada se houver ao menos um jogador.
- Pontos ganhos são somados à pontuação atual do jogador.
- Opções fora do menu exibem `opção inválida`.

### Exemplo de execução

Trecho da execução mostrada na imagem acima (o menu, repetido a cada operação, foi omitido):

```
opção: 5
--- ATUALIZAÇÃO DE RANKING ---
DIGITE O NOME DO JOGADOR: ANA
ANA
PONTUAÇÃO ATUAL: 80
DIGITE A PONTUAÇÃO QUE ELE GANHOU: 10
SUCESSO! A pontuação de ANA subiu para: 90 pontos

opção: 4
MEDIA DA EQUIPE É: 92.5

opção: 6
DIGITE O NOME DO JOGADOR QUE DESEJA BUSCAR: bruno
JOGADOR ENCONTRADO!
Nome: BRUNO | Função: Atirador | Pontos: 95
```

### Decisões de projeto

| Decisão | Motivo |
|---|---|
| Dados em array de objetos | Pratica estruturas de dados básicas do JavaScript |
| Busca linear | Objetivo didático do projeto; adequada para equipes pequenas |
| Nomes em maiúsculas | Evita duplicidade por diferença de escrita na busca |
| Testes com prompt simulado | Permitem testar o programa interativo sem alterar o código original |

### Testes automatizados

```bash
npm test
```

Resultado da última execução: **7 testes, 7 aprovados, 0 falhas**.

| Teste | O que verifica |
|---|---|
| Cadastro | Inclusão de jogadores com nome em maiúsculas |
| Média | Cálculo da média da equipe (87,5 para 80 e 95 pontos) |
| Atualização | Soma dos pontos ganhos à pontuação atual |
| Busca | Localização do jogador sem diferenciar maiúsculas |
| Remoção | Exclusão do jogador pelo nome |
| Equipe vazia | Mensagem ao calcular a média sem jogadores |
| Menu | Rejeição de opção inexistente |

### Limitações e próximos passos

- Os dados ficam apenas em memória e são perdidos ao sair; o próximo passo é salvar em arquivo JSON.
- Não há tratamento de nomes repetidos.
- Evoluções possíveis: ranking ordenado por pontuação e versão como API REST com Express.

### Autora

Isabel Conceição Sousa · [LinkedIn](https://www.linkedin.com/in/isabel-sousa-49b588197) · [GitHub](https://github.com/Isabel828)
