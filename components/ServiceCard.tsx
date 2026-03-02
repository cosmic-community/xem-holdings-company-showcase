import Link from 'next/link'
import { Service } from '@/types'

export default function ServiceCard({ service }: { service: Service }) {
  const image = service.metadata?.icon_image

  return (
    <Link
      href={`/services/${service.slug}`}
      className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
    >
      {image && (
        <img
          src={`${image.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
          alt={service.title}
          width={80}
          height={80}
          className="h-16 w-16 rounded-2xl object-cover"
        />
      )}
      <h3 className="mt-4 text-lg font-semibold text-ink-900">{service.title}</h3>
      <p className="mt-2 text-sm text-ink-500">{service.metadata?.short_description}</p>
    </Link>
  )
}