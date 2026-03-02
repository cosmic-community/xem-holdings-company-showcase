import Hero from '@/components/Hero'
import SectionHeading from '@/components/SectionHeading'
import ServiceCard from '@/components/ServiceCard'
import TeamCard from '@/components/TeamCard'
import TestimonialCard from '@/components/TestimonialCard'
import CaseStudyCard from '@/components/CaseStudyCard'
import CTA from '@/components/CTA'
import { getCaseStudies, getServices, getTeamMembers, getTestimonials } from '@/lib/queries'
import { CaseStudy, Service, TeamMember, Testimonial } from '@/types'

export default async function HomePage() {
  const services: Service[] = await getServices()
  const team: TeamMember[] = await getTeamMembers()
  const testimonials: Testimonial[] = await getTestimonials()
  const caseStudies: CaseStudy[] = await getCaseStudies()

  return (
    <div>
      <Hero />

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Services"
            subtitle="Programs designed to elevate financial outcomes with proven strategies."
            href="/services"
          />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {services.slice(0, 3).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Team"
            subtitle="Experienced strategists and advisors dedicated to your success."
            href="/team"
          />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {team.slice(0, 3).map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Testimonials"
            subtitle="What our clients say about partnering with XEM Holdings."
            href="/testimonials"
          />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {testimonials.slice(0, 2).map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            title="Case Studies"
            subtitle="Real outcomes from clients who implemented our systems."
            href="/case-studies"
          />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {caseStudies.slice(0, 2).map((caseStudy) => (
              <CaseStudyCard key={caseStudy.id} caseStudy={caseStudy} />
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </div>
  )
}