import SectionHeading from '@/components/SectionHeading'
import TestimonialCard from '@/components/TestimonialCard'
import { getTestimonials } from '@/lib/queries'
import { Testimonial } from '@/types'

export default async function TestimonialsPage() {
  const testimonials: Testimonial[] = await getTestimonials()

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeading
        title="Client Testimonials"
        subtitle="Credibility built on results and trusted partnerships."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.id} testimonial={testimonial} />
        ))}
      </div>
    </div>
  )
}