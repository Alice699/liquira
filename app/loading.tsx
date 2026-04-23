export default function RootLoading() {
  return (
    <div className="min-h-screen bg-[#05111d] px-4 py-6 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl animate-pulse space-y-6">
        <div className="h-16 rounded-full border border-white/8 bg-white/[0.04]" />
        <div className="rounded-[40px] border border-white/8 bg-white/[0.03] p-8">
          <div className="h-4 w-40 rounded bg-white/10" />
          <div className="mt-6 h-16 max-w-3xl rounded bg-white/10" />
          <div className="mt-4 h-6 max-w-2xl rounded bg-white/10" />
          <div className="mt-8 flex gap-3">
            <div className="h-12 w-36 rounded-full bg-white/10" />
            <div className="h-12 w-36 rounded-full bg-white/10" />
          </div>
        </div>
      </div>
    </div>
  );
}
