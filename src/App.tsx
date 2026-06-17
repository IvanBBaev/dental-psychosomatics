import { useMemo, useState } from 'react'
import { buildTeeth, type Tooth } from './lib/geometry'
import ToothChart from './components/ToothChart'
import DetailPanel from './components/DetailPanel'
import InfoSections from './components/InfoSections'

export default function App() {
  const teeth = useMemo(() => buildTeeth(), [])
  const [selected, setSelected] = useState<Tooth | null>(null)

  return (
    <div className="app">
      <header className="app-header">
        <h1>Зъбен картон</h1>
        <p className="subtitle">Психосоматика на зъбите — на кой аспект от живота ни отговаря всеки зъб</p>
      </header>

      <main className="layout">
        <div className="chart-wrap">
          <ToothChart
            teeth={teeth}
            selected={selected?.fdi ?? null}
            onSelect={(t) => setSelected((cur) => (cur?.fdi === t.fdi ? null : t))}
          />
        </div>
        <DetailPanel tooth={selected} />
      </main>

      <InfoSections />
    </div>
  )
}
