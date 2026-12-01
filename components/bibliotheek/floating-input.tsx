import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Floating Input
 *
 * Een invoerveld waarvan het label in het veld begint en bij focus of invoer
 * soepel naar boven schuift. Met optioneel icoon, hulptekst en foutmelding.
 * Puur CSS, gewoon een <input> met al zijn eigenschappen.
 */

export interface FloatingInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: React.ReactNode;
  hint?: string;
  error?: string;
}

export const FloatingInput = React.forwardRef<HTMLInputElement, FloatingInputProps>(function FloatingInput({ label, icon, hint, error, className, id, ...props }, ref) {
  const eigenId = React.useId();
  const veldId = id ?? eigenId;
  return (
    <div className={cn("w-full", className)}>
      <div className="relative">
        {icon && <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 [&>svg]:size-4">{icon}</span>}
        <input
          ref={ref}
          id={veldId}
          placeholder=" "
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={hint || error ? `${veldId}-uitleg` : undefined}
          className={cn(
            "peer h-14 w-full rounded-2xl border bg-white px-4 pb-2 pt-5 text-sm text-neutral-950 outline-none transition-[border-color,box-shadow] duration-300 dark:bg-neutral-950 dark:text-white",
            icon && "pl-11",
            error ? "border-red-400 focus:shadow-[0_0_0_4px_rgba(239,68,68,0.12)]" : "border-neutral-200 focus:border-indigo-500 focus:shadow-[0_0_0_4px_rgba(99,102,241,0.12)] dark:border-white/10",
          )}
          {...props}
        />
        <label
          htmlFor={veldId}
          className={cn(
            "pointer-events-none absolute top-1/2 -translate-y-1/2 text-sm text-neutral-500 transition-all duration-200 peer-focus:top-4 peer-focus:text-[11px] peer-focus:font-medium peer-[:not(:placeholder-shown)]:top-4 peer-[:not(:placeholder-shown)]:text-[11px] dark:text-white/50",
            icon ? "left-11" : "left-4",
            error ? "peer-focus:text-red-500" : "peer-focus:text-indigo-600 dark:peer-focus:text-indigo-400",
          )}
        >
          {label}
        </label>
      </div>
      {(error || hint) && (
        <p id={`${veldId}-uitleg`} className={cn("mt-1.5 px-1 text-xs", error ? "text-red-600 dark:text-red-400" : "text-neutral-500 dark:text-white/50")}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
});
