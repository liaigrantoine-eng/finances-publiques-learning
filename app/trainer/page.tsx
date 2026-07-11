"use client";

import { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AppShell } from "@/components/app-shell";
import { RequireUser } from "@/components/require-user";
import { TrainerWordCloudPanel } from "@/components/trainer-word-cloud-panel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { games } from "@/data/games";
import { useAppStore } from "@/hooks/use-app-store";
import { itemFailureStats, participantStats, successRate } from "@/lib/scoring";
import { formatDate } from "@/lib/utils";
import type { GameSlug } from "@/types/domain";

export default function TrainerPage() {
  const { users, attempts } = useAppStore();
  const [query, setQuery] = useState("");
  const [gameFilter, setGameFilter] = useState<GameSlug | "all">("all");
  const trainees = users.filter((user) => user.role === "trainee" || user.role === "trainer");
  const completed = attempts.length;
  const successful = attempts.filter((attempt) => attempt.success).length;
  const masteredCount = trainees.reduce((sum, user) => sum + participantStats(attempts.filter((attempt) => attempt.userId === user.id)).filter((stat) => stat.mastered).length, 0);

  const gameRows = games.map((game) => {
    const gameAttempts = attempts.filter((attempt) => attempt.gameSlug === game.slug);
    const players = new Set(gameAttempts.map((attempt) => attempt.userId)).size;
    const average = gameAttempts.length ? gameAttempts.reduce((sum, attempt) => sum + (attempt.score / attempt.maxScore) * 100, 0) / gameAttempts.length : 0;
    const masters = trainees.filter((user) => participantStats(attempts.filter((attempt) => attempt.userId === user.id)).find((stat) => stat.game.slug === game.slug)?.mastered).length;
    return { name: game.title, slug: game.slug, players, average: Math.round(average), success: successRate(gameAttempts.filter((attempt) => attempt.success).length, gameAttempts.length), masters };
  });

  const difficultyRows = itemFailureStats(gameFilter === "all" ? attempts : attempts.filter((attempt) => attempt.gameSlug === gameFilter)).slice(0, 20);
  const participantRows = trainees
    .map((user) => {
      const userAttempts = attempts.filter((attempt) => attempt.userId === user.id);
      const stats = participantStats(userAttempts);
      return { user, attempts: userAttempts, stats, mastered: stats.filter((stat) => stat.mastered).length };
    })
    .filter((row) => `${row.user.firstName} ${row.user.lastName} ${row.user.email}`.toLowerCase().includes(query.toLowerCase()));

  const attemptsByDay = useMemo(() => {
    const grouped = attempts.reduce<Record<string, number>>((acc, attempt) => {
      const key = new Date(attempt.completedAt).toLocaleDateString("fr-FR");
      acc[key] = (acc[key] ?? 0) + 1;
      return acc;
    }, {});
    return Object.entries(grouped).map(([date, count]) => ({ date, count }));
  }, [attempts]);

  return (
    <RequireUser trainerOnly>
      <AppShell>
        <div className="mb-6">
          <h1 className="text-3xl font-black">Tableau de bord formateur</h1>
          <p className="mt-2 text-[#667085]">Vue consolidée des résultats, participations et notions fragiles.</p>
        </div>
        <section className="grid gap-4 md:grid-cols-4">
          <Metric title="Participants" value={trainees.length.toString()} />
          <Metric title="Parties totales" value={completed.toString()} />
          <Metric title="Taux moyen de réussite" value={`${successRate(successful, completed)} %`} />
          <Metric title="Activités maîtrisées" value={masteredCount.toString()} />
        </section>
        <section className="mt-5 grid gap-5 lg:grid-cols-3">
          {gameRows.map((row) => (
            <Card key={row.slug}>
              <CardHeader><CardTitle className="text-base">{row.name}</CardTitle></CardHeader>
              <CardContent className="grid gap-2 text-sm">
                <LineRow label="Taux de réussite" value={`${row.success} %`} />
                <LineRow label="Score moyen" value={`${row.average} %`} />
                <LineRow label="Participants actifs" value={row.players.toString()} />
                <LineRow label="Maîtrises" value={row.masters.toString()} />
              </CardContent>
            </Card>
          ))}
        </section>
        <section className="mt-5 grid gap-5 lg:grid-cols-2">
          <ChartCard title="Taux de réussite par jeu" data={gameRows} dataKey="success" />
          <Card>
            <CardHeader><CardTitle>Evolution du nombre de parties</CardTitle></CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={attemptsByDay}><XAxis dataKey="date" /><YAxis allowDecimals={false} /><Tooltip /><Line dataKey="count" stroke="#2970FF" strokeWidth={3} /></LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </section>
        <TrainerWordCloudPanel />
        <Card className="mt-5">
          <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div><CardTitle>Analyse des difficultés</CardTitle><p className="text-sm text-[#667085]">Classement des éléments les moins maîtrisés.</p></div>
            <select className="h-10 rounded-md border border-[#D0D5DD] bg-white px-3 text-sm" value={gameFilter} onChange={(event) => setGameFilter(event.target.value as GameSlug | "all")}>
              <option value="all">Toutes les activités</option>
              {games.map((game) => <option key={game.slug} value={game.slug}>{game.title}</option>)}
            </select>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="text-[#667085]"><tr><th className="py-2">Jeu</th><th>Elément</th><th>Réponses</th><th>Correctes</th><th>Réussite</th><th>Erreur</th></tr></thead>
              <tbody>
                {difficultyRows.map((row) => (
                  <tr key={`${row.gameSlug}-${row.itemTitle}`} className="border-t border-[#E4E7EC]">
                    <td className="py-3">{games.find((game) => game.slug === row.gameSlug)?.title}</td>
                    <td>{row.itemTitle}</td>
                    <td>{row.total}</td>
                    <td>{row.correct}</td>
                    <td>{row.successRate} %</td>
                    <td>{row.errorRate} %</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
        <Card className="mt-5">
          <CardHeader>
            <CardTitle>Résultats par participant</CardTitle>
            <Input placeholder="Rechercher par nom ou e-mail" value={query} onChange={(event) => setQuery(event.target.value)} className="mt-3 max-w-md" />
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full min-w-[980px] text-left text-sm">
              <thead className="text-[#667085]"><tr><th className="py-2">Nom</th><th>E-mail</th><th>Parties</th>{games.map((game) => <th key={game.slug}>{game.title}</th>)}<th>Dernière activité</th><th>Maîtrisés</th></tr></thead>
              <tbody>
                {participantRows.map((row) => (
                  <tr key={row.user.id} className="border-t border-[#E4E7EC]">
                    <td className="py-3 font-semibold">{row.user.firstName} {row.user.lastName}</td>
                    <td>{row.user.email}</td>
                    <td>{row.attempts.length}</td>
                    {row.stats.map((stat) => <td key={stat.game.slug}>{stat.bestScore}/{stat.game.maxScore}</td>)}
                    <td>{formatDate(row.attempts.map((attempt) => attempt.completedAt).sort().at(-1))}</td>
                    <td>{row.mastered}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </AppShell>
    </RequireUser>
  );
}

function Metric({ title, value }: { title: string; value: string }) {
  return <Card><CardHeader><CardTitle className="text-sm text-[#667085]">{title}</CardTitle></CardHeader><CardContent><p className="text-3xl font-black">{value}</p></CardContent></Card>;
}

function LineRow({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between gap-3"><span className="text-[#667085]">{label}</span><strong>{value}</strong></div>;
}

function ChartCard({ title, data, dataKey }: { title: string; data: Array<Record<string, string | number>>; dataKey: string }) {
  return (
    <Card>
      <CardHeader><CardTitle>{title}</CardTitle></CardHeader>
      <CardContent className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" hide /><YAxis domain={[0, 100]} /><Tooltip /><Bar dataKey={dataKey} fill="#66BE00" radius={[4, 4, 0, 0]} /></BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
