'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icons } from './Icons'
import { CONTACT_INFO } from '../constants'

export default function ConsultationShortcut() {
  const pathname = usePathname()
  const style = 'bg-navy-900 text-white pl-5 pr-6 py-4 rounded-full shadow-2xl inline-flex items-center gap-2 font-bold text-sm hover:bg-navy-800 transition-colors'
  const label = (
    <>
      <Icons.Calendar className="w-5 h-5 shrink-0" aria-hidden="true" />
      Request a Consultation
    </>
  )

  function focusForm() {
    const field = document.getElementById('contact-success') ?? document.getElementById('contact-name')
    if (!field) return
    field.focus({ preventScroll: true })
    field.scrollIntoView({ block: 'center', behavior: 'instant' })
  }

  const isDocked = pathname === '/fees' || pathname.startsWith('/guides/')
  return (
    <div className={isDocked ? 'lg:hidden h-[calc(69px+env(safe-area-inset-bottom))]' : 'lg:hidden'}>
      <div className={isDocked
        ? 'fixed inset-x-0 bottom-0 z-40 flex items-center gap-2.5 border-t border-slate-200 bg-white px-4 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] shadow-lg'
        : 'fixed bottom-6 right-6 z-40 flex items-center gap-3'}>
        <a
          href={`tel:${CONTACT_INFO.PHONE}`}
          aria-label={`Call us now at ${CONTACT_INFO.PHONE}`}
          className={isDocked
            ? 'flex size-12 shrink-0 items-center justify-center rounded-sm bg-gold-400 text-navy-900 hover:bg-gold-500'
            : 'bg-[#C5A028] text-white p-4 rounded-full shadow-2xl flex items-center justify-center hover:bg-[#B49120] transition-colors'}
        >
          <Icons.Phone className={isDocked ? 'size-5' : 'size-6'} aria-hidden="true" />
        </a>
        {pathname === '/contact' ? (
          <button type="button" onClick={focusForm} className={style}>{label}</button>
        ) : (
          <Link href="/contact" className={isDocked
            ? 'flex min-h-12 flex-1 items-center justify-center gap-2 rounded-sm bg-navy-900 px-2 text-center text-sm font-bold text-white hover:bg-navy-800'
            : style}>{label}</Link>
        )}
      </div>
    </div>
  )
}
