import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-24 text-slate-100">
      <div className="max-w-xl rounded-[32px] border border-white/10 bg-white/10 p-10 text-center shadow-soft backdrop-blur-xl">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">404</p>
        <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">This page is not available.</h1>
        <p className="mt-4 text-lg leading-8 text-slate-300">
          The requested route does not exist. Return to the portfolio home and explore the experience sections.
        </p>
        <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:translate-y-[-2px]">
          <ArrowLeft size={16} />
          Back to home
        </Link>
      </div>
    </main>
  );
}
