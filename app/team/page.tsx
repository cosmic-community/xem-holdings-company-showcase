import SectionHeading from '@/components/SectionHeading'
import TeamCard from '@/components/TeamCard'
import { getTeamMembers } from '@/lib/queries'
import { TeamMember } from '@/types'

export default async function TeamPage() {
  const team: TeamMember[] = await getTeamMembers()

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeading
        title="Our Team"
        subtitle="Dedicated specialists committed to excellence and client success."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {team.map((member) => (
          <TeamCard key={member.id} member={member} />
        ))}
      </div>
    </div>
  )
}