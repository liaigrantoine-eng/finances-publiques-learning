export type Role = "trainee" | "trainer";
export type GameSlug = "administrations" | "chronology" | "budget-principles";
export type Difficulty = "facile" | "intermediaire" | "avance";

export type User = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: Role;
  createdAt: string;
  lastLoginAt: string;
};

export type Game = {
  id: string;
  slug: GameSlug;
  title: string;
  description: string;
  masteryScore: number;
  maxScore: number;
  difficulty: Difficulty;
  icon: string;
  accent: "green" | "blue" | "orange" | "violet";
  isActive: boolean;
};

export type GameItem = {
  id: string;
  gameSlug: GameSlug;
  itemKey: string;
  title: string;
  content: string;
  correctAnswer: string;
  explanation: string;
  difficulty: Difficulty;
  metadata: Record<string, unknown>;
  isActive: boolean;
};

export type AttemptAnswer = {
  id: string;
  attemptId: string;
  gameItemId: string;
  positionIndex: number;
  itemTitle: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  answerMetadata: Record<string, unknown>;
  answeredAt: string;
};

export type Attempt = {
  id: string;
  userId: string;
  gameSlug: GameSlug;
  startedAt: string;
  completedAt: string;
  score: number;
  maxScore: number;
  success: boolean;
  durationSeconds: number;
  answers: AttemptAnswer[];
};

export type ParticipantGameStats = {
  game: Game;
  attempts: number;
  bestScore: number;
  averageScore: number;
  successRate: number;
  lastAttemptAt?: string;
  mastered: boolean;
};

export type WordCloudEntry = {
  id: string;
  userId: string;
  userName: string;
  word: string;
  createdAt: string;
};

export type WordCloudState = {
  isActive: boolean;
  prompt: string;
  activatedAt?: string;
  entries: WordCloudEntry[];
};
