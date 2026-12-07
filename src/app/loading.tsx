export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 animate-pulse">
      <div className="h-8 w-56 rounded-xl bg-slate-200" />
      <div className="mt-3 h-4 w-96 max-w-full rounded-lg bg-slate-200/80" />
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className="h-48 rounded-2xl border border-slate-200 bg-white p-6"
          >
            <div className="h-10 w-10 rounded-xl bg-slate-200" />
            <div className="mt-4 h-5 w-40 rounded-lg bg-slate-200" />
            <div className="mt-2 h-3 w-full rounded bg-slate-100" />
            <div className="mt-2 h-3 w-2/3 rounded bg-slate-100" />
          </div>
        ))}
      </div>
    </div>
  );
}
