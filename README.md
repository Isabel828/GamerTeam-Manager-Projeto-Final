## GamerTeam Manager

Projeto de linha de comando em **JavaScript / Node.js** para gerenciar jogadores e suas pontuações em memória.

<img src="docs/execucao.png" alt="Execução real do GamerTeam Manager no terminal" width="820">

*Execução real no terminal: cadastro de jogadores, atualização de pontos, média da equipe e busca.*

### Objetivo

Praticar estruturas de repetição, condicionais, arrays, objetos, funções e busca linear a partir de um cadastro interativo.

### Funcionalidades implementadas

| Opção | Ação |
| --- | --- |
| 1 | Sair do programa |
| 2 | Adicionar jogador (nome, função e pontuação) |
| 3 | Deletar jogador pelo nome |
| 4 | Calcular a média das pontuações |
| 5 | Acrescentar pontos à pontuação de um jogador |
| 6 | Buscar jogador pelo nome com busca linear |

O nome do jogador é convertido para maiúsculas nas operações de cadastro e busca. A entrada da pontuação passa por validação numérica. **Os registros ficam apenas em memória:** são perdidos ao encerrar a execução.

### Tecnologias

- JavaScript (CommonJS)
- Node.js
- Biblioteca [prompt-sync](https://www.npmjs.com/package/prompt-sync) para entradas no terminal

### Instalação e execução

Pré-requisito: Node.js e npm instalados.

```bash
git clone https://github.com/Isabel828/GamerTeam-Manager-Projeto-Final.git
cd GamerTeam-Manager-Projeto-Final
npm install
node sistemaDeGames.js
```

No menu exibido, informe o número de uma das seis opções.

### Estrutura principal

```text
GamerTeam-Manager-Projeto-Final/
├── sistemaDeGames.js    # Menu e funções do programa
├── package.json         # Dependência prompt-sync
├── package-lock.json
└── README.md
```

### Exemplo de utilização

Escolha `2`, informe nome, função e pontuação. Escolha `6` para buscar o jogador, `4` para conferir a média ou `5` para acrescentar pontos.

### Limitações e próximos passos

- Os dados não são persistidos em arquivo ou banco de dados.
- Não há suíte automatizada de testes no repositório.
- Próximos passos: tratar nomes repetidos, persistir os dados em arquivo JSON e adicionar testes automatizados.

### Autora

Isabel Conceição Sousa · [LinkedIn](https://www.linkedin.com/in/isabel-sousa-49b588197) · [GitHub](https://github.com/Isabel828)
