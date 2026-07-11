"use client";

import { ArrowLeft, ArrowRight, GripVertical } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResultScreen } from "@/components/games/result-screen";
import { chronologyItems, decadePeriods } from "@/data/games";
import { useAppStore } from "@/hooks/use-app-store";
import { isMastered, sampleWithoutReplacement } from "@/lib/scoring";
import { uid } from "@/lib/utils";
import type { Attempt, AttemptAnswer, GameItem } from "@/types/domain";

type PlacedItem = GameItem & { selectedDecade: string };

function periodLabel(value: string) {
  return decadePeriods.find((period) => period.value === value)?.label ?? value;
}

export function ChronologyGame() {
  const { user, recordAttempt } = useAppStore();
  const [startedAt] = useState(new Date().toISOString());
  const [items, setItems] = useState<PlacedItem[]>(() =>
    sampleWithoutReplacement(chronologyItems, chronologyItems.length).map((item) => ({
      ...item,
      selectedDecade: String(item.metadata.decade)
    }))
  );
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [dragged, setDragged] = useState<number | null>(null);
  const attemptId = useMemo(() => uid("attempt"), []);

  useEffect(() => {
    if (attempt) return;
    const handler = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [attempt]);

  function move(from: number, to: number) {
    if (to < 0 || to >= items.length) return;
    setItems((current) => {
      const next = [...current];
      const [removed] = next.splice(from, 1);
      next.splice(to, 0, removed);
      return next;
    });
  }

  function setDecade(index: number, decade: string) {
    setItems((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, selectedDecade: decade } : item)));
  }

  function validate() {
    if (!user) return;
    const expectedOrder = [...chronologyItems].sort((a, b) => Number(a.metadata.expectedOrder) - Number(b.metadata.expectedOrder));
    const answers: AttemptAnswer[] = items.map((item, index) => {
      const expected = expectedOrder[index];
      const correctOrder = expected.id === item.id;
      const correctDecade = item.selectedDecade === item.correctAnswer;
      return {
        id: uid("answer"),
        attemptId,
        gameItemId: item.id,
        positionIndex: index + 1,
        itemTitle: item.title,
        userAnswer: `${periodLabel(item.selectedDecade)}, position ${index + 1}`,
        correctAnswer: `${periodLabel(item.correctAnswer)}, position ${item.metadata.expectedOrder}`,
        isCorrect: correctOrder && correctDecade,
        answerMetadata: {
          selectedDecade: item.selectedDecade,
          expectedDecade: item.correctAnswer,
          selectedPosition: index + 1,
          expectedPosition: item.metadata.expectedOrder,
          year: item.metadata.year
        },
        answeredAt: new Date().toISOString()
      };
    });
    const score = answers.filter((answer) => answer.isCorrect).length;
    const completedAt = new Date().toISOString();
    const saved: Attempt = {
      id: attemptId,
      userId: user.id,
      gameSlug: "chronology",
      startedAt,
      completedAt,
      score,
      maxScore: 7,
      success: isMastered("chronology", score),
      durationSeconds: Math.round((new Date(completedAt).getTime() - new Date(startedAt).getTime()) / 1000),
      answers
    };
    recordAttempt(saved);
    setAttempt(saved);
  }

  function replay() {
    setItems(
      sampleWithoutReplacement(chronologyItems, chronologyItems.length).map((item) => ({
        ...item,
        selectedDecade: String(item.metadata.decade)
      }))
    );
    setAttempt(null);
  }

  if (attempt) return <ResultScreen attempt={attempt} onReplay={replay} />;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Construisez la frise</CardTitle>
        <p className="text-sm text-[#667085]">
          Déplacez les cartes dans l&apos;ordre chronologique et associez chaque événement à sa période.
        </p>
      </CardHeader>
      <CardContent className="grid gap-5">
        <div className="overflow-x-auto rounded-lg border border-[#D0D5DD] bg-[#F5F6F7] p-4">
          <div className="min-w-[1120px]">
            <div className="grid grid-cols-8 gap-2 text-center text-xs font-bold text-[#344054]">
              {decadePeriods.map((period) => (
                <span key={period.value} className="rounded-md border border-[#E4E7EC] bg-white px-2 py-2">
                  {period.label}
                </span>
              ))}
            </div>

            <div className="relative mt-8 px-8 pb-4">
              <div className="absolute left-8 right-8 top-5 h-1 rounded-full bg-[#111111]" aria-hidden />
              <div className="grid grid-cols-7 gap-4">
                {items.map((item, index) => (
                  <div
                    key={item.id}
                    draggable
                    onDragStart={() => setDragged(index)}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={() => {
                      if (dragged !== null) move(dragged, index);
                      setDragged(null);
                    }}
                    className="relative pt-12"
                  >
                    <span className="absolute left-1/2 top-1 z-10 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full border-4 border-[#F5F6F7] bg-primary text-sm font-black text-[#111111]">
                      {index + 1}
                    </span>
                    <div className="min-h-[250px] rounded-lg border border-[#E4E7EC] bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-primary">
                      <div className="mb-3 flex items-start justify-between gap-2">
                        <GripVertical className="text-[#98A2B3]" size={18} aria-hidden />
                        <span className="rounded-full bg-[#EEF8E7] px-2 py-1 text-[11px] font-bold text-[#285D00]">
                          {periodLabel(item.selectedDecade)}
                        </span>
                      </div>
                      <p className="min-h-16 text-sm font-black leading-5">{item.title}</p>
                      <p className="mt-2 text-xs text-[#667085]">Date masquée pendant la tentative</p>
                      <label className="mt-4 grid gap-1 text-xs font-bold text-[#344054]">
                        Période choisie
                        <select
                          className="h-10 rounded-md border border-[#D0D5DD] bg-white px-2 text-sm font-semibold"
                          value={item.selectedDecade}
                          onChange={(event) => setDecade(index, event.target.value)}
                          aria-label={`Période pour ${item.title}`}
                        >
                          {decadePeriods.map((period) => (
                            <option key={period.value} value={period.value}>
                              {period.label}
                            </option>
                          ))}
                        </select>
                      </label>
                      <div className="mt-4 flex justify-between gap-2">
                        <Button variant="secondary" size="icon" onClick={() => move(index, index - 1)} aria-label="Déplacer vers la gauche">
                          <ArrowLeft size={16} />
                        </Button>
                        <Button variant="secondary" size="icon" onClick={() => move(index, index + 1)} aria-label="Déplacer vers la droite">
                          <ArrowRight size={16} />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <Button size="lg" onClick={validate}>
          Valider la frise
        </Button>
      </CardContent>
    </Card>
  );
}
