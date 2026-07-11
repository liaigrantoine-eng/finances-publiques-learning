"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResultScreen } from "@/components/games/result-screen";
import { adminChoices, administrationItems } from "@/data/games";
import { useAppStore } from "@/hooks/use-app-store";
import { isMastered, sampleWithoutReplacement } from "@/lib/scoring";
import { uid } from "@/lib/utils";
import type { Attempt, AttemptAnswer } from "@/types/domain";

export function AdministrationsGame() {
  const { user, recordAttempt } = useAppStore();
  const [startedAt] = useState(new Date().toISOString());
  const [items, setItems] = useState(() => sampleWithoutReplacement(administrationItems, 5));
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

  function answer(choice: string) {
    if (!user || !current || feedback) return;
    const saved: AttemptAnswer = {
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
    setAnswers((value) => [...value, saved]);
    setFeedback(saved);
  }

  function next() {
    if (index < items.length - 1) {
      setIndex((value) => value + 1);
      setFeedback(null);
      return;
    }
    const completedAt = new Date().toISOString();
    const finalAnswers = [...answers];
    const score = finalAnswers.filter((item) => item.isCorrect).length;
    const savedAttempt: Attempt = {
      id: attemptId,
      userId: user!.id,
      gameSlug: "administrations",
      startedAt,
      completedAt,
      score,
      maxScore: 5,
      success: isMastered("administrations", score),
      durationSeconds: Math.round((new Date(completedAt).getTime() - new Date(startedAt).getTime()) / 1000),
      answers: finalAnswers
    };
    recordAttempt(savedAttempt);
    setAttempt(savedAttempt);
  }

  function replay() {
    setItems(sampleWithoutReplacement(administrationItems, 5));
    setIndex(0);
    setAnswers([]);
    setFeedback(null);
    setAttempt(null);
  }

  if (attempt) return <ResultScreen attempt={attempt} onReplay={replay} />;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Classez l&apos;organisme</CardTitle>
        <p className="text-sm text-[#667085]">Question {index + 1}/5 · Série parfaite requise pour maîtriser le jeu.</p>
      </CardHeader>
      <CardContent className="grid gap-5">
        <div className="rounded-lg bg-[#F5F6F7] p-6">
          <p className="text-sm font-semibold text-[#667085]">Organisme présenté</p>
          <h2 className="mt-2 text-3xl font-black">{current.title}</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {adminChoices.map((choice) => <Button key={choice} variant="secondary" disabled={Boolean(feedback)} onClick={() => answer(choice)}>{choice}</Button>)}
        </div>
        {feedback && (
          <div className={`rounded-lg p-4 ${feedback.isCorrect ? "bg-[#ECFDF3]" : "bg-[#FEF3F2]"}`}>
            <p className="flex items-center gap-2 font-bold">{feedback.isCorrect ? <CheckCircle2 size={18} /> : <XCircle size={18} />} {feedback.isCorrect ? "Bonne réponse" : "Réponse à revoir"}</p>
            <p className="mt-1 text-sm text-[#667085]">{current.explanation}</p>
            <Button className="mt-4" onClick={next}>{index < items.length - 1 ? "Question suivante" : "Voir le résultat"}</Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
