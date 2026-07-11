"use client";

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AppShell } from "@/components/app-shell";
import { RequireUser } from "@/components/require-user";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { games } from "@/data/games";
import { useAppStore, useParticipantStats } from "@/hooks/use-app-store";
import { itemFailureStats } from "@/lib/scoring";
import { formatDate } from "@/lib/utils";

export default function ResultsPage() {
  const { userAttempts } = useAppStore();
  const stats = useParticipantStats();
  const failureStats = itemFailureStats(userAttempts).slice(0, 8);
  const progression = userAttempts
    .slice()
    .sort((a, b) => new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime())
    .map((attempt, index) => ({ name: `#${index + 1}`, score: Math.round((attempt.score / attempt.maxScore) * 100) }));

  return (
    <RequireUser>
      <AppShell>
        <div className="mb-6">
          <h1 className="text-3xl font-black">Mes résultats</h1>
          <p className="mt-2 text-[#667085]">Vos meilleurs scores, votre progression et les notions à consolider.</p>
        </div>
        {userAttempts.length === 0 ? (
          <Card><CardContent className="pt-5 text-sm text-[#667085]">Aucune partie réalisée pour le moment. Lancez un jeu pour alimenter cette page.</CardContent></Card>
        ) : (
          <div className="grid gap-5">
            <section className="grid gap-4 lg:grid-cols-3">
              {stats.map((stat) => (
                <Card key={stat.game.slug}>
                  <CardHeader><CardTitle className="text-base">{stat.game.title}</CardTitle></CardHeader>
                  <CardContent className="grid gap-2 text-sm">
                    <Row label="Meilleur score" value={`${stat.bestScore}/${stat.game.maxScore}`} />
                    <Row label="Score moyen" value={`${stat.averageScore.toFixed(1)}/${stat.game.maxScore}`} />
                    <Row label="Tentatives" value={stat.attempts.toString()} />
                    <Row label="Dernière tentative" value={formatDate(stat.lastAttemptAt)} />
                  </CardContent>
                </Card>
              ))}
            </section>
            <Card>
              <CardHeader><CardTitle>Progression dans le temps</CardTitle></CardHeader>
              <CardContent className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={progression}>
                    <XAxis dataKey="name" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Line type="monotone" dataKey="score" stroke="#66BE00" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Notions qui posent le plus de difficultés</CardTitle></CardHeader>
              <CardContent className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead className="text-[#667085]"><tr><th className="py-2">Jeu</th><th>Notion</th><th>Réponses</th><th>Réussite</th><th>Confusion fréquente</th></tr></thead>
                  <tbody>
                    {failureStats.map((item) => (
                      <tr key={`${item.gameSlug}-${item.itemTitle}`} className="border-t border-[#E4E7EC]">
                        <td className="py-3">{games.find((game) => game.slug === item.gameSlug)?.title}</td>
                        <td>{item.itemTitle}</td>
                        <td>{item.total}</td>
                        <td>{item.successRate} %</td>
                        <td>{item.mostCommonWrong}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Historique détaillé</CardTitle></CardHeader>
              <CardContent className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead className="text-[#667085]"><tr><th className="py-2">Date</th><th>Jeu</th><th>Score</th><th>Statut</th><th>Durée</th></tr></thead>
                  <tbody>
                    {userAttempts.slice().reverse().map((attempt) => (
                      <tr key={attempt.id} className="border-t border-[#E4E7EC]">
                        <td className="py-3">{formatDate(attempt.completedAt)}</td>
                        <td>{games.find((game) => game.slug === attempt.gameSlug)?.title}</td>
                        <td>{attempt.score}/{attempt.maxScore}</td>
                        <td>{attempt.success ? "Réussi" : "A retravailler"}</td>
                        <td>{attempt.durationSeconds}s</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>
        )}
      </AppShell>
    </RequireUser>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between gap-3"><span className="text-[#667085]">{label}</span><strong>{value}</strong></div>;
}
