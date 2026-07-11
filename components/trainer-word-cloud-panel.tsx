"use client";

import Link from "next/link";
import { Cloud, Eraser, PauseCircle, PlayCircle } from "lucide-react";
import { useState } from "react";
import { WordCloud } from "@/components/word-cloud";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { useAppStore } from "@/hooks/use-app-store";

export function TrainerWordCloudPanel() {
  const { wordCloud, activateWordCloud, deactivateWordCloud, clearWordCloud } = useAppStore();
  const { notify } = useToast();
  const [prompt, setPrompt] = useState(wordCloud.prompt);

  function activate() {
    activateWordCloud(prompt);
    notify({ message: "Nuage de mots activé pour les stagiaires.", tone: "success" });
  }

  function deactivate() {
    deactivateWordCloud();
    notify({ message: "Nuage de mots fermé.", tone: "info" });
  }

  function reset() {
    clearWordCloud(prompt);
    notify({ message: "Contributions du nuage réinitialisées.", tone: "success" });
  }

  return (
    <Card className="mt-5">
      <CardHeader className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <CardTitle className="flex items-center gap-2">
            <Cloud className="text-primary" size={22} />
            Activité live · Nuage de mots
          </CardTitle>
          <p className="mt-1 text-sm text-[#667085]">Ouvrez l&apos;activité, les stagiaires ajoutent des mots un par un, puis le nuage se met à jour.</p>
        </div>
        <span className={`w-fit rounded-full px-3 py-1 text-sm font-bold ${wordCloud.isActive ? "bg-[#ECFDF3] text-[#027A48]" : "bg-[#F2F4F7] text-[#667085]"}`}>
          {wordCloud.isActive ? "Ouvert aux stagiaires" : "Fermé"}
        </span>
      </CardHeader>
      <CardContent className="grid gap-5 lg:grid-cols-[360px_1fr]">
        <div className="grid content-start gap-4">
          <label className="grid gap-1 text-sm font-semibold">
            Consigne affichée
            <Input value={prompt} onChange={(event) => setPrompt(event.target.value)} />
          </label>
          <div className="flex flex-wrap gap-2">
            {wordCloud.isActive ? (
              <Button variant="secondary" onClick={deactivate}>
                <PauseCircle size={17} />
                Fermer
              </Button>
            ) : (
              <Button onClick={activate}>
                <PlayCircle size={17} />
                Activer
              </Button>
            )}
            <Button variant="secondary" onClick={activate}>
              Enregistrer la consigne
            </Button>
            <Button variant="danger" onClick={reset}>
              <Eraser size={17} />
              Réinitialiser
            </Button>
          </div>
          <div className="rounded-md bg-[#F5F6F7] p-4 text-sm">
            <p className="font-bold">{wordCloud.entries.length} contribution{wordCloud.entries.length > 1 ? "s" : ""}</p>
            <p className="mt-1 text-[#667085]">Chaque envoi contient un seul mot, sans limite de contributions.</p>
          </div>
          <Link className="inline-flex h-11 items-center justify-center rounded-md border border-[#D0D5DD] bg-white px-4 text-sm font-bold" href="/word-cloud">
            Ouvrir la vue stagiaire
          </Link>
        </div>
        <WordCloud entries={wordCloud.entries} />
      </CardContent>
    </Card>
  );
}
