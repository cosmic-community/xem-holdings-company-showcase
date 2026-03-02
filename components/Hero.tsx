export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-brand-900 via-brand-700 to-brand-500 py-20 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-white/70">
          Financial strategy & growth
        </p>
        <h1 className="mt-4 text-4xl font-semibold md:text-5xl">
          Accelerate your wealth with confidence
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/80">
          XEM Holdings delivers proven systems, elite advisory, and tailored solutions for individuals and
          organizations seeking scalable financial success.
        </p>
        <div className="mt-8">
          <a
            href="/services"
            className="inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-700"
          >
            Explore Services
          </a>
        </div>
      </div>
    </section>
  )
}