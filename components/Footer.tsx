export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="mx-auto max-w-6xl px-6 text-sm text-ink-500">
        <p>© {new Date().getFullYear()} XEM Holdings. All rights reserved.</p>
      </div>
    </footer>
  )
}