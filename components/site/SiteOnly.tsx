"use client";

/**
 * components/site/SiteOnly.tsx
 *
 * Toont de onderdelen van de publieke website (navigatie, footer, chat,
 * cookievenster, metingen) overal behalve in het interne dashboard en het
 * ledendashboard (/account). Zo lekt er daar ook geen pixel of tag mee.
 */

import { usePathname } from "next/navigation";

export default function SiteOnly({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "";
  const intern = ["/dashboard", "/account"].some((p) => pathname === p || pathname.startsWith(`${p}/`));
  if (intern) return null;
  return <>{children}</>;
}
