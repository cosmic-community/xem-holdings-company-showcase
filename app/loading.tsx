export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <div className="h-6 w-48 animate-pulse rounded bg-slate-200" />
      <div className="mt-4 h-4 w-80 animate-pulse rounded bg-slate-200" />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="h-48 animate-pulse rounded-2xl bg-slate-200" />
        ))}
      </div>
    </div>
  )
}