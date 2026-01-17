
export const calculate = (a, b, op) => {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b !== 0 ? a / b : "Error";
    default: return b;
  }
};

export const generateProblem = (difficulty = 'easy') => {
  const max = difficulty === 'easy' ? 10 : 50;
  const num1 = Math.floor(Math.random() * max) + 1;
  const num2 = Math.floor(Math.random() * max) + 1;
  const operators = ['+', '-'];
  const op = operators[Math.floor(Math.random() * operators.length)];
  
  return {
    question: `${num1} ${op} ${num2}`,
    answer: op === '+' ? num1 + num2 : num1 - num2
  };
};