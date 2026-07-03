import { useMemo, useState } from 'react'
import { buildTeeth, type Tooth } from './lib/geometry'
import { useI18n, LOCALES } from './i18n'
import ToothChart from './components/ToothChart'
import DetailPanel from './components/DetailPanel'
import InfoSections from './components/InfoSections'

export default function App() {
  const teeth = useMemo(() => buildTeeth(), [])
  const [selected, setSelected] = useState<Tooth | null>(null)
  const { t, locale, setLocale } = useI18n()

  return (
    <div className="app">
      <header className="app-header">
        <div
          className="lang-switch"
          role="group"
          aria-label={t.ui.languageLabel}
        >
          {LOCALES.map((l) => (
            <button
              key={l.code}
              type="button"
              className={`lang-btn${locale === l.code ? ' active' : ''}`}
              aria-pressed={locale === l.code}
              title={l.name}
              onClick={() => setLocale(l.code)}
            >
              {l.label}
            </button>
          ))}
        </div>
        <h1>{t.ui.title}</h1>
        <p className="subtitle">{t.ui.subtitle}</p>
      </header>

      <main className="layout">
        <div className="chart-wrap">
          <ToothChart
            teeth={teeth}
            selected={selected?.fdi ?? null}
            onSelect={(tooth) => setSelected((cur) => (cur?.fdi === tooth.fdi ? null : tooth))}
          />
        </div>
        <DetailPanel tooth={selected} />
      </main>

      <InfoSections />

      <footer className="app-footer">
        <a
          className="support-link"
          href="https://ko-fi.com/ivanbbaev"
          target="_blank"
          rel="noopener noreferrer"
        >
          ☕ Support
        </a>
      </footer>
    </div>
  )
}
