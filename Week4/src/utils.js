export function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  let secs = seconds % 60;
  if (secs < 10) {
    secs = '0' + secs;
  }
  return minutes + ':' + secs;
}

export function calculateScore(questions, answers) {
  if (!Array.isArray(questions) || !Array.isArray(answers)) return 0;
  let total = 0;
  for (let i = 0; i < questions.length; i++) {
    if (answers[i] === questions[i].correctAnswer) {
      total++;
    }
  }
  return total;
}

export function getScoreMessage(score, total) {
  if (total === 0) return '';
  const pct = score / total;
  if (pct === 1) return 'Perfect score!';
  if (pct >= 0.8) return 'Great job!';
  if (pct >= 0.6) return 'Good work!';
  return 'Keep practicing and try again.';
}

export function initAnswers(length) {
  const arr = [];
  for (let i = 0; i < length; i++) arr[i] = null;
  return arr;
}
