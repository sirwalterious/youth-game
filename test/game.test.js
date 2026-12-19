import test from 'node:test';
import assert from 'node:assert/strict';
import { makeRound, ROUND_SIZE } from '../game.js';
import { questions } from '../questions.js';

test('question bank contains usable, unique, sourced questions of both kinds', () => {
  assert.ok(questions.length >= ROUND_SIZE);
  assert.equal(new Set(questions.map((item) => item.statement)).size, questions.length);
  assert.deepEqual(new Set(questions.map((item) => item.answer)), new Set(['bible', 'tradition']));
  for (const item of questions) {
    for (const field of ['statement', 'explanation', 'reference']) {
      assert.equal(typeof item[field], 'string');
      assert.ok(item[field].trim(), `${field} is empty`);
    }
    assert.ok(['bible', 'tradition'].includes(item.answer));
  }
});

test('a round shuffles without repeats or changing the question bank', () => {
  const original = [...questions];
  const round = makeRound(questions, () => 0);
  assert.equal(round.length, 20);
  assert.equal(new Set(round).size, ROUND_SIZE);
  assert.notDeepEqual(round, original.slice(0, ROUND_SIZE));
  assert.deepEqual(questions, original);
});

test('a small question bank returns all available questions', () => {
  const round = makeRound(questions.slice(0, 3), () => 0);
  assert.equal(round.length, 3);
  assert.equal(new Set(round).size, 3);
});
