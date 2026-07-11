"use client";

import Link from "next/link";
import { Cloud, Lock, Play } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppStore } from "@/hooks/use-app-store";

export function WordCloudActivityCard() {
  const { wordCloud, user } = useAppStore();
  const canOpen = wordCloud.isActive || user?.role === "trainer";

  return (
    <Card className={`transition hover:-translate-y-1 ${wordCloud.isActive ? "hover:border-primary" : "opacity-80"}`}>
      <CardHeader>
        <div className="mb-3 flex items-center justify-between">
          <span className="grid h-11 w-11 place-items-center rounded-md bg-[#EEF8E7] text-[#285D00]">
            <Cloud size={22} />
          </span>
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${wordCloud.isActive ? "bg-[#ECFDF3] text-[#027A48]" : "bg-[#F2F4F7] text-[#667085]"}`}>
            {wordCloud.isActive ? "Ouverte" : "Fermée"}
          </span>
        </div>
        <CardTitle>Nuage de mots</CardTitle>
        <p className="text-sm text-[#667085]">Une activité live animée par le formateur, avec autant de contributions que souhaité.</p>
      </CardHeader>
      <CardContent className="grid gap-3 text-sm">
        <div className="flex justify-between"><span>Contributions</span><strong>{wordCloud.entries.length}</strong></div>
        <div className="flex justify-between"><span>Mode</span><strong>Collectif</strong></div>
        {canOpen ? (
          <Link className="mt-2 inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-bold text-[#111111] transition hover:bg-[#74d10a]" href="/word-cloud">
            <Play size={17} />
            Ouvrir
          </Link>
        ) : (
          <div className="mt-2 inline-flex h-11 items-center justify-center gap-2 rounded-md border border-[#D0D5DD] bg-[#F5F6F7] px-4 text-sm font-bold text-[#667085]">
            <Lock size={17} />
            En attente du formateur
          </div>
        )}
      </CardContent>
    </Card>
  );
}
