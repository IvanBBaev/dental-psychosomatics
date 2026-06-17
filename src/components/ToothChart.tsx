import { type KeyboardEvent } from 'react'
import {
  type Tooth,
  toothPath,
  toothDetail,
  labelPos,
  gumPalatePath,
  palateRugae,
} from '../lib/geometry'
import { useI18n } from '../i18n'

interface Props {
  teeth: Tooth[]
  selected: number | null
  onSelect: (t: Tooth) => void
}

export default function ToothChart({ teeth, selected, onSelect }: Props) {
  const { t } = useI18n()

  const handleKey = (e: KeyboardEvent<SVGGElement>, tooth: Tooth) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSelect(tooth)
    }
  }

  return (
    <svg className="chart" viewBox="0 0 680 780" role="group" aria-label={t.chart.aria}>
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
        <rect className="tint-left" x="0" y="0" width="340" height="780" />
        <rect className="tint-right" x="340" y="0" width="340" height="780" />
        <line className="axis" x1="340" y1="60" x2="340" y2="720" />

        <path className="gum" d={gumPalatePath('upper')} />
        <path className="gum" d={gumPalatePath('lower')} />
        {palateRugae().map((d, i) => (
          <path className="rugae" d={d} key={i} />
        ))}

        <text className="ax-label rose" x="20" y="28">
          {t.chart.yourLeft}
        </text>
        <text className="ax-label blue" x="660" y="28" textAnchor="end">
          {t.chart.yourRight}
        </text>
        <text className="jaw-label" x="340" y="26" textAnchor="middle">
          {t.chart.upperJaw}
        </text>
        <text className="jaw-label" x="340" y="762" textAnchor="middle">
          {t.chart.lowerJaw}
        </text>
      </g>

      {/* Teeth */}
      {teeth.map((tooth) => {
        const isSel = selected === tooth.fdi
        const ps = t.pos[tooth.pos]
        return (
          <g
            key={tooth.fdi}
            className={`tooth-g${isSel ? ' sel' : ''}`}
            transform={`translate(${tooth.x.toFixed(2)} ${tooth.y.toFixed(2)}) rotate(${tooth.rot.toFixed(2)}) scale(${tooth.scale.toFixed(3)})`}
            role="button"
            tabIndex={0}
            aria-pressed={isSel}
            aria-label={`${t.chart.toothWord} ${tooth.fdi} — ${ps.short}`}
            onClick={() => onSelect(tooth)}
            onKeyDown={(e) => handleKey(e, tooth)}
          >
            <title>{`${t.chart.toothWord} ${tooth.fdi} · ${ps.short}`}</title>
            <circle className="hit" cx={0} cy={0} r={15} />
            <path className="tooth" d={toothPath(tooth.type)} />
            <path className="anat" d={toothDetail(tooth.type)} aria-hidden="true" />
          </g>
        )
      })}

      {/* FDI number labels (upright) */}
      {teeth.map((tooth) => {
        const lp = labelPos(tooth)
        return (
          <text
            key={`l-${tooth.fdi}`}
            className={`fdi-label${selected === tooth.fdi ? ' sel' : ''}`}
            x={lp.x.toFixed(1)}
            y={lp.y.toFixed(1)}
            textAnchor="middle"
            dominantBaseline="middle"
            aria-hidden="true"
          >
            {tooth.fdi}
          </text>
        )
      })}
    </svg>
  )
}
