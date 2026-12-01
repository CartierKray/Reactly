import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-[100svh] place-items-center px-6 text-center">
      <div>
        <p className="eyebrow text-muted">404</p>
        <h1 className="display mt-4 text-6xl">Pagina niet gevonden</h1>
        <Link href="/" className="btn btn-primary mt-10">
          Terug naar de homepage
        </Link>
      </div>
    </main>
  );
}
