'use client'

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20 text-center">
      <h2 className="text-2xl font-semibold text-ink-900">Something went wrong</h2>
      <p className="mt-3 text-ink-500">Please try again. If the problem persists, contact support.</p>
      <button
        className="mt-6 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
        onClick={() => reset()}
      >
        Try again
      </button>
    </div>
  )
}