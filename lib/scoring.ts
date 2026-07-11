import { gameItems, games } from "../data/games";
import type { Attempt, GameSlug, ParticipantGameStats } from "../types/domain";

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export function sampleWithoutReplacement<T>(items: T[], size: number, random = Math.random): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy.slice(0, Math.min(size, copy.length));
}

export function isMastered(gameSlug: GameSlug, score: number) {
  const game = games.find((item) => item.slug === gameSlug);
  return Boolean(game && score >= game.masteryScore);
}

export function scoreAnswers(answers: Array<{ isCorrect: boolean }>) {
  return answers.filter((answer) => answer.isCorrect).length;
}

export function successRate(correct: number, total: number) {
  if (total === 0) return 0;
  return Math.round((correct / total) * 100);
}

export function participantStats(attempts: Attempt[]): ParticipantGameStats[] {
  return games.map((game) => {
    const gameAttempts = attempts.filter((attempt) => attempt.gameSlug === game.slug);
    const bestScore = Math.max(0, ...gameAttempts.map((attempt) => attempt.score));
    const averageScore = gameAttempts.length
      ? gameAttempts.reduce((sum, attempt) => sum + attempt.score, 0) / gameAttempts.length
      : 0;
    const successes = gameAttempts.filter((attempt) => attempt.success).length;
    const lastAttemptAt = gameAttempts
      .map((attempt) => attempt.completedAt)
      .sort((a, b) => new Date(b).getTime() - new Date(a).getTime())[0];

    return {
      game,
      attempts: gameAttempts.length,
      bestScore,
      averageScore,
      successRate: successRate(successes, gameAttempts.length),
      lastAttemptAt,
      mastered: bestScore >= game.masteryScore
    };
  });
}

export function globalProgress(attempts: Attempt[]) {
  const stats = participantStats(attempts);
  const mastered = stats.filter((item) => item.mastered).length;
  return Math.round((mastered / games.length) * 100);
}

export function itemFailureStats(attempts: Attempt[]) {
  const answers = attempts.flatMap((attempt) => attempt.answers.map((answer) => ({ ...answer, gameSlug: attempt.gameSlug })));
  return gameItems
    .map((item) => {
      const itemAnswers = answers.filter((answer) => answer.gameItemId === item.id);
      const correct = itemAnswers.filter((answer) => answer.isCorrect).length;
      const wrongChoices = itemAnswers
        .filter((answer) => !answer.isCorrect)
        .reduce<Record<string, number>>((acc, answer) => {
          acc[answer.userAnswer] = (acc[answer.userAnswer] ?? 0) + 1;
          return acc;
        }, {});
      const mostCommonWrong = Object.entries(wrongChoices).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "Aucune";

      return {
        gameSlug: item.gameSlug,
        itemTitle: item.title,
        total: itemAnswers.length,
        correct,
        successRate: successRate(correct, itemAnswers.length),
        errorRate: itemAnswers.length ? 100 - successRate(correct, itemAnswers.length) : 0,
        mostCommonWrong
      };
    })
    .filter((item) => item.total > 0)
    .sort((a, b) => a.successRate - b.successRate);
}
