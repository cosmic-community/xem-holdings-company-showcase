import { Testimonial } from '@/types'
import RichText from '@/components/RichText'

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const photo = testimonial.metadata?.client_photo

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="flex items-center gap-4">
        {photo && (
          <img
            src={`${photo.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
            alt={testimonial.metadata?.client_name || testimonial.title}
            width={80}
            height={80}
            className="h-14 w-14 rounded-full object-cover"
          />
        )}
        <div>
          <p className="text-base font-semibold text-ink-900">{testimonial.metadata?.client_name}</p>
          <p className="text-sm text-ink-500">{testimonial.metadata?.company}</p>
        </div>
      </div>
      <div className="mt-4 text-sm text-ink-500">
        <RichText content={testimonial.metadata?.quote} />
      </div>
    </div>
  )
}