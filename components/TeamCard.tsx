import { TeamMember } from '@/types'
import RichText from '@/components/RichText'

export default function TeamCard({ member }: { member: TeamMember }) {
  const headshot = member.metadata?.headshot

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      {headshot && (
        <img
          src={`${headshot.imgix_url}?w=400&h=400&fit=crop&auto=format,compress`}
          alt={member.title}
          width={200}
          height={200}
          className="h-40 w-40 rounded-2xl object-cover"
        />
      )}
      <h3 className="mt-4 text-lg font-semibold text-ink-900">{member.title}</h3>
      <p className="text-sm text-ink-500">{member.metadata?.role_title}</p>
      <div className="mt-3 text-sm text-ink-500">
        <RichText content={member.metadata?.short_bio} />
      </div>
    </div>
  )
}