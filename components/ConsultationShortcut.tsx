'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icons } from './Icons'

export default function ConsultationShortcut() {
  const pathname = usePathname()
  const style = 'bg-navy-900 text-white pl-5 pr-6 py-4 rounded-full shadow-2xl inline-flex items-center gap-2 font-bold text-sm hover:bg-navy-800 transition-colors'
  const label = (
    <>
      <Icons.Calendar className="w-5 h-5 shrink-0" aria-hidden="true" />
      Request a Consultation
    </>
  )

  if (pathname !== '/contact') return <Link href="/contact" className={style}>{label}</Link>

  function focusForm() {
    const field = document.getElementById('contact-success') ?? document.getElementById('contact-name')
    if (!field) return
    field.focus({ preventScroll: true })
    field.scrollIntoView({ block: 'center', behavior: 'instant' })
  }

  return <button type="button" onClick={focusForm} className={style}>{label}</button>
}
