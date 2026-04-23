"use client";

import Link from "next/link";

type AppErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function AppError({ error, reset }: AppErrorProps) {
  return (
    <div className="min-h-screen bg-[#05111d] px-5 py-8 text-ink sm:px-7 lg:px-10">
      <div className="mx-auto max-w-[920px] rounded-[36px] border border-line/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.045),rgba(255,255,255,0.015))] p-7 shadow-shell backdrop-blur-sm lg:p-9">
        <p className="text-[0.72rem] uppercase tracking-[0.28em] text-muted/68">Runtime interruption</p>
        <h1 className="mt-4 max-w-[14ch] font-display text-[2.7rem] font-bold leading-[1.02] tracking-[-0.06em] text-ink">
          Liquira hit a local runtime error.
        </h1>
        <p className="mt-5 max-w-[62ch] text-sm leading-7 text-muted/88">
          The application shell loaded, but this route failed during rendering. Retry the view first. If the issue keeps
          returning in local development, reset the dev server and rebuild the route cache.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <button
            className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0b1421] transition hover:bg-white/92"
            onClick={() => reset()}
            type="button"
          >
            Retry route
          </button>
          <Link
            className="rounded-full border border-line/10 px-5 py-3 text-sm font-medium text-ink transition hover:border-line/20 hover:bg-white/[0.05]"
            href="/"
          >
            Return home
          </Link>
        </div>

        <div className="mt-8 rounded-[24px] border border-line/8 bg-white/[0.022] px-5 py-4">
          <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/62">Local recovery</p>
          <div className="mt-3 space-y-2 text-sm leading-7 text-muted/84">
            <p>1. Stop the local dev server.</p>
            <p>2. Run `npm run dev:reset:windows`.</p>
            <p>3. If dev remains unstable, use `npm run preview:reset` for a production-like local run.</p>
          </div>
        </div>

        {error?.message ? (
          <div className="mt-6 rounded-[24px] border border-danger/20 bg-danger/10 px-5 py-4 text-sm leading-7 text-ink/92">
            <p className="text-[0.72rem] uppercase tracking-[0.24em] text-danger">Error detail</p>
            <p className="mt-3 break-words text-muted/90">{error.message}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
