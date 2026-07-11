import { describe, expect, it } from "vitest";
import { normalizeEmail, sampleWithoutReplacement, scoreAnswers, successRate, isMastered } from "../lib/scoring";

describe("scoring helpers", () => {
  it("normalise les e-mails", () => {
    expect(normalizeEmail("  Camille.MARTIN@DEMO.FR ")).toBe("camille.martin@demo.fr");
  });

  it("calcule les scores", () => {
    expect(scoreAnswers([{ isCorrect: true }, { isCorrect: false }, { isCorrect: true }])).toBe(2);
  });

  it("applique les règles de maîtrise par jeu", () => {
    expect(isMastered("administrations", 5)).toBe(true);
    expect(isMastered("chronology", 6)).toBe(false);
    expect(isMastered("budget-principles", 9)).toBe(true);
  });

  it("calcule un taux de réussite robuste", () => {
    expect(successRate(3, 4)).toBe(75);
    expect(successRate(1, 0)).toBe(0);
  });

  it("génère des séries aléatoires sans doublon", () => {
    const sample = sampleWithoutReplacement([1, 2, 3, 4, 5], 4, () => 0.4);
    expect(sample).toHaveLength(4);
    expect(new Set(sample).size).toBe(4);
  });
});
