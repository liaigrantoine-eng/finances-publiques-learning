import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg" | "icon";
};

export function Button({ className, variant = "primary", size = "md", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md font-semibold transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-50",
        variant === "primary" && "bg-primary text-[#111111] shadow-sm hover:bg-[#74d10a]",
        variant === "secondary" && "border border-[#D0D5DD] bg-white text-[#111111] hover:border-primary",
        variant === "ghost" && "text-[#111111] hover:bg-[#EEF8E7]",
        variant === "danger" && "bg-[#D92D20] text-white hover:bg-[#B42318]",
        size === "sm" && "h-9 px-3 text-sm",
        size === "md" && "h-11 px-4 text-sm",
        size === "lg" && "h-12 px-5 text-base",
        size === "icon" && "h-10 w-10 p-0",
        className
      )}
      {...props}
    />
  );
}
