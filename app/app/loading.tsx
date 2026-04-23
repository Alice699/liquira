export default function WorkspaceLoading() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="grid gap-4 xl:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div className="h-52 rounded-[30px] border border-white/8 bg-white/[0.03]" />
        <div className="h-52 rounded-[30px] border border-white/8 bg-white/[0.03]" />
        <div className="h-52 rounded-[30px] border border-white/8 bg-white/[0.03]" />
        <div className="h-52 rounded-[30px] border border-white/8 bg-white/[0.03]" />
      </div>
      <div className="h-72 rounded-[30px] border border-white/8 bg-white/[0.03]" />
      <div className="h-80 rounded-[30px] border border-white/8 bg-white/[0.03]" />
    </div>
  );
}
