import { type Tooth } from '../lib/geometry'
import { useI18n } from '../i18n'
import type { Strings } from '../data/types'

interface Props {
  tooth: Tooth | null
}

function Intro({ t }: { t: Strings }) {
  return (
    <div className="panel-intro">
      <h2>{t.ui.introTitle}</h2>
      <p>{t.ui.introLead}</p>
      <div className="key">
        <h3>{t.ui.howToReadHeading}</h3>
        <ul>
          <li>{t.ui.perspective}</li>
          <li>
            <span className="dot rose" /> {t.ui.leftLegend}
          </li>
          <li>
            <span className="dot blue" /> {t.ui.rightLegend}
          </li>
          <li>{t.ui.jawLegend}</li>
        </ul>
        <h3>{t.ui.quadrantsHeading}</h3>
        <ul className="quad">
          <li>{t.quadrantContext['upper-right']}</li>
          <li>{t.quadrantContext['upper-left']}</li>
          <li>{t.quadrantContext['lower-right']}</li>
          <li>{t.quadrantContext['lower-left']}</li>
        </ul>
      </div>
    </div>
  )
}

function Detail({ t, tooth }: { t: Strings; tooth: Tooth }) {
  const ps = t.pos[tooth.pos]
  const qkey = `${tooth.jaw}-${tooth.side}` as const

  return (
    <>
      <div className="panel-head">
        <span className="fdi-badge">{tooth.fdi}</span>
        <h2>{ps.name}</h2>
      </div>

      <div className="badges">
        <span className={`badge ${tooth.side}`}>{t.sideLabel[tooth.side]}</span>
        <span className="badge jaw">{t.jawLabel[tooth.jaw]}</span>
      </div>

      <section className="block highlight">
        <h3>{t.ui.meaningHeading}</h3>
        <p>{ps.m[qkey]}</p>
      </section>

      <section className="block">
        <h3>{t.ui.themeHeading}</h3>
        <p>{ps.theme}</p>
      </section>

      <section className="block">
        <h3>{t.ui.quadrantHeading}</h3>
        <p>{t.quadrantContext[qkey]}</p>
        <p className="muted">{t.jawContext[tooth.jaw]}</p>
        <p className="muted">{t.sideContext[tooth.side]}</p>
      </section>

      {ps.med && (
        <section className="block med">
          <h3>{t.ui.medHeading}</h3>
          <p>{ps.med}</p>
        </section>
      )}

      {ps.note && (
        <section className="block note">
          <h3>{t.ui.notesHeading}</h3>
          <p>{ps.note}</p>
        </section>
      )}
    </>
  )
}

export default function DetailPanel({ tooth }: Props) {
  const { t } = useI18n()
  // The aria-live region is always present so the first selection is announced.
  return (
    <aside className="panel" aria-live="polite" aria-atomic="true">
      {tooth ? <Detail t={t} tooth={tooth} /> : <Intro t={t} />}
    </aside>
  )
}
