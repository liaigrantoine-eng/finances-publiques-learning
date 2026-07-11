"use client";

import Link from "next/link";
import { Clock3, Network, Play, RotateCw, Scale } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { ParticipantGameStats } from "@/types/domain";

const icons = { Network, Clock3, Scale };

export function GameCard({ stat }: { stat: ParticipantGameStats }) {
  const Icon = icons[stat.game.icon as keyof typeof icons] ?? Play;
  const scorePercent = Math.round((stat.bestScore / stat.game.maxScore) * 100);
  const status = stat.mastered ? "Maîtrisé" : stat.attempts > 0 ? "En cours" : "A découvrir";

  return (
    <Card className="transition hover:-translate-y-1 hover:border-primary">
      <CardHeader>
        <div className="mb-3 flex items-center justify-between">
          <span className="grid h-11 w-11 place-items-center rounded-md bg-[#EEF8E7] text-[#285D00]"><Icon size={22} /></span>
          <span className="rounded-full bg-[#F5F6F7] px-3 py-1 text-xs font-bold text-[#667085]">{status}</span>
        </div>
        <CardTitle>{stat.game.title}</CardTitle>
        <p className="text-sm text-[#667085]">{stat.game.description}</p>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 text-sm">
          <div className="flex justify-between"><span>Difficulté</span><strong className="capitalize">{stat.game.difficulty}</strong></div>
          <div className="flex justify-between"><span>Parties</span><strong>{stat.attempts}</strong></div>
          <div className="flex justify-between"><span>Meilleur score</span><strong>{stat.bestScore}/{stat.game.maxScore}</strong></div>
          <Progress value={scorePercent} />
          <Link className="mt-2 inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-bold text-[#111111] transition hover:bg-[#74d10a]" href={`/games/${stat.game.slug}`}>
            {stat.attempts ? <RotateCw size={17} /> : <Play size={17} />}
            {stat.attempts ? "Rejouer" : "Commencer"}
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
