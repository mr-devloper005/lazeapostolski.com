import Link from 'next/link'
import {
  ArrowRight,
  ChevronRight,
  Clock3,
  Compass,
  MessageSquare,
  Search,
  Sparkles,
  Star,
} from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { HomeTimeSection } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import { SITE_CONFIG } from '@/lib/site-config'
import { pagesContent } from '@/editable/content/pages.content'
import { getEditableExcerpt, getEditablePostImage, postHref } from '@/editable/cards/PostCards'

type HomeSectionProps = {
  primaryTask: TaskKey
  primaryRoute: string
  posts: SitePost[]
  timeSections: HomeTimeSection[]
}

const container = 'mx-auto w-full max-w-[var(--editable-container)] px-4 sm:px-6 lg:px-8'

function categoryOf(post?: SitePost | null) {
  const content = post?.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
  return (typeof content.category === 'string' && content.category) || post?.tags?.[0] || 'Curated'
}

function dedupePosts(posts: SitePost[]) {
  const seen = new Set<string>()
  const out: SitePost[] = []
  for (const post of posts) {
    const key = post.slug || post.id || post.title
    if (!key || seen.has(key)) continue
    seen.add(key)
    out.push(post)
  }
  return out
}

function StatPill({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[var(--editable-border)] bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--slot4-muted-text)]">
      <span className="h-2 w-2 rounded-full bg-[var(--slot4-accent)]" />
      {label}
    </span>
  )
}

function FeaturedCard({ post, href }: { post: SitePost; href: string }) {
  return (
    <Link href={href} className="group relative block overflow-hidden rounded-[2rem] border border-[var(--editable-border)] bg-[var(--slot4-dark-bg)] text-[var(--slot4-dark-text)] shadow-[0_25px_80px_rgba(24,49,26,0.18)]">
      <div className="relative min-h-[430px]">
        <img src={getEditablePostImage(post)} alt={post.title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,30,13,0.08),rgba(12,30,13,0.88))]" />
        <div className="relative z-10 flex h-full min-h-[430px] flex-col justify-end p-7 sm:p-8">
          <span className="w-fit rounded-full bg-white/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/78">
            Featured profile
          </span>
          <h2 className="editable-display mt-4 max-w-2xl text-4xl font-semibold leading-[0.95] tracking-[-0.05em] sm:text-5xl">
            {post.title}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-white/78">{getEditableExcerpt(post, 150)}</p>
          <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[var(--slot4-page-text)]">
            Open story
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  )
}

function ImageFirstCard({ post, href }: { post: SitePost; href: string }) {
  return (
    <Link href={href} className="group block overflow-hidden rounded-[2rem] border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] shadow-[0_16px_50px_rgba(24,49,26,0.09)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={getEditablePostImage(post)} alt={post.title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
      </div>
      <div className="p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--slot4-accent)]">{categoryOf(post)}</p>
        <h3 className="editable-display mt-3 line-clamp-2 text-2xl font-semibold leading-tight tracking-[-0.04em] text-[var(--slot4-page-text)]">
          {post.title}
        </h3>
      </div>
    </Link>
  )
}

function CompactCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link href={href} className="group flex items-start gap-4 rounded-[1.7rem] border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-4 shadow-[0_10px_34px_rgba(24,49,26,0.06)]">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--slot4-accent-soft)] text-sm font-bold text-[var(--slot4-accent)]">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--slot4-muted-text)]">{categoryOf(post)}</p>
        <h3 className="editable-display mt-1 line-clamp-2 text-xl font-semibold leading-tight tracking-[-0.03em] text-[var(--slot4-page-text)] group-hover:text-[var(--slot4-accent)]">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--slot4-muted-text)]">{getEditableExcerpt(post, 90)}</p>
      </div>
    </Link>
  )
}

function HorizontalCard({ post, href }: { post: SitePost; href: string }) {
  return (
    <Link href={href} className="group grid gap-5 overflow-hidden rounded-[2rem] border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-4 shadow-[0_16px_50px_rgba(24,49,26,0.08)] sm:grid-cols-[240px_minmax(0,1fr)]">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.4rem]">
        <img src={getEditablePostImage(post)} alt={post.title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
      </div>
      <div className="min-w-0 self-center py-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--slot4-accent)]">{categoryOf(post)}</p>
        <h3 className="editable-display mt-3 line-clamp-2 text-3xl font-semibold leading-tight tracking-[-0.04em] text-[var(--slot4-page-text)]">
          {post.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-7 text-[var(--slot4-muted-text)]">{getEditableExcerpt(post, 165)}</p>
      </div>
    </Link>
  )
}

function EditorialListCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link href={href} className="group flex items-start justify-between gap-5 border-b border-[var(--editable-border)] py-5 last:border-b-0">
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--slot4-muted-text)]">
          Story {String(index + 1).padStart(2, '0')}
        </p>
        <h3 className="editable-display mt-2 line-clamp-2 text-[1.75rem] font-semibold leading-tight tracking-[-0.04em] text-[var(--slot4-page-text)] group-hover:text-[var(--slot4-accent)]">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-7 text-[var(--slot4-muted-text)]">{getEditableExcerpt(post, 130)}</p>
      </div>
      <ArrowRight className="mt-2 h-5 w-5 shrink-0 text-[var(--slot4-muted-text)] transition group-hover:translate-x-1 group-hover:text-[var(--slot4-accent)]" />
    </Link>
  )
}

function AnnouncementBand() {
  return (
    <div className={container}>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-4 rounded-full border border-[rgba(236,91,152,0.15)] bg-[rgba(249,232,240,0.9)] px-6 py-4 text-center text-sm text-[var(--slot4-page-text)]">
        <span className="inline-flex items-center gap-2 font-semibold">
          <Sparkles className="h-4 w-4 text-[#ec5b98]" />
          Fresh visual stories, profiles, and inspiration collected in one place.
        </span>
        <Link href="/search" className="rounded-full border border-[var(--editable-border)] bg-white px-5 py-2 text-sm font-semibold transition hover:-translate-y-0.5">
          Start browsing
        </Link>
      </div>
    </div>
  )
}

export function EditableHomeHero({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)])
  const heroTitle = pagesContent.home.hero.title?.join(' ') || `Discover the best of ${SITE_CONFIG.name}`
  const spotlight = pool.slice(0, 9)
  const heroLead = spotlight[0]
  const secondary = spotlight[1]
  const compact = spotlight.slice(2, 6)
  const tags = SITE_CONFIG.tasks.filter((task) => task.enabled).slice(0, 6)

  return (
    <section className="pb-12 pt-4 sm:pb-16">
      <AnnouncementBand />
      <div className={`${container} pt-12`}>
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="editable-display text-balance text-5xl font-semibold leading-[0.94] tracking-[-0.06em] text-[var(--slot4-page-text)] sm:text-6xl lg:text-[5rem]">
            {heroTitle}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[var(--slot4-muted-text)] sm:text-lg">
            {pagesContent.home.hero.description}
          </p>

          <form action="/search" className="mx-auto mt-8 flex w-full max-w-2xl items-center rounded-full border border-[var(--editable-border)] bg-white px-5 py-3 shadow-[0_18px_60px_rgba(24,49,26,0.08)]">
            <Search className="h-5 w-5 shrink-0 text-[var(--slot4-muted-text)]" />
            <input
              name="q"
              placeholder="Search portraits, stories, references, and more"
              className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-[var(--slot4-page-text)] outline-none"
            />
            <button type="submit" className="inline-flex h-12 items-center rounded-full bg-[#ec5b98] px-6 text-sm font-semibold text-white transition hover:brightness-95">
              Search
            </button>
          </form>

          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            {tags.map((task) => (
              <Link key={task.key} href={task.route} className="rounded-full border border-[var(--editable-border)] bg-white/70 px-4 py-2 text-sm font-medium text-[var(--slot4-page-text)] transition hover:border-[var(--slot4-accent)] hover:text-[var(--slot4-accent)]">
                {task.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="space-y-6">
            {heroLead ? <FeaturedCard post={heroLead} href={postHref(primaryTask, heroLead, primaryRoute)} /> : null}
            {secondary ? <HorizontalCard post={secondary} href={postHref(primaryTask, secondary, primaryRoute)} /> : null}
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] border border-[var(--editable-border)] bg-[linear-gradient(180deg,rgba(255,253,246,0.96),rgba(243,236,200,0.96))] p-6 shadow-[0_18px_60px_rgba(24,49,26,0.08)]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--slot4-accent)]">Discover</p>
              <h2 className="editable-display mt-3 text-3xl font-semibold leading-[1] tracking-[-0.05em] text-[var(--slot4-page-text)]">
                A gallery-like homepage shaped by live content.
              </h2>
              <div className="mt-5 flex flex-wrap gap-2">
                <StatPill label="Image-first highlights" />
                <StatPill label="Editorial profiles" />
                <StatPill label="Fast search" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {compact.map((post, index) => (
                <CompactCard key={post.id || post.slug} post={post} href={postHref(primaryTask, post, primaryRoute)} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function EditableStoryRail({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)]).slice(0, 8)
  if (!pool.length) return null

  return (
    <section className="pb-12 sm:pb-16">
      <div className={container}>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--slot4-accent)]">Featured picks</p>
            <h2 className="editable-display mt-2 text-4xl font-semibold leading-none tracking-[-0.05em] text-[var(--slot4-page-text)]">
              Creative profiles worth opening next
            </h2>
          </div>
          <Link href={primaryRoute} className="hidden items-center gap-2 rounded-full bg-[var(--slot4-dark-bg)] px-5 py-3 text-sm font-semibold text-[var(--slot4-dark-text)] lg:inline-flex">
            View all
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="columns-1 gap-6 [column-fill:_balance] md:columns-2 xl:columns-4">
          {pool.map((post, index) => (
            <div key={post.id || post.slug || index} className="mb-6 break-inside-avoid">
              <ImageFirstCard post={post} href={postHref(primaryTask, post, primaryRoute)} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function EditableMagazineSplit({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)])
  const rail = pool.slice(0, 4)
  const list = pool.slice(4, 9)
  if (!rail.length && !list.length) return null

  return (
    <section className="pb-12 sm:pb-16">
      <div className={container}>
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[2rem] border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-6 shadow-[0_18px_55px_rgba(24,49,26,0.08)]">
            <div className="flex items-center gap-3">
              <Compass className="h-5 w-5 text-[var(--slot4-accent)]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--slot4-accent)]">Editorial selection</p>
            </div>
            <div className="mt-6 grid gap-5">
              {rail.map((post, index) => (
                <HorizontalCard key={post.id || post.slug || index} post={post} href={postHref(primaryTask, post, primaryRoute)} />
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-[var(--editable-border)] bg-[linear-gradient(180deg,rgba(255,253,246,0.92),rgba(231,225,177,0.82))] p-6 shadow-[0_18px_55px_rgba(24,49,26,0.08)]">
            <div className="flex items-center gap-3">
              <Clock3 className="h-5 w-5 text-[var(--slot4-accent)]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--slot4-accent)]">Reading list</p>
            </div>
            <div className="mt-4">
              {list.map((post, index) => (
                <EditorialListCard key={post.id || post.slug || index} post={post} href={postHref(primaryTask, post, primaryRoute)} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const sectionCopy: Record<string, { eyebrow: string; title: string }> = {
  spotlight: { eyebrow: 'This week', title: 'New arrivals in the spotlight' },
  browse: { eyebrow: 'Trending', title: 'Freshly opened and widely saved' },
  index: { eyebrow: 'Archive', title: 'Collected pieces worth revisiting' },
}

export function EditableTimeCollections({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const sections =
    timeSections.length > 0
      ? timeSections
      : ([
          { key: 'spotlight', posts: posts.slice(0, 6), href: primaryRoute },
          { key: 'browse', posts: posts.slice(6, 12), href: primaryRoute },
          { key: 'index', posts: posts.slice(12, 18), href: primaryRoute },
        ] as Pick<HomeTimeSection, 'key' | 'posts' | 'href'>[])

  const visible = sections.filter((section) => section.posts.length)
  if (!visible.length) return null

  return (
    <>
      {visible.map((section, sectionIndex) => {
        const copy = sectionCopy[section.key] || { eyebrow: 'Collection', title: 'More to discover' }
        return (
          <section key={section.key} className="pb-12 sm:pb-16">
            <div className={container}>
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--slot4-accent)]">{copy.eyebrow}</p>
                  <h2 className="editable-display mt-2 text-4xl font-semibold leading-none tracking-[-0.05em] text-[var(--slot4-page-text)]">
                    {copy.title}
                  </h2>
                </div>
                <Link href={section.href || primaryRoute} className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--slot4-accent)]">
                  See all
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className={`grid gap-5 ${sectionIndex % 2 === 0 ? 'md:grid-cols-2 xl:grid-cols-4' : 'md:grid-cols-2 xl:grid-cols-3'}`}>
                {section.posts.slice(0, sectionIndex % 2 === 0 ? 8 : 6).map((post, index) => (
                  <div key={post.id || post.slug || index}>
                    {sectionIndex % 2 === 0 ? (
                      <ImageFirstCard post={post} href={postHref(primaryTask, post, primaryRoute)} />
                    ) : (
                      <CompactCard post={post} href={postHref(primaryTask, post, primaryRoute)} index={index} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )
      })}
    </>
  )
}

export function EditableHomeCta() {
  return (
    <section className="pb-16 sm:pb-20">
      <div className={container}>
        <div className="overflow-hidden rounded-[2.4rem] border border-[var(--editable-border)] bg-[var(--slot4-dark-bg)] px-6 py-12 text-center text-[var(--slot4-dark-text)] shadow-[0_25px_80px_rgba(24,49,26,0.2)] sm:px-10 sm:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[var(--slot4-accent-soft)]">Stay in the loop</p>
          <h2 className="editable-display mx-auto mt-4 max-w-3xl text-4xl font-semibold leading-[0.95] tracking-[-0.05em] sm:text-5xl">
            Browse visual stories, profile pages, and curated references with a cleaner point of view.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/72">
            Search across the site, open detail pages, and keep moving through connected content without losing the gallery feel.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/search" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--slot4-page-text)] transition hover:-translate-y-0.5">
              Explore now
            </Link>
            <Link href="/contact" className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              Contact
            </Link>
          </div>
          <div className="mt-8 flex items-center justify-center gap-5 text-sm text-white/62">
            <span className="inline-flex items-center gap-2"><Star className="h-4 w-4 text-[var(--slot4-accent-soft)]" /> Editorial surfaces</span>
            <span className="inline-flex items-center gap-2"><MessageSquare className="h-4 w-4 text-[var(--slot4-accent-soft)]" /> Thoughtful detail pages</span>
          </div>
        </div>
      </div>
    </section>
  )
}
