"use client";

import { AppShell } from "@/components/app-shell";
import { RequireUser } from "@/components/require-user";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppStore } from "@/hooks/use-app-store";
import { formatDate } from "@/lib/utils";

export default function ProfilePage() {
  const { user, totalPlays, progress } = useAppStore();
  return (
    <RequireUser>
      <AppShell>
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>Profil</CardTitle>
            <p className="text-sm text-[#667085]">Informations de session du prototype interne.</p>
          </CardHeader>
          <CardContent className="grid gap-3 text-sm">
            <Row label="Nom" value={`${user?.firstName} ${user?.lastName}`} />
            <Row label="E-mail" value={user?.email ?? ""} />
            <Row label="Rôle" value={user?.role === "trainer" ? "Formateur" : "Stagiaire"} />
            <Row label="Dernière connexion" value={formatDate(user?.lastLoginAt)} />
            <Row label="Parties réalisées" value={totalPlays.toString()} />
            <Row label="Progression globale" value={`${progress} %`} />
          </CardContent>
        </Card>
      </AppShell>
    </RequireUser>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between gap-4 rounded-md bg-[#F5F6F7] px-4 py-3"><span className="text-[#667085]">{label}</span><strong>{value}</strong></div>;
}
