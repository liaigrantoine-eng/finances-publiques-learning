"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  getAttempts,
  getCurrentUser,
  getUsers,
  getWordCloud,
  resetWordCloud,
  saveAttempt,
  setWordCloudActive,
  signOut,
  submitWordCloudEntry,
  upsertUser
} from "@/lib/demo-store";
import { globalProgress, participantStats } from "@/lib/scoring";
import type { Attempt, User, WordCloudEntry, WordCloudState } from "@/types/domain";

type AppStoreContextValue = {
  user?: User;
  users: User[];
  attempts: Attempt[];
  wordCloud: WordCloudState;
  userAttempts: Attempt[];
  totalPlays: number;
  progress: number;
  login: (input: { firstName: string; lastName: string; email: string }) => User;
  logout: () => void;
  recordAttempt: (attempt: Attempt) => void;
  activateWordCloud: (prompt?: string) => void;
  deactivateWordCloud: () => void;
  clearWordCloud: (prompt?: string) => void;
  submitWord: (word: string) => WordCloudEntry;
  refresh: () => void;
};

const AppStoreContext = createContext<AppStoreContextValue | null>(null);

export function AppStoreProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | undefined>();
  const [users, setUsers] = useState<User[]>([]);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [wordCloud, setWordCloud] = useState<WordCloudState>({ isActive: false, prompt: "", entries: [] });

  const refresh = useCallback(() => {
    if (typeof window === "undefined") return;
    const current = getCurrentUser();
    setUser(current);
    setUsers(getUsers());
    setAttempts(getAttempts());
    setWordCloud(getWordCloud());
  }, []);

  useEffect(() => {
    refresh();
    window.addEventListener("fp-store-updated", refresh);
    return () => window.removeEventListener("fp-store-updated", refresh);
  }, [refresh]);

  const value = useMemo(() => {
    const userAttempts = user ? attempts.filter((attempt) => attempt.userId === user.id) : [];
    return {
      user,
      users,
      attempts,
      wordCloud,
      userAttempts,
      totalPlays: userAttempts.length,
      progress: globalProgress(userAttempts),
      login(input: { firstName: string; lastName: string; email: string }) {
        const nextUser = upsertUser(input);
        refresh();
        return nextUser;
      },
      logout() {
        signOut();
        refresh();
      },
      recordAttempt(attempt: Attempt) {
        saveAttempt(attempt);
        refresh();
      },
      activateWordCloud(prompt?: string) {
        setWordCloudActive(true, prompt);
        refresh();
      },
      deactivateWordCloud() {
        setWordCloudActive(false);
        refresh();
      },
      clearWordCloud(prompt?: string) {
        resetWordCloud(prompt);
        refresh();
      },
      submitWord(word: string) {
        if (!user) throw new Error("WORD_CLOUD_NO_USER");
        const entry = submitWordCloudEntry(user, word);
        refresh();
        return entry;
      },
      refresh
    };
  }, [attempts, refresh, user, users, wordCloud]);

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
}

export function useAppStore() {
  const context = useContext(AppStoreContext);
  if (!context) throw new Error("useAppStore must be used inside AppStoreProvider");
  return context;
}

export function useParticipantStats() {
  const { userAttempts } = useAppStore();
  return participantStats(userAttempts);
}
