import localFont from "next/font/local";

/** Lokale lettertypes (SIL OFL): dezelfde bestanden als in de PDF. */
export const interTight = localFont({
  src: [
    { path: "../fonts/InterTight-Variable.woff2", weight: "100 900", style: "normal" },
    { path: "../fonts/InterTight-Variable-Italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-inter-tight",
  display: "swap",
});

export const instrumentSerif = localFont({
  src: [
    { path: "../fonts/InstrumentSerif-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/InstrumentSerif-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
});
