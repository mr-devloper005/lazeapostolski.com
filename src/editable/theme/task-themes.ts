import type { CSSProperties } from 'react'
import type { TaskKey } from '@/lib/site-config'

export type TaskTheme = {
  kicker: string
  note: string
  dark: boolean
  fontDisplay: string
  fontBody: string
  bg: string
  surface: string
  raised: string
  text: string
  muted: string
  line: string
  accent: string
  accentSoft: string
  onAccent: string
  glow: string
  radius: string
}

const DISPLAY_FONT = "'Cormorant Garamond', Georgia, serif"
const BODY_FONT = "'Manrope', 'Inter', system-ui, sans-serif"

const base = {
  dark: false,
  fontDisplay: DISPLAY_FONT,
  fontBody: BODY_FONT,
  bg: '#fbf5dd',
  surface: '#fffdf6',
  raised: '#f3ecc8',
  text: '#18311a',
  muted: '#5d7359',
  line: 'rgba(24,49,26,0.12)',
  accent: '#0d530e',
  accentSoft: '#e7e1b1',
  onAccent: '#fbf5dd',
  glow: 'rgba(48,109,41,0.16)',
  radius: '1.8rem',
} satisfies Omit<TaskTheme, 'kicker' | 'note'>

export const taskThemes: Record<TaskKey, TaskTheme> = {
  article: { ...base, kicker: 'Journal', note: 'Longer reads presented with a gallery-led editorial rhythm.' },
  listing: { ...base, kicker: 'Directory', note: 'A polished browse of businesses, services, and useful local finds.' },
  classified: { ...base, kicker: 'Marketplace', note: 'Listings and offers with clearer detail blocks and quick actions.' },
  image: { ...base, kicker: 'Gallery', note: 'Image-first browsing with a richer, more collected visual mood.' },
  sbm: { ...base, kicker: 'Saved', note: 'Curated links and resources presented like collectible references.' },
  pdf: { ...base, kicker: 'Library', note: 'Documents arranged as premium references with calm reading surfaces.' },
  profile: { ...base, kicker: 'Profiles', note: 'People and portfolio entries framed like a discovery directory.' },
}

export function getTaskTheme(task: TaskKey): TaskTheme {
  return taskThemes[task] || taskThemes.article
}

export function taskThemeStyle(task: TaskKey): CSSProperties {
  const t = getTaskTheme(task)
  return {
    '--tk-bg': t.bg,
    '--tk-surface': t.surface,
    '--tk-raised': t.raised,
    '--tk-text': t.text,
    '--tk-muted': t.muted,
    '--tk-line': t.line,
    '--tk-accent': t.accent,
    '--tk-accent-soft': t.accentSoft,
    '--tk-on-accent': t.onAccent,
    '--tk-glow': t.glow,
    '--tk-radius': t.radius,
    '--slot4-accent': t.accent,
    '--slot4-accent-fill': t.accent,
    '--editable-font-display': t.fontDisplay,
    '--editable-font-body': t.fontBody,
    fontFamily: t.fontBody,
  } as CSSProperties
}
