"use client";

import Link from "next/link";
import { Cloud, Send } from "lucide-react";
import { useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { RequireUser } from "@/components/require-user";
import { WordCloud } from "@/components/word-cloud";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { useAppStore } from "@/hooks/use-app-store";
import { formatDate } from "@/lib/utils";

export default function WordCloudPage() {
  const { user, wordCloud, submitWord } = useAppStore();
  const { notify } = useToast();
  const [word, setWord] = useState("");
  const userEntries = useMemo(() => wordCloud.entries.filter((entry) => entry.userId === user?.id), [user?.id, wordCloud.entries]);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = word.trim();
    if (!trimmed || /\s/.test(trimmed)) {
      notify({ message: "Saisissez un seul mot, sans espace.", tone: "error" });
      return;
    }
    try {
      submitWord(trimmed);
      setWord("");
      notify({ message: "Votre mot a été ajouté au nuage.", tone: "success" });
    } catch {
      notify({ message: "Le nuage de mots n'est pas activé pour le moment.", tone: "error" });
    }
  }

  return (
    <RequireUser>
      <AppShell>
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <Link className="text-sm font-bold text-[#285D00]" href="/games">
              ← Retour aux activités
            </Link>
            <h1 className="mt-2 flex items-center gap-3 text-3xl font-black">
              <Cloud className="text-primary" />
              Nuage de mots
            </h1>
            <p className="mt-1 text-[#667085]">{wordCloud.prompt}</p>
          </div>
          <span className={`rounded-full px-3 py-1 text-sm font-bold ${wordCloud.isActive ? "bg-[#ECFDF3] text-[#027A48]" : "bg-[#F2F4F7] text-[#667085]"}`}>
            {wordCloud.isActive ? "Activité ouverte" : "Activité fermée"}
          </span>
        </div>

        <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
          <Card>
            <CardHeader>
              <CardTitle>Votre contribution</CardTitle>
              <p className="text-sm text-[#667085]">Chaque envoi contient un seul mot, mais vous pouvez contribuer autant de fois que vous voulez.</p>
            </CardHeader>
            <CardContent>
              {wordCloud.isActive ? (
                <form className="grid gap-3" onSubmit={submit}>
                  <label className="grid gap-1 text-sm font-semibold">
                    Un mot seulement
                    <Input value={word} maxLength={32} placeholder="ex. transparence" onChange={(event) => setWord(event.target.value)} />
                  </label>
                  <Button type="submit">
                    <Send size={17} />
                    Ajouter mon mot
                  </Button>
                </form>
              ) : (
                <div className="rounded-md bg-[#F5F6F7] p-4 text-sm font-semibold text-[#667085]">
                  Le formateur n&apos;a pas encore activé cette activité.
                </div>
              )}
              {userEntries.length > 0 && (
                <div className="mt-4 rounded-md border border-[#E4E7EC] bg-white p-3 text-sm">
                  <p className="text-[#667085]">Vos contributions</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {userEntries.map((entry) => (
                      <span key={entry.id} className="rounded-full bg-[#EEF8E7] px-3 py-1 text-sm font-bold text-[#285D00]" title={formatDate(entry.createdAt)}>
                        {entry.word}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <section>
            <div className="mb-3 flex items-center justify-between text-sm text-[#667085]">
              <span>{wordCloud.entries.length} contribution{wordCloud.entries.length > 1 ? "s" : ""}</span>
              <span>Affichage collectif</span>
            </div>
            <WordCloud entries={wordCloud.entries} />
          </section>
        </div>
      </AppShell>
    </RequireUser>
  );
}
