"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ResultScreen } from "@/components/games/result-screen";
import { principleChoices, principleItems } from "@/data/games";
import { useAppStore } from "@/hooks/use-app-store";
import { isMastered, sampleWithoutReplacement } from "@/lib/scoring";
import { uid } from "@/lib/utils";
import type { Attempt, AttemptAnswer } from "@/types/domain";

export function PrinciplesGame() {
  const { user, recordAttempt } = useAppStore();
  const [startedAt] = useState(new Date().toISOString());
  const [items, setItems] = useState(() => sampleWithoutReplacement(principleItems, 10));
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<AttemptAnswer[]>([]);
  const [feedback, setFeedback] = useState<AttemptAnswer | null>(null);
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const attemptId = useMemo(() => uid("attempt"), []);
  const current = items[index];

  useEffect(() => {
    if (attempt) return;
    const handler = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [attempt]);

  function choose(choice: string) {
    if (!user || feedback) return;
    const answer: AttemptAnswer = {
      id: uid("answer"),
      attemptId,
      gameItemId: current.id,
      positionIndex: index + 1,
      itemTitle: current.title,
      userAnswer: choice,
      correctAnswer: current.correctAnswer,
      isCorrect: choice === current.correctAnswer,
      answerMetadata: { explanation: current.explanation },
      answeredAt: new Date().toISOString()
    };
    setAnswers((value) => [...value, answer]);
    setFeedback(answer);
  }

  function next() {
    const finalAnswers = [...answers];
    if (index < items.length - 1) {
      setIndex((value) => value + 1);
      setFeedback(null);
      return;
    }
    const score = finalAnswers.filter((answer) => answer.isCorrect).length;
    const completedAt = new Date().toISOString();
    const saved: Attempt = {
      id: attemptId,
      userId: user!.id,
      gameSlug: "budget-principles",
      startedAt,
      completedAt,
      score,
      maxScore: 10,
      success: isMastered("budget-principles", score),
      durationSeconds: Math.round((new Date(completedAt).getTime() - new Date(startedAt).getTime()) / 1000),
      answers: finalAnswers
    };
    recordAttempt(saved);
    setAttempt(saved);
  }

  function replay() {
    setItems(sampleWithoutReplacement(principleItems, 10));
    setIndex(0);
    setAnswers([]);
    setFeedback(null);
    setAttempt(null);
  }

  if (attempt) return <ResultScreen attempt={attempt} onReplay={replay} />;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Associez le principe</CardTitle>
        <p className="text-sm text-[#667085]">Score de maîtrise : au moins 9 bonnes réponses sur 10.</p>
      </CardHeader>
      <CardContent className="grid gap-5">
        <Progress value={(index / 10) * 100} />
        <div className="rounded-lg bg-[#F5F6F7] p-6">
          <p className="text-sm font-semibold text-[#667085]">Concept {index + 1}/10</p>
          <h2 className="mt-2 text-2xl font-black">{current.title}</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-5">
          {principleChoices.map((choice) => <Button key={choice} variant="secondary" disabled={Boolean(feedback)} onClick={() => choose(choice)}>{choice}</Button>)}
        </div>
        {feedback && (
          <div className={`rounded-lg p-4 ${feedback.isCorrect ? "bg-[#ECFDF3]" : "bg-[#FEF3F2]"}`}>
            <p className="font-bold">{feedback.isCorrect ? "Bonne association" : `Réponse attendue : ${feedback.correctAnswer}`}</p>
            <p className="mt-1 text-sm text-[#667085]">{current.explanation}</p>
            <Button className="mt-4" onClick={next}>{index < items.length - 1 ? "Question suivante" : "Voir le résultat"}</Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
