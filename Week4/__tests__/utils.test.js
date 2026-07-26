import { formatTime, calculateScore, getScoreMessage, initAnswers } from '../src/utils.js';

describe('utils', () => {
  test('formatTime formats seconds into m:ss', () => {
    expect(formatTime(300)).toBe('5:00');
    expect(formatTime(65)).toBe('1:05');
    expect(formatTime(9)).toBe('0:09');
  });

  test('calculateScore returns correct tally', () => {
    const questions = [
      { correctAnswer: 0 },
      { correctAnswer: 2 },
      { correctAnswer: 1 }
    ];
    const answers = [0, 1, 1];
    expect(calculateScore(questions, answers)).toBe(2);
  });

  test('calculateScore handles invalid inputs', () => {
    expect(calculateScore(null, null)).toBe(0);
    expect(calculateScore([], [])).toBe(0);
  });

  test('getScoreMessage returns correct messages', () => {
    expect(getScoreMessage(5, 5)).toBe('Perfect score!');
    expect(getScoreMessage(4, 5)).toBe('Great job!');
    expect(getScoreMessage(3, 5)).toBe('Good work!');
    expect(getScoreMessage(1, 5)).toBe('Keep practicing and try again.');
    expect(getScoreMessage(0, 0)).toBe('');
  });

  test('initAnswers initializes array of nulls', () => {
    const arr = initAnswers(4);
    expect(arr).toHaveLength(4);
    expect(arr.every(x => x === null)).toBeTruthy();
  });
});
