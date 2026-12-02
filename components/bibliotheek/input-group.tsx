import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Input Group
 *
 * Een invoerveld met iets ervoor of erachter: een euroteken, "https://",
 * ".nl", een icoon of een knop. Het geheel krijgt één rand en één
 * focusring, zodat het als één veld voelt. Puur CSS.
 */

export interface InputGroupProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "prefix"> {
  label?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  hint?: string;
}

export function InputGroup({ label, prefix, suffix, hint, className, id, ...props }: InputGroupProps) {
  const veldId = id ?? props.name;
  return (
    <div className={cn("w-full max-w-sm", className)}>
      {label && (
        <label htmlFor={veldId} className="mb-1.5 block text-sm font-medium text-neutral-800 dark:text-white/85">
          {label}
        </label>
      )}
      <div className="flex h-11 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition focus-within:border-neutral-400 focus-within:ring-4 focus-within:ring-neutral-900/5 dark:border-white/10 dark:bg-neutral-900 dark:focus-within:border-white/25 dark:focus-within:ring-white/5">
        {prefix && <span className="flex items-center border-r border-neutral-200 bg-neutral-50 px-3 text-sm text-neutral-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-white/50 [&_svg]:size-4">{prefix}</span>}
        <input id={veldId} className="min-w-0 flex-1 bg-transparent px-3 text-sm text-neutral-900 outline-none placeholder:text-neutral-400 dark:text-white dark:placeholder:text-white/35" {...props} />
        {suffix && <span className="flex items-center border-l border-neutral-200 bg-neutral-50 px-3 text-sm text-neutral-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-white/50 [&_svg]:size-4">{suffix}</span>}
      </div>
      {hint && <p className="mt-1.5 text-xs text-neutral-500 dark:text-white/45">{hint}</p>}
    </div>
  );
}
