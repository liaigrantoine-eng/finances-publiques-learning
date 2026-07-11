"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, Clock3, Network, Scale } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { games } from "@/data/games";
import { useAppStore } from "@/hooks/use-app-store";
import { loginSchema } from "@/lib/validations";

const iconMap = { Network, Clock3, Scale };

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAppStore();
  const { notify } = useToast();
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "" });
  const [error, setError] = useState("");

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const parsed = loginSchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Veuillez vérifier le formulaire.");
      return;
    }
    const user = login(parsed.data);
    notify({ message: `Bienvenue ${user.firstName}, session ouverte.`, tone: "success" });
    router.push("/dashboard");
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-white shape-grid">
      <div className="absolute right-8 top-8 h-28 w-28 rotate-12 rounded-lg bg-primary/80" />
      <div className="absolute bottom-14 left-8 h-20 w-40 rounded-lg bg-[#111111]" />
      <div className="absolute bottom-28 right-20 h-16 w-16 rounded-full bg-[#7A5AF8]" />
      <section className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-5 py-10 lg:grid-cols-[1.08fr_0.92fr]">
        <div>
          <p className="mb-4 inline-flex rounded-full bg-[#EEF8E7] px-3 py-1 text-sm font-bold text-[#285D00]">Formation interne · mini-jeux</p>
          <h1 className="max-w-3xl text-5xl font-black leading-tight text-[#111111] sm:text-6xl">Les finances publiques en pratique</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#667085]">
            Une plateforme claire et interactive pour compléter deux jours de formation par des exercices jouables,
            des résultats sauvegardés et une synthèse formateur.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {games.map((game) => {
              const Icon = iconMap[game.icon as keyof typeof iconMap];
              return (
                <div key={game.slug} className="rounded-lg border border-[#E4E7EC] bg-white/90 p-4 shadow-sm">
                  <Icon className="mb-3 text-primary" size={24} />
                  <p className="text-sm font-bold">{game.title}</p>
                </div>
              );
            })}
          </div>
        </div>
        <Card className="p-6">
          <h2 className="text-2xl font-black">Accéder à la plateforme</h2>
          <p className="mt-2 text-sm text-[#667085]">Saisissez votre identité professionnelle. Aucun mot de passe n&apos;est demandé pour ce MVP interne.</p>
          <form className="mt-6 grid gap-4" onSubmit={submit}>
            <label className="grid gap-1 text-sm font-semibold">Prénom<Input value={form.firstName} onChange={(event) => setForm({ ...form, firstName: event.target.value })} /></label>
            <label className="grid gap-1 text-sm font-semibold">Nom<Input value={form.lastName} onChange={(event) => setForm({ ...form, lastName: event.target.value })} /></label>
            <label className="grid gap-1 text-sm font-semibold">E-mail professionnel<Input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
            {error && <p className="rounded-md bg-[#FEF3F2] p-3 text-sm font-semibold text-[#B42318]">{error}</p>}
            <Button size="lg" type="submit">Accéder à la plateforme <ArrowRight size={18} /></Button>
            <p className="text-xs text-[#667085]">Compte formateur de démonstration : formateur@demo.fr</p>
          </form>
        </Card>
      </section>
    </main>
  );
}
