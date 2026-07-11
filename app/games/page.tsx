"use client";

import { AppShell } from "@/components/app-shell";
import { GameCard } from "@/components/game-card";
import { RequireUser } from "@/components/require-user";
import { WordCloudActivityCard } from "@/components/word-cloud-activity-card";
import { useParticipantStats } from "@/hooks/use-app-store";

export default function GamesPage() {
  const stats = useParticipantStats();
  return (
    <RequireUser>
      <AppShell>
        <div className="mb-6">
          <h1 className="text-3xl font-black">Catalogue des activités</h1>
          <p className="mt-2 text-[#667085]">Trois activités indépendantes, conçues pour être rejouées jusqu&apos;à maîtrise.</p>
        </div>
        <section className="grid gap-5 lg:grid-cols-3">
          {stats.map((stat) => <GameCard key={stat.game.slug} stat={stat} />)}
          <WordCloudActivityCard />
        </section>
      </AppShell>
    </RequireUser>
  );
}
