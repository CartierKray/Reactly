"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

/**
 * components/site/StilBuitenBeeld.tsx
 *
 * Zet de CSS-animaties stil in blokken die buiten beeld zijn: elk element met
 * `data-stil-buiten-beeld` krijgt `data-stil` zolang het niet (bijna) in beeld
 * is, en globals.css schakelt daarbinnen de animaties uit. Op een telefoon
 * liepen er ruim honderd animaties tegelijk, ook ver onder de vouw; elk is een
 * eigen laag in het geheugen. Komt het blok in beeld, dan lopen ze gewoon
 * weer. In- en uitkomende animaties (.enter, .reveal) blijven ongemoeid.
 */

export default function StilBuitenBeeld() {
  const pad = usePathname();

  React.useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (items) => {
        for (const e of items) (e.target as HTMLElement).toggleAttribute("data-stil", !e.isIntersecting);
      },
      { rootMargin: "200px 0px" },
    );
    const gezien = new WeakSet<Element>();
    const zoek = () => {
      document.querySelectorAll("[data-stil-buiten-beeld]").forEach((el) => {
        if (gezien.has(el)) return;
        gezien.add(el);
        io.observe(el);
      });
    };
    zoek();
    let frame = 0;
    const mo = new MutationObserver(() => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          zoek();
        });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      cancelAnimationFrame(frame);
      mo.disconnect();
      io.disconnect();
    };
  }, [pad]);

  return null;
}
