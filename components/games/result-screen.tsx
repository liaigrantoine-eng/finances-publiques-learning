"use client";

import Link from "next/link";
import { CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Attempt } from "@/types/domain";

export function ResultScreen({ attempt, onReplay }: { attempt: Attempt; onReplay: () => void }) {
  const mistakes = attempt.answers.filter((answer) => !answer.isCorrect);
  const successes = attempt.answers.filter((answer) => answer.isCorrect);
  return (
    <div className="grid gap-5">
      <Card>
        <CardHeader>
          <CardTitle>{attempt.success ? "Objectif atteint" : "Encore un passage utile"}</CardTitle>
          <p className="text-sm text-[#667085]">
            Score : <strong>{attempt.score}/{attempt.maxScore}</strong>. {attempt.success ? "La règle de maîtrise est validée." : "Rejouez pour renforcer les points fragiles."}
          </p>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button onClick={onReplay}>Rejouer</Button>
          <Link className="inline-flex h-11 items-center rounded-md border border-[#D0D5DD] bg-white px-4 text-sm font-bold" href="/games">Retour aux activités</Link>
        </CardContent>
      </Card>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2 text-base"><CheckCircle2 className="text-primary" size={19} /> Réponses correctes</CardTitle></CardHeader>
          <CardContent className="grid gap-2 text-sm">
            {successes.length ? successes.map((answer) => <AnswerLine key={answer.id} answer={answer} />) : <p className="text-[#667085]">Aucune réponse correcte sur cette tentative.</p>}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2 text-base"><XCircle className="text-[#D92D20]" size={19} /> Erreurs à retravailler</CardTitle></CardHeader>
          <CardContent className="grid gap-2 text-sm">
            {mistakes.length ? mistakes.map((answer) => <AnswerLine key={answer.id} answer={answer} />) : <p className="text-[#667085]">Aucune erreur. Série maîtrisée.</p>}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function AnswerLine({ answer }: { answer: Attempt["answers"][number] }) {
  return (
    <div className="rounded-md bg-[#F5F6F7] p-3">
      <p className="font-semibold">{answer.itemTitle}</p>
      <p className="text-[#667085]">Réponse : {answer.userAnswer} · Attendu : {answer.correctAnswer}</p>
    </div>
  );
}
