import { type Tooth } from '../lib/geometry'
import {
  posData,
  jawContext,
  sideContext,
  quadrantContext,
  jawLabel,
  sideLabel,
} from '../data/teeth'

interface Props {
  tooth: Tooth | null
}

function Intro() {
  return (
    <div className="panel-intro">
      <h2>Зъбен картон · психосоматика</h2>
      <p>
        Всеки зъб отговаря на аспект от живота, мислите и чувствата ни. Кликни върху зъб от
        схемата, за да видиш неговото значение.
      </p>
      <div className="key">
        <h3>Как се чете схемата</h3>
        <ul>
          <li>
            <b>Изглед от ваша гледна точка:</b> лявата страна на схемата е <i>вашата</i> лява
            страна.
          </li>
          <li>
            <span className="dot rose" /> <b>Ляво — Ин ☾</b>: женско, чувства, миналото (дясна
            мозъчна хемисфера).
          </li>
          <li>
            <span className="dot blue" /> <b>Дясно — Ян ☉</b>: мъжко, логика, бъдещето (лява
            мозъчна хемисфера).
          </li>
          <li>
            <b>Горна челюст</b> — духът и висшите желания. <b>Долна челюст</b> — тялото и
            връзката със света.
          </li>
        </ul>
        <h3>Квадранти</h3>
        <ul className="quad">
          <li>{quadrantContext['upper-right']}</li>
          <li>{quadrantContext['upper-left']}</li>
          <li>{quadrantContext['lower-right']}</li>
          <li>{quadrantContext['lower-left']}</li>
        </ul>
      </div>
    </div>
  )
}

function Detail({ tooth }: { tooth: Tooth }) {
  const p = posData[tooth.pos]
  const qkey = `${tooth.jaw}-${tooth.side}` as const
  const meaning = p.m[qkey]

  return (
    <>
      <div className="panel-head">
        <span className="fdi-badge">{tooth.fdi}</span>
        <h2>{p.name}</h2>
      </div>

      <div className="badges">
        <span className={`badge ${tooth.side}`}>{sideLabel[tooth.side]}</span>
        <span className="badge jaw">{jawLabel[tooth.jaw]}</span>
      </div>

      <section className="block highlight">
        <h3>Значение</h3>
        <p>{meaning}</p>
      </section>

      <section className="block">
        <h3>Тема на зъба</h3>
        <p>{p.theme}</p>
      </section>

      <section className="block">
        <h3>Квадрант</h3>
        <p>{quadrantContext[qkey]}</p>
        <p className="muted">{jawContext[tooth.jaw]}</p>
        <p className="muted">{sideContext[tooth.side]}</p>
      </section>

      {p.med && (
        <section className="block med">
          <h3>Медицинска връзка</h3>
          <p>{p.med}</p>
        </section>
      )}

      {p.note && (
        <section className="block note">
          <h3>Бележки за зъбната група</h3>
          <p>{p.note}</p>
        </section>
      )}
    </>
  )
}

export default function DetailPanel({ tooth }: Props) {
  // The aria-live region is always present in the DOM so that the first
  // selection (intro -> detail) is announced by screen readers.
  return (
    <aside className="panel" aria-live="polite" aria-atomic="true">
      {tooth ? <Detail tooth={tooth} /> : <Intro />}
    </aside>
  )
}
