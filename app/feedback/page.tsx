"use client";

import { AppShell } from "@/components/app-shell";
import { RequireUser } from "@/components/require-user";

export default function FeedbackPage() {
  return (
    <RequireUser>
      <AppShell>
        <h1 className="text-3xl font-black">FeedBack</h1>
      </AppShell>
    </RequireUser>
  );
}
