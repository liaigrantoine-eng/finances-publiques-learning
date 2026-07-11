"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { CheckCircle2, X } from "lucide-react";

type Toast = { id: string; message: string; tone?: "success" | "error" | "info" };
type ToastContextValue = { notify: (toast: Omit<Toast, "id">) => void };

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const value = useMemo(
    () => ({
      notify(toast: Omit<Toast, "id">) {
        const id = crypto.randomUUID();
        setToasts((current) => [...current, { ...toast, id }]);
        window.setTimeout(() => setToasts((current) => current.filter((item) => item.id !== id)), 3500);
      }
    }),
    []
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 grid gap-2">
        {toasts.map((toast) => (
          <div key={toast.id} className="flex min-w-72 items-center gap-3 rounded-lg border border-[#D0D5DD] bg-white p-3 text-sm shadow-soft">
            <CheckCircle2 className={toast.tone === "error" ? "text-[#D92D20]" : "text-primary"} size={18} />
            <span className="flex-1">{toast.message}</span>
            <button aria-label="Fermer" onClick={() => setToasts((current) => current.filter((item) => item.id !== toast.id))}>
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside ToastProvider");
  return context;
}
