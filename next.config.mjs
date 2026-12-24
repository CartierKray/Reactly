/**
 * Pagina's van het bureau. Die staan sinds december 2026 op www.reactly.nl; daar
 * wijst elk oud adres vanzelf naar het juiste onderdeel. Tijdelijk doorgestuurd
 * (307), zodat een browser het niet voorgoed onthoudt.
 */
const NAAR_HOOFDSITE = ["/diensten", "/diensten/:dienst", "/prijzen", "/offerte", "/faq", "/privacybeleid", "/algemene-voorwaarden"];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lokaal bouwen naar `dist` (of NEXT_DIST_DIR, bv. voor een testbuild naast
  // de dev server); Vercel regelt zijn eigen uitvoermap.
  ...(process.env.NEXT_DIST_DIR
    ? { distDir: process.env.NEXT_DIST_DIR }
    : process.env.VERCEL
      ? {}
      : { distDir: "dist" }),
  poweredByHeader: false,
  images: {
    // Beeldoptimalisatie staat weer aan (stond uit): afbeeldingen worden in
    // AVIF/WebP en op de juiste maat geserveerd in plaats van als ruwe PNG/JPG.
    formats: ["image/avif", "image/webp"],
    // Geoptimaliseerde afbeeldingen een week in de cache (standaard 60 seconden).
    minimumCacheTTL: 60 * 60 * 24 * 7,
    remotePatterns: [
      { protocol: "https", hostname: "i.pravatar.cc", pathname: "/**" },
      { protocol: "https", hostname: "cdn.sanity.io", pathname: "/**" },
      { protocol: "https", hostname: "picsum.photos", pathname: "/**" },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
    // De code-route leest de broncode van de bibliotheek pas bij een verzoek
    // (All Access): neem die bestanden mee in de serverless functie.
    outputFileTracingIncludes: {
      "/api/bibliotheek/**": ["./components/bibliotheek/**/*"],
    },
  },
  async redirects() {
    return [
      // Het oude "klantportaal" is nu het ledendashboard van Reactly All Access.
      { source: "/signin", destination: "/account", permanent: true },
      { source: "/signup", destination: "/componenten/all-access", permanent: true },
      { source: "/all-access", destination: "/componenten/all-access", permanent: true },
      ...NAAR_HOOFDSITE.map((source) => ({ source, destination: `https://www.reactly.nl${source}`, permanent: false })),
    ];
  },
  async headers() {
    return [
      {
        // Video, 3D-scène en lettertypes veranderen zelden: lang cachen.
        source: "/:dir(video|spline|fonts)/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
      {
        // Afbeeldingen en logo's: een week, daarna op de achtergrond verversen.
        source: "/:dir(images|svg)/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
      {
        // Nette standaardheaders voor elke pagina.
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
