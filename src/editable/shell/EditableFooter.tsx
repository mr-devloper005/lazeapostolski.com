'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

export function EditableFooter() {
  const taskLinks = SITE_CONFIG.tasks.filter((task) => task.enabled && task.key !== 'profile')
  const year = new Date().getFullYear()
  const { session, logout } = useEditableLocalAuthSession()

  return (
    <footer className="mt-auto overflow-hidden border-t border-white/10 bg-[var(--editable-footer-bg)] text-[var(--editable-footer-text)]">
      <div className="mx-auto grid max-w-[var(--editable-container)] gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_0.9fr_0.9fr] lg:px-8">
        <div>
          <Link href="/" className="inline-flex" aria-label={`${SITE_CONFIG.name} home`}>
            <img src="/favicon.png" alt="" className="h-16 w-16 rounded-2xl object-contain" />
          </Link>
          <p className="mt-4 max-w-md text-sm leading-7 text-[color:rgba(251,245,221,0.74)]">
            {globalContent.footer?.description || SITE_CONFIG.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[color:rgba(251,245,221,0.72)]">
              Visual discovery
            </span>
            <span className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[color:rgba(251,245,221,0.72)]">
              Editorial reading
            </span>
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--slot4-accent-soft)]">Explore</h3>
          <div className="mt-5 grid gap-3">
            {taskLinks.map((task) => (
              <Link key={task.key} href={task.route} className="inline-flex items-center gap-2 text-sm font-medium text-[color:rgba(251,245,221,0.78)] transition hover:text-white">
                {task.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--slot4-accent-soft)]">Access</h3>
          <div className="mt-5 grid gap-3">
            <Link href="/about" className="text-sm font-medium text-[color:rgba(251,245,221,0.78)] transition hover:text-white">About</Link>
            <Link href="/contact" className="text-sm font-medium text-[color:rgba(251,245,221,0.78)] transition hover:text-white">Contact</Link>
            {session ? (
              <>
                <Link href="/create" className="text-sm font-medium text-[color:rgba(251,245,221,0.78)] transition hover:text-white">Create</Link>
                <button type="button" onClick={logout} className="text-left text-sm font-medium text-[color:rgba(251,245,221,0.78)] transition hover:text-white">Log out</button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-sm font-medium text-[color:rgba(251,245,221,0.78)] transition hover:text-white">Log in</Link>
                <Link href="/signup" className="text-sm font-medium text-[color:rgba(251,245,221,0.78)] transition hover:text-white">Sign up</Link>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-5 text-center text-xs uppercase tracking-[0.18em] text-[color:rgba(251,245,221,0.52)]">
        Copyright {year} {SITE_CONFIG.name}
      </div>
    </footer>
  )
}
