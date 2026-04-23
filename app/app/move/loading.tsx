export default function MoveLoading() {
  return (
    <div className="space-y-8">
      <section className="space-y-4 animate-pulse">
        <div className="h-3 w-24 rounded bg-white/10" />
        <div className="h-14 w-[28rem] max-w-full rounded bg-white/10" />
        <div className="h-5 w-[40rem] max-w-full rounded bg-white/10" />
      </section>

      <div className="h-40 rounded-[30px] border border-white/8 bg-white/[0.03] animate-pulse" />

      <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="h-[34rem] rounded-[32px] border border-white/8 bg-white/[0.03] animate-pulse" />
        <div className="space-y-4">
          <div className="h-44 rounded-[32px] border border-white/8 bg-white/[0.03] animate-pulse" />
          <div className="h-64 rounded-[32px] border border-white/8 bg-white/[0.03] animate-pulse" />
        </div>
      </section>
    </div>
  );
}
