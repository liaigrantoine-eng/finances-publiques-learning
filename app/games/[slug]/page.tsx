"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { AlertTriangle } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { RequireUser } from "@/components/require-user";
import { AdministrationsGame } from "@/components/games/administrations-game";
import { ChronologyGame } from "@/components/games/chronology-game";
import { PrinciplesGame } from "@/components/games/principles-game";
import { games } from "@/data/games";
import type { GameSlug } from "@/types/domain";

const components: Record<GameSlug, React.ComponentType> = {
  administrations: AdministrationsGame,
  chronology: ChronologyGame,
  "budget-principles": PrinciplesGame
};

export default function GamePage() {
  const params = useParams<{ slug: GameSlug }>();
  const game = games.find((item) => item.slug === params.slug);
  const GameComponent = components[params.slug];
  if (!game || !GameComponent) {
    return (
      <RequireUser>
        <AppShell>
          <h1 className="text-2xl font-black">Jeu introuvable</h1>
          <Link className="mt-3 inline-flex font-bold text-[#285D00]" href="/games">Retour aux activités</Link>
        </AppShell>
      </RequireUser>
    );
  }

  return (
    <RequireUser>
      <AppShell>
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <Link className="text-sm font-bold text-[#285D00]" href="/games">← Retour aux activités</Link>
            <h1 className="mt-2 text-3xl font-black">{game.title}</h1>
            <p className="mt-1 text-[#667085]">{game.description}</p>
          </div>
          <div className="flex items-center gap-2 rounded-md bg-[#FFF7E8] px-3 py-2 text-sm font-semibold text-[#B54708]">
            <AlertTriangle size={16} />
            Confirmation recommandée avant de quitter une partie.
          </div>
        </div>
        <GameComponent />
      </AppShell>
    </RequireUser>
  );
}
