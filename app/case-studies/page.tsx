import SectionHeading from '@/components/SectionHeading'
import CaseStudyCard from '@/components/CaseStudyCard'
import { getCaseStudies } from '@/lib/queries'
import { CaseStudy } from '@/types'

export default async function CaseStudiesPage() {
  const caseStudies: CaseStudy[] = await getCaseStudies()

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeading
        title="Case Studies"
        subtitle="Explore the proven outcomes of our strategic financial programs."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {caseStudies.map((caseStudy) => (
          <CaseStudyCard key={caseStudy.id} caseStudy={caseStudy} />
        ))}
      </div>
    </div>
  )
}