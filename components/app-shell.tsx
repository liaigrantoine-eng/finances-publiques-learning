"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BarChart3, Gamepad2, Home, LogOut, Menu, MessageSquareText, ShieldCheck, UserRound } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAppStore } from "@/hooks/use-app-store";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Accueil", icon: Home },
  { href: "/games", label: "Activités", icon: Gamepad2 },
  { href: "/results", label: "Mes résultats", icon: BarChart3 },
  { href: "/feedback", label: "FeedBack", icon: MessageSquareText },
  { href: "/trainer", label: "Tableau de bord formateur", icon: ShieldCheck, trainerOnly: true },
  { href: "/profile", label: "Profil", icon: UserRound }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user, totalPlays, progress, logout } = useAppStore();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  if (!user) return <>{children}</>;

  const visibleItems = navItems.filter((item) => !item.trainerOnly || user.role === "trainer");

  function handleLogout() {
    logout();
    router.push("/");
  }

  return (
    <div className="min-h-screen bg-[#F5F6F7]">
      <aside className="fixed left-0 top-0 hidden h-full w-72 border-r border-[#E4E7EC] bg-white p-4 lg:block">
        <Link href="/dashboard" className="flex items-center gap-3 rounded-md px-2 py-3">
          <span className="grid h-10 w-10 place-items-center rounded-md bg-[#111111] font-black text-primary">FP</span>
          <span>
            <span className="block text-sm font-bold">Finances publiques</span>
            <span className="text-xs text-[#667085]">Learning interne</span>
          </span>
        </Link>
        <nav className="mt-6 grid gap-1">
          {visibleItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold text-[#344054] transition hover:bg-[#EEF8E7]",
                pathname === item.href && "bg-[#EEF8E7] text-[#111111]"
              )}
            >
              <item.icon size={18} />
              {item.label}
            </Link>
          ))}
        </nav>
        <Button variant="ghost" className="absolute bottom-4 left-4 right-4 justify-start" onClick={handleLogout}>
          <LogOut size={18} />
          Déconnexion
        </Button>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-[#E4E7EC] bg-white/95 px-4 py-3 backdrop-blur">
          <div className="flex items-center justify-between gap-3">
            <Button variant="secondary" size="icon" className="lg:hidden" onClick={() => setOpen((value) => !value)} aria-label="Menu">
              <Menu size={18} />
            </Button>
            <div>
              <p className="text-sm font-bold">{user.firstName} {user.lastName}</p>
              <p className="text-xs text-[#667085]">{user.role === "trainer" ? "Formateur" : "Stagiaire"} · {totalPlays} parties</p>
            </div>
            <div className="hidden min-w-64 sm:block">
              <div className="mb-1 flex justify-between text-xs font-semibold text-[#667085]">
                <span>Progression globale</span>
                <span>{progress} %</span>
              </div>
              <Progress value={progress} />
            </div>
          </div>
          {open && (
            <nav className="mt-3 grid gap-1 lg:hidden">
              {visibleItems.map((item) => (
                <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-semibold hover:bg-[#EEF8E7]" onClick={() => setOpen(false)}>
                  <item.icon size={18} />
                  {item.label}
                </Link>
              ))}
              <button className="flex items-center gap-3 rounded-md px-3 py-2 text-left text-sm font-semibold hover:bg-[#EEF8E7]" onClick={handleLogout}>
                <LogOut size={18} />
                Déconnexion
              </button>
            </nav>
          )}
        </header>
        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
