import { type KeyboardEvent } from 'react'
import {
  type Tooth,
  toothPath,
  toothDetail,
  labelPos,
  gumPalatePath,
  palateRugae,
} from '../lib/geometry'
import { posData } from '../data/teeth'

interface Props {
  teeth: Tooth[]
  selected: number | null
  onSelect: (t: Tooth) => void
}

export default function ToothChart({ teeth, selected, onSelect }: Props) {
  const handleKey = (e: KeyboardEvent<SVGGElement>, t: Tooth) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSelect(t)
    }
  }

  return (
    <svg
      className="chart"
      viewBox="0 0 680 780"
      role="group"
      aria-label="Зъбна схема — кликни върху зъб за значението му"
    >
      <defs>
        <radialGradient id="gumGrad" cx="50%" cy="42%" r="70%">
          <stop offset="0%" stopColor="#e7a6b1" />
          <stop offset="70%" stopColor="#d98c9b" />
          <stop offset="100%" stopColor="#c2697b" />
        </radialGradient>
        <linearGradient id="toothFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#ece1cb" />
        </linearGradient>
        <linearGradient id="toothSel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dcf4ed" />
          <stop offset="100%" stopColor="#8fd2c1" />
        </linearGradient>
      </defs>

      {/* Decorative layers — hidden from assistive tech, drawn under the teeth */}
      <g aria-hidden="true">
        {/* Yin / Yang background tint */}
        <rect className="tint-left" x="0" y="0" width="340" height="780" />
        <rect className="tint-right" x="340" y="0" width="340" height="780" />
        <line className="axis" x1="340" y1="60" x2="340" y2="720" />

        {/* Gum / palate beds */}
        <path className="gum" d={gumPalatePath('upper')} />
        <path className="gum" d={gumPalatePath('lower')} />
        {palateRugae().map((d, i) => (
          <path className="rugae" d={d} key={i} />
        ))}

        {/* Labels */}
        <text className="ax-label rose" x="20" y="28">
          ☾ ВАША ЛЯВА · Ин
        </text>
        <text className="ax-label blue" x="660" y="28" textAnchor="end">
          Ян · ВАША ДЯСНА ☉
        </text>
        <text className="jaw-label" x="340" y="26" textAnchor="middle">
          ГОРНА ЧЕЛЮСТ · дух
        </text>
        <text className="jaw-label" x="340" y="762" textAnchor="middle">
          ДОЛНА ЧЕЛЮСТ · тяло
        </text>
      </g>

      {/* Teeth */}
      {teeth.map((t) => {
        const isSel = selected === t.fdi
        const p = posData[t.pos]
        return (
          <g
            key={t.fdi}
            className={`tooth-g${isSel ? ' sel' : ''}`}
            transform={`translate(${t.x.toFixed(2)} ${t.y.toFixed(2)}) rotate(${t.rot.toFixed(2)}) scale(${t.scale.toFixed(3)})`}
            role="button"
            tabIndex={0}
            aria-pressed={isSel}
            aria-label={`Зъб ${t.fdi} — ${p.short}`}
            onClick={() => onSelect(t)}
            onKeyDown={(e) => handleKey(e, t)}
          >
            <title>{`Зъб ${t.fdi} · ${p.short}`}</title>
            <circle className="hit" cx={0} cy={0} r={15} />
            <path className="tooth" d={toothPath(t.type)} />
            <path className="anat" d={toothDetail(t.type)} aria-hidden="true" />
          </g>
        )
      })}

      {/* FDI number labels (upright) */}
      {teeth.map((t) => {
        const lp = labelPos(t)
        return (
          <text
            key={`l-${t.fdi}`}
            className={`fdi-label${selected === t.fdi ? ' sel' : ''}`}
            x={lp.x.toFixed(1)}
            y={lp.y.toFixed(1)}
            textAnchor="middle"
            dominantBaseline="middle"
            aria-hidden="true"
          >
            {t.fdi}
          </text>
        )
      })}
    </svg>
  )
}
