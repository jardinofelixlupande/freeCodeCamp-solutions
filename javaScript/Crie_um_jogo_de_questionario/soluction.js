//EXERCICO: Crie um jogo de questionários (freeCodeCamp/javaScript-v9/2026)
//16/05/2026

const questions = [
  {
    category: "Português",
    question: "Oque é adjectivo?",
    choices: [
      "É um verbo",
      "É sinonimo de nome",
      "Palavra que qualifica um substantivo",
    ],
    answer: "Palavra que qualifica um substantivo",
  },
  {
    category: "Biologia",
    question: "Oque é uma célula?",
    choices: [
      "Unidade básica dos seres vivos",
      "ciclo da vida",
      "Microorganismo",
    ],
    answer: "Unidade básica dos seres vivos",
  },
  {
    category: "Quimica",
    question: "Qual é a nomenclatura de CH4?",
    choices: ["Butano", "Etano", "Metano"],
    answer: "Metano",
  },
  {
    category: "Matemática",
    question: "Oque é quociente?",
    choices: [
      "resultado de uma raiz quadrada",
      "Resultado de uma divisão",
      "Resultado de adição",
    ],
    answer: "Resultado de uma divisão",
  },
  {
    category: "Física",
    question: "Oque é resistência eletrica?",
    choices: [
      "Força que empura a corrente",
      "Carga eletrica",
      "Oposição da corrente eletrica",
    ],
    answer: "Oposição da corrente eletrica",
  },
];

//Abaixo usei arrow functions, mas pode ser função regular

//Função para pegar do array as perguntas aleatoriamente dos objectos
const getRandomQuestion = (arrayQuestions) => {
  const randomQ = Math.floor(Math.random() * arrayQuestions.length);
  return arrayQuestions[randomQ];
};

//Pega as choices dos objectos e retorna um deles
const getRandomComputerChoice = (arrayChoices) => {
  const randomC = Math.floor(Math.random() * arrayChoices.length);
  return arrayChoices[randomC];
};

//Essa function faz a comparation da pergunta com a resposta
function getResults(randomQuestion, computerChoices) {
  if (computerChoices === randomQuestion.answer) {
    return `A escolha do computador está correta`;
  } else {
    return `A escolha do computador está errada. A resposta é ${randomQuestion.answer}`;
  }
}

//Vamos testar
//Escolhemos uma pergunta aleatória
const perguntaSorteada = getRandomQuestion(questions);
console.log("Categoria:", perguntaSorteada.category);
console.log("Pergunta:", perguntaSorteada.question);
console.log("Opções:", perguntaSorteada.choices);

// 2. O computador escolhe uma resposta aleatória
const escolhaDoComputador = getRandomComputerChoice(perguntaSorteada.choices);
console.log("Computador escolheu:", escolhaDoComputador);

// 3. Verifica se o computador acertou
const resultado = getResults(perguntaSorteada, escolhaDoComputador);
console.log(resultado);
