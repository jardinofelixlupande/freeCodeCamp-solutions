# 🎯 Quiz Game — Jogo de Questionário em JavaScript

Exercício prático de JavaScript focado em manipulação de arrays,
objetos e funções com lógica aleatória.

## 📋 Sobre o Projeto

Implementação de um jogo de questionário onde o computador responde
perguntas aleatoriamente. O projeto cobre conceitos fundamentais de
JavaScript como estruturas de dados, funções puras e geração de
números aleatórios.

## 🧠 Conceitos Praticados

- Arrays de objetos (estruturação de dados)
- Funções com parâmetros e retorno de valores
- `Math.random()` e `Math.floor()` para aleatoriedade
- Template literals para mensagens dinâmicas
- Comparação estrita com `===`

## 🗂️ Estrutura dos Dados

Cada pergunta segue este formato:

```js
{
  category: "Quimica",
  question: "Qual é a nomenclatura de CH4?",
  choices: ["Butano", "Etano", "Metano"],
  answer: "Metano"
}
```

## ⚙️ Funções Implementadas

| Função | Parâmetro(s) | Retorna |
|---|---|---|
| `getRandomQuestion(questions)` | Array de perguntas | Objeto de pergunta aleatório |
| `getRandomComputerChoice(choices)` | Array de escolhas | String com a escolha aleatória |
| `getResults(questionObject, computerChoice)` | Pergunta + escolha | Mensagem de resultado |

## 🚀 Como Executar

```bash
# Clone o repositório
git clone https://github.com/jardinofelixlupande/freeCodeCamp-solutions.git

# abra com Node.js
node solution.js
```

## 📝 Exemplo de Saída
Categoria: Quimica  
Pergunta: Qual é a nomenclatura de CH4?  
Opções: ["Butano", "Etano", "Metano"]  
Computador escolheu: Etano  
A escolha do computador está errada. A resposta correta é: Metano

## 📚 User Stories Cumpridas

- [x] Array `questions` com pelo menos 5 objetos
- [x] Cada objeto contém `category`, `question`, `choices` e `answer`
- [x] `answer` sempre incluído no array `choices`
- [x] Função `getRandomQuestion`
- [x] Função `getRandomComputerChoice`
- [x] Função `getResults` com mensagens de feedback corretas

## 🛠️ Tecnologias

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

Feito como parte de um laboratório prático de JavaScript.
