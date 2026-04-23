import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#05111d] px-5 py-8 text-ink sm:px-7 lg:px-10">
      <div className="mx-auto max-w-[920px] rounded-[36px] border border-line/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.045),rgba(255,255,255,0.015))] p-7 shadow-shell backdrop-blur-sm lg:p-9">
        <p className="text-[0.72rem] uppercase tracking-[0.28em] text-muted/68">Route not found</p>
        <h1 className="mt-4 max-w-[12ch] font-display text-[2.7rem] font-bold leading-[1.02] tracking-[-0.06em] text-ink">
          This Liquira page does not exist.
        </h1>
        <p className="mt-5 max-w-[62ch] text-sm leading-7 text-muted/88">
          The route may have changed, or the current local build is out of sync. Return to the landing page or open the main
          treasury workspace.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0b1421] transition hover:bg-white/92"
            href="/"
          >
            Return home
          </Link>
          <Link
            className="rounded-full border border-line/10 px-5 py-3 text-sm font-medium text-ink transition hover:border-line/20 hover:bg-white/[0.05]"
            href="/app/overview"
          >
            Open workspace
          </Link>
        </div>
      </div>
    </div>
  );
}
