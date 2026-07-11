"use client";

import { AppShell } from "@/components/app-shell";
import { GameCard } from "@/components/game-card";
import { RequireUser } from "@/components/require-user";
import { WordCloudActivityCard } from "@/components/word-cloud-activity-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useAppStore, useParticipantStats } from "@/hooks/use-app-store";
import { formatDate } from "@/lib/utils";

export default function DashboardPage() {
  const { user, userAttempts, progress } = useAppStore();
  const stats = useParticipantStats();
  const mastered = stats.filter((item) => item.mastered).length;
  const bestGlobal = Math.max(0, ...userAttempts.map((attempt) => Math.round((attempt.score / attempt.maxScore) * 100)));
  const lastActivity = userAttempts.map((attempt) => attempt.completedAt).sort((a, b) => new Date(b).getTime() - new Date(a).getTime())[0];

  return (
    <RequireUser>
      <AppShell>
        <div className="space-y-6">
          <section className="rounded-lg bg-[#111111] p-6 text-white">
            <p className="text-sm font-semibold text-primary">Bienvenue {user?.firstName}</p>
            <h1 className="mt-2 text-3xl font-black">Votre parcours finances publiques</h1>
            <p className="mt-2 max-w-2xl text-sm text-white/70">Jouez, rejouez, observez votre progression et visez la maîtrise des trois modules.</p>
            <div className="mt-5 max-w-md"><Progress value={progress} /></div>
          </section>
          <section className="grid gap-4 md:grid-cols-4">
            <Metric title="Parties réalisées" value={userAttempts.length.toString()} />
            <Metric title="Activités maîtrisées" value={`${mastered}/3`} />
            <Metric title="Meilleur score global" value={`${bestGlobal} %`} />
            <Metric title="Dernière activité" value={formatDate(lastActivity)} small />
          </section>
          <section className="grid gap-4 lg:grid-cols-3">
            {stats.map((stat) => <GameCard key={stat.game.slug} stat={stat} />)}
            <WordCloudActivityCard />
          </section>
        </div>
      </AppShell>
    </RequireUser>
  );
}

function Metric({ title, value, small = false }: { title: string; value: string; small?: boolean }) {
  return (
    <Card>
      <CardHeader><CardTitle className="text-sm text-[#667085]">{title}</CardTitle></CardHeader>
      <CardContent><p className={small ? "text-sm font-bold" : "text-3xl font-black"}>{value}</p></CardContent>
    </Card>
  );
}
