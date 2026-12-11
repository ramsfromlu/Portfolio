import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="font-mono text-sm uppercase tracking-[0.25em] text-accent">404 / Page not found</p>
        <h1 className="mt-4 font-serif text-5xl">This page drifted away.</h1>
        <Link className="mt-8 inline-flex min-h-11 items-center rounded-full bg-accent px-6 text-sm font-bold text-white" href="/">
          Return home
        </Link>
      </div>
    </main>
  );
}
