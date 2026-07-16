'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, LogIn, Menu, PlusCircle, Search, X } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

export function EditableNavbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { session, logout } = useEditableLocalAuthSession()
  const navItems = useMemo(
    () => SITE_CONFIG.tasks.filter((task) => task.enabled && task.key !== 'profile').map((task) => ({ label: task.label, href: task.route })),
    [],
  )

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--editable-border)] bg-[var(--editable-nav-bg)] backdrop-blur-xl">
      <nav className="mx-auto flex min-h-[88px] w-full max-w-[var(--editable-container)] items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex shrink-0 items-center pr-2" aria-label={`${SITE_CONFIG.name} home`}>
          <img src="/favicon.png" alt="" className="h-11 w-11 rounded-xl object-contain" />
        </Link>

        <form action="/search" className="hidden min-w-0 flex-1 md:flex">
          <div className="flex w-full max-w-[520px] items-center rounded-full border border-[var(--editable-border)] bg-[var(--editable-search-bg)] px-5 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
            <input
              name="q"
              type="search"
              placeholder="What are you looking for?"
              className="min-w-0 flex-1 bg-transparent text-sm text-[var(--slot4-page-text)] outline-none"
            />
            <button
              type="submit"
              className="ml-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#ec5b98] text-white transition hover:scale-[1.03] hover:brightness-95"
              aria-label="Search"
            >
              <Search className="h-4.5 w-4.5" />
            </button>
          </div>
        </form>

        <div className="ml-auto hidden items-center gap-1 lg:flex">
          {navItems.slice(0, 5).map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  active ? 'bg-[var(--slot4-accent-soft)] text-[var(--slot4-accent)]' : 'text-[var(--slot4-page-text)] hover:bg-white/70'
                }`}
              >
                {item.label}
                <ChevronDown className="h-3.5 w-3.5 opacity-70" />
              </Link>
            )
          })}
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          {session ? (
            <>
              <Link
                href="/create"
                className="hidden items-center gap-2 rounded-full bg-[var(--editable-cta-bg)] px-5 py-3 text-sm font-semibold text-[var(--editable-cta-text)] transition hover:-translate-y-0.5 hover:brightness-95 sm:inline-flex"
              >
                <PlusCircle className="h-4 w-4" />
                Create
              </Link>
              <button
                type="button"
                onClick={logout}
                className="hidden rounded-full px-4 py-3 text-sm font-semibold text-[var(--slot4-page-text)] transition hover:bg-white/70 sm:inline-flex"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link href="/signup" className="hidden px-3 py-2 text-sm font-semibold text-[var(--slot4-page-text)] sm:inline-flex">
                Sign up
              </Link>
              <Link
                href="/login"
                className="hidden items-center gap-2 rounded-full bg-[var(--slot4-dark-bg)] px-5 py-3 text-sm font-semibold text-[var(--slot4-dark-text)] transition hover:-translate-y-0.5 hover:brightness-110 sm:inline-flex"
              >
                <LogIn className="h-4 w-4" />
                Log in
              </Link>
            </>
          )}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--editable-border)] bg-white/80 lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] px-4 py-5 lg:hidden">
          <form action="/search" className="mb-4 flex items-center gap-3 rounded-full border border-[var(--editable-border)] bg-[var(--editable-search-bg)] px-4 py-3">
            <Search className="h-4 w-4 text-[var(--slot4-muted-text)]" />
            <input
              name="q"
              type="search"
              placeholder="What are you looking for?"
              className="min-w-0 flex-1 bg-transparent text-sm text-[var(--slot4-page-text)] outline-none"
            />
          </form>

          <div className="grid gap-2">
            {[{ label: 'Home', href: '/' }, ...navItems, ...(session ? [{ label: 'Create', href: '/create' }] : [{ label: 'Login', href: '/login' }, { label: 'Sign up', href: '/signup' }])].map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    active ? 'bg-[var(--slot4-accent-soft)] text-[var(--slot4-accent)]' : 'bg-white/60 text-[var(--slot4-page-text)]'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
            {session ? (
              <button
                type="button"
                onClick={() => {
                  logout()
                  setOpen(false)
                }}
                className="rounded-2xl bg-[var(--slot4-dark-bg)] px-4 py-3 text-left text-sm font-semibold text-[var(--slot4-dark-text)]"
              >
                Log out
              </button>
            ) : null}
          </div>
        </div>
      ) : null}
    </header>
  )
}
