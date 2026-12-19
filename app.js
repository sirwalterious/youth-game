import { makeRound } from './game.js';
import { questions } from './questions.js';

const progress = document.querySelector('#progress');
const question = document.querySelector('#question');
const answer = document.querySelector('#answer');
const answerLabel = document.querySelector('#answer-label');
const explanation = document.querySelector('#explanation');
const reference = document.querySelector('#reference');
const action = document.querySelector('#action');
const hint = document.querySelector('#hint');

let round;
let index;
let state;

function showQuestion() {
  const current = round[index];
  progress.textContent = `Question ${index + 1} of ${round.length}`;
  question.textContent = current.statement;
  answer.hidden = true;
  action.textContent = 'Reveal answer';
  hint.textContent = 'Discuss as a group, then reveal the answer.';
  state = 'question';
}

function startRound() {
  round = makeRound(questions);
  index = 0;
  showQuestion();
}

action.addEventListener('click', () => {
  if (state === 'question') {
    const current = round[index];
    answerLabel.textContent = current.answer === 'bible' ? 'Bible' : 'Tradition';
    explanation.textContent = current.explanation;
    reference.textContent = current.reference;
    answer.hidden = false;
    action.textContent = index === round.length - 1 ? 'Finish game' : 'Next question';
    hint.textContent = '';
    state = 'answer';
  } else if (state === 'answer' && index < round.length - 1) {
    index++;
    showQuestion();
  } else if (state === 'answer') {
    progress.textContent = 'Game complete';
    question.textContent = 'Thanks for playing!';
    answer.hidden = true;
    action.textContent = 'Play again';
    hint.textContent = 'Start another round of shuffled questions.';
    state = 'complete';
  } else {
    startRound();
  }
});

startRound();
