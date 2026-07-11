"use client";

import { games } from "@/data/games";
import { normalizeEmail } from "@/lib/scoring";
import type { Attempt, Role, User, WordCloudEntry, WordCloudState } from "@/types/domain";
import { uid } from "@/lib/utils";

const STORAGE_KEY = "fp-learning-demo-store";
const SESSION_KEY = "fp-learning-session";

type Store = {
  users: User[];
  attempts: Attempt[];
  wordCloud: WordCloudState;
};

const now = () => new Date().toISOString();

const seedStore: Store = {
  users: [
    {
      id: "trainer-demo",
      email: "formateur@demo.fr",
      firstName: "Camille",
      lastName: "Martin",
      role: "trainer",
      createdAt: now(),
      lastLoginAt: now()
    }
  ],
  attempts: [],
  wordCloud: {
    isActive: false,
    prompt: "Quel mot associez-vous aux finances publiques ?",
    entries: []
  }
};

function readStore(): Store {
  if (typeof window === "undefined") return seedStore;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedStore));
    return seedStore;
  }
  const parsed = JSON.parse(raw) as Partial<Store>;
  return {
    users: parsed.users ?? seedStore.users,
    attempts: parsed.attempts ?? [],
    wordCloud: parsed.wordCloud ?? seedStore.wordCloud
  };
}

function writeStore(store: Store) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function getCurrentUser() {
  const id = window.localStorage.getItem(SESSION_KEY);
  if (!id) return undefined;
  return readStore().users.find((user) => user.id === id);
}

export function upsertUser(input: { firstName: string; lastName: string; email: string }) {
  const store = readStore();
  const email = normalizeEmail(input.email);
  const existing = store.users.find((user) => user.email === email);

  if (existing) {
    existing.firstName = input.firstName.trim();
    existing.lastName = input.lastName.trim();
    existing.lastLoginAt = now();
    writeStore(store);
    window.localStorage.setItem(SESSION_KEY, existing.id);
    return existing;
  }

  const role: Role = email === "formateur@demo.fr" ? "trainer" : "trainee";
  const user: User = {
    id: uid("user"),
    email,
    firstName: input.firstName.trim(),
    lastName: input.lastName.trim(),
    role,
    createdAt: now(),
    lastLoginAt: now()
  };
  store.users.push(user);
  writeStore(store);
  window.localStorage.setItem(SESSION_KEY, user.id);
  return user;
}

export function signOut() {
  window.localStorage.removeItem(SESSION_KEY);
}

export function getAttempts(userId?: string) {
  const attempts = readStore().attempts;
  return userId ? attempts.filter((attempt) => attempt.userId === userId) : attempts;
}

export function saveAttempt(attempt: Attempt) {
  const store = readStore();
  store.attempts.push(attempt);
  writeStore(store);
  window.dispatchEvent(new Event("fp-store-updated"));
}

export function getUsers() {
  return readStore().users;
}

export function getWordCloud() {
  return readStore().wordCloud;
}

export function setWordCloudActive(isActive: boolean, prompt?: string) {
  const store = readStore();
  store.wordCloud.isActive = isActive;
  store.wordCloud.prompt = prompt?.trim() || store.wordCloud.prompt || seedStore.wordCloud.prompt;
  store.wordCloud.activatedAt = isActive ? now() : store.wordCloud.activatedAt;
  writeStore(store);
  window.dispatchEvent(new Event("fp-store-updated"));
}

export function resetWordCloud(prompt?: string) {
  const store = readStore();
  store.wordCloud = {
    isActive: store.wordCloud.isActive,
    prompt: prompt?.trim() || store.wordCloud.prompt || seedStore.wordCloud.prompt,
    activatedAt: store.wordCloud.isActive ? now() : undefined,
    entries: []
  };
  writeStore(store);
  window.dispatchEvent(new Event("fp-store-updated"));
}

export function submitWordCloudEntry(user: User, word: string) {
  const normalizedWord = word.trim().toLowerCase();
  if (!normalizedWord || /\s/.test(normalizedWord)) {
    throw new Error("WORD_CLOUD_SINGLE_WORD_REQUIRED");
  }

  const store = readStore();
  if (!store.wordCloud.isActive) {
    throw new Error("WORD_CLOUD_INACTIVE");
  }

  const entry: WordCloudEntry = {
    id: uid("word"),
    userId: user.id,
    userName: `${user.firstName} ${user.lastName}`,
    word: normalizedWord,
    createdAt: now()
  };

  store.wordCloud.entries = [...store.wordCloud.entries, entry];
  writeStore(store);
  window.dispatchEvent(new Event("fp-store-updated"));
  return entry;
}

export function resetDemoData() {
  writeStore(seedStore);
  window.localStorage.removeItem(SESSION_KEY);
}

export function getGameBySlug(slug: string) {
  return games.find((game) => game.slug === slug);
}
