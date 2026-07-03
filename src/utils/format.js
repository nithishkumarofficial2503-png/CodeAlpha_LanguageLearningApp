export function formatDuration(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}m ${secs}s`;
}

export function formatNumber(value) {
  return value.toLocaleString();
}

export function badgeForXp(xp) {
  if (xp >= 1200) return 'Quiz Champion';
  if (xp >= 800) return 'Vocabulary Master';
  if (xp >= 400) return 'Fast Learner';
  return 'Beginner';
}
