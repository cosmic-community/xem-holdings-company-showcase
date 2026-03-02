import SectionHeading from '@/components/SectionHeading'
import ServiceCard from '@/components/ServiceCard'
import { getServices } from '@/lib/queries'
import { Service } from '@/types'

export default async function ServicesPage() {
  const services: Service[] = await getServices()

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeading
        title="All Services"
        subtitle="Explore the full suite of programs designed to accelerate financial success."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  )
}