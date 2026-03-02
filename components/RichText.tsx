interface RichTextProps {
  content?: string
}

export default function RichText({ content }: RichTextProps) {
  if (!content) {
    return <p className="text-sm text-ink-500">No content available.</p>
  }

  return <div className="prose prose-slate max-w-none" dangerouslySetInnerHTML={{ __html: content }} />
}