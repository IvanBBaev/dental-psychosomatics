import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Strings } from '../data/types'
import { bg } from './bg'
import { en } from './en'
import { de } from './de'
import { fr } from './fr'
import { it } from './it'
import { es } from './es'

export type Locale = 'bg' | 'en' | 'de' | 'fr' | 'it' | 'es'

export const LOCALES: ReadonlyArray<{ code: Locale; label: string; name: string }> = [
  { code: 'bg', label: 'БГ', name: 'Български' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'de', label: 'DE', name: 'Deutsch' },
  { code: 'fr', label: 'FR', name: 'Français' },
  { code: 'it', label: 'IT', name: 'Italiano' },
  { code: 'es', label: 'ES', name: 'Español' },
]

const resources: Record<Locale, Strings> = { bg, en, de, fr, it, es }

const STORAGE_KEY = 'teeth.locale'

function isLocale(v: string | null): v is Locale {
  return !!v && LOCALES.some((l) => l.code === v)
}

function initialLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (isLocale(saved)) return saved
    if (typeof navigator !== 'undefined') {
      const pref = navigator.language.slice(0, 2).toLowerCase()
      if (isLocale(pref)) return pref
    }
  } catch {
    /* ignore */
  }
  return 'bg'
}

interface I18nValue {
  locale: Locale
  setLocale: (l: Locale) => void
  t: Strings
}

const I18nContext = createContext<I18nValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(initialLocale)

  useEffect(() => {
    document.documentElement.lang = locale
    try {
      localStorage.setItem(STORAGE_KEY, locale)
    } catch {
      /* ignore */
    }
  }, [locale])

  const value = useMemo<I18nValue>(() => ({ locale, setLocale, t: resources[locale] }), [locale])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within a LanguageProvider')
  return ctx
}
