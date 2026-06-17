import { posData, type Jaw, type Side, type ToothType } from '../data/teeth'

export interface Tooth {
  fdi: number
  pos: number
  jaw: Jaw
  side: Side
  type: ToothType
  /** Center position on the SVG canvas. */
  x: number
  y: number
  /** Rotation in degrees so the occlusal surface faces the palate center. */
  rot: number
  scale: number
}

const DEG = Math.PI / 180

// Realistic occlusal layout (viewBox 0 0 680 780): two separate horseshoe jaws
// stacked vertically, each a filled gum/palate with anatomical chewing surfaces
// around the rim, crowns facing the palate center.
export const CX = 340
export const UPPER_CY = 230
export const LOWER_CY = 556
export const ARCH_RX = 212
export const ARCH_RY = 158

// Each jaw covers ~240° of its ellipse, leaving the throat open. Upper opens
// downward (incisors at top), lower opens upward (incisors at bottom).
const ARC: Record<Jaw, { cy: number; start: number; end: number }> = {
  upper: { cy: UPPER_CY, start: 150, end: 390 }, // through 270° (top)
  lower: { cy: LOWER_CY, start: 210, end: -30 }, //  through 90° (bottom)
}

interface Pt {
  x: number
  y: number
}

function ellipsePt(cy: number, aDeg: number, rx = ARCH_RX, ry = ARCH_RY): Pt {
  const a = aDeg * DEG
  return { x: CX + rx * Math.cos(a), y: cy + ry * Math.sin(a) }
}

/** Even (arc-length) distribution of `n` points along an elliptical arc. */
function archPositions(cy: number, startDeg: number, endDeg: number, n: number): Pt[] {
  const N = 720
  const pts: Pt[] = []
  for (let k = 0; k <= N; k++) {
    pts.push(ellipsePt(cy, startDeg + ((endDeg - startDeg) * k) / N))
  }
  const cum: number[] = [0]
  for (let k = 1; k <= N; k++) {
    cum.push(cum[k - 1] + Math.hypot(pts[k].x - pts[k - 1].x, pts[k].y - pts[k - 1].y))
  }
  const total = cum[N]

  const res: Pt[] = []
  for (let i = 0; i < n; i++) {
    const target = (total * (i + 0.5)) / n
    let k = 1
    while (k < N && cum[k] < target) k++
    res.push(pts[k])
  }
  return res
}

// Occlusal (top-down) crown outlines — local coords, x = mesiodistal (along arch),
// +y = lingual/inward, -y = buccal/outward. Recognizable per type.
const PATHS: Record<ToothType, string> = {
  incisor: 'M -8 -3 Q 0 -5 8 -3 Q 9.5 0 8 3 Q 0 4.6 -8 3 Q -9.5 0 -8 -3 Z',
  canine: 'M 0 -8.5 Q 5.5 -6 6 -1 Q 6 5 0 7.5 Q -6 5 -6 -1 Q -5.5 -6 0 -8.5 Z',
  premolar: 'M -8 -6.5 Q 0 -8.5 8 -6.5 Q 10 0 8 6.5 Q 0 8.5 -8 6.5 Q -10 0 -8 -6.5 Z',
  molar:
    'M -8 -10 Q -4 -11 0 -10.5 Q 4 -11 8 -10 Q 11 -9 10.5 -5 Q 11 0 10.5 5 Q 11 9 8 10 Q 4 11 0 10.5 Q -4 11 -8 10 Q -11 9 -10.5 5 Q -11 0 -10.5 -5 Q -11 -9 -8 -10 Z',
}

// Occlusal surface detail (cusps / fissures / ridges).
const DETAILS: Record<ToothType, string> = {
  incisor: 'M -6 0 H 6',
  canine: 'M 0 -6 L 0 5',
  premolar: 'M -5 0 H 5',
  molar: 'M 0 -8 V 8 M -8 0 H 8',
}

export function toothPath(type: ToothType): string {
  return PATHS[type]
}
export function toothDetail(type: ToothType): string {
  return DETAILS[type]
}

/**
 * Build the full 32-tooth set in FDI notation.
 * Screen layout = patient's own perspective: viewer-left is the patient's LEFT.
 * Upper jaw left→right: 28..21 | 11..18 (incisors at top, molars at lower sides).
 * Lower jaw left→right: 38..31 | 41..48 (incisors at bottom, molars at upper sides).
 */
export function buildTeeth(): Tooth[] {
  const meta = (fdi: number, pos: number, jaw: Jaw, side: Side) => ({
    fdi,
    pos,
    jaw,
    side,
    type: posData[pos].type,
  })

  const upper = [
    ...Array.from({ length: 8 }, (_, i) => meta(28 - i, 8 - i, 'upper', 'left')),
    ...Array.from({ length: 8 }, (_, i) => meta(11 + i, 1 + i, 'upper', 'right')),
  ]
  const lower = [
    ...Array.from({ length: 8 }, (_, i) => meta(38 - i, 8 - i, 'lower', 'left')),
    ...Array.from({ length: 8 }, (_, i) => meta(41 + i, 1 + i, 'lower', 'right')),
  ]

  const place = (t: ReturnType<typeof meta>, p: Pt): Tooth => {
    const cy = ARC[t.jaw].cy
    // Crown (local +y) points toward the palate center.
    const dx = CX - p.x
    const dy = cy - p.y
    return {
      ...t,
      x: p.x,
      y: p.y,
      rot: (Math.atan2(-dx, dy) * 180) / Math.PI,
      scale: 1.45 + 0.05 * t.pos, // incisor ~1.5 → molar ~1.85
    }
  }

  const up = archPositions(ARC.upper.cy, ARC.upper.start, ARC.upper.end, 16)
  const lo = archPositions(ARC.lower.cy, ARC.lower.start, ARC.lower.end, 16)
  return [...upper.map((t, i) => place(t, up[i])), ...lower.map((t, i) => place(t, lo[i]))]
}

/** FDI number label position — pushed outward (buccal, away from the palate). */
export function labelPos(t: Tooth): { x: number; y: number } {
  const cy = ARC[t.jaw].cy
  const dx = t.x - CX
  const dy = t.y - cy
  const len = Math.hypot(dx, dy) || 1
  return { x: t.x + (dx / len) * 34, y: t.y + (dy / len) * 34 }
}

/**
 * Filled gum / palate horseshoe for a jaw (drawn under the teeth): an outer arc
 * around the teeth closed across the throat opening with a concave curve.
 */
export function gumPalatePath(jaw: Jaw): string {
  const { cy, start, end } = ARC[jaw]
  const PAD = 20
  const rx = ARCH_RX + PAD
  const ry = ARCH_RY + PAD
  const K = 56
  const pts: Pt[] = []
  for (let k = 0; k <= K; k++) {
    pts.push(ellipsePt(cy, start + ((end - start) * k) / K, rx, ry))
  }
  const cs = jaw === 'upper' ? 1 : -1
  const ctrl: Pt = { x: CX, y: cy + cs * 0.22 * ry }
  const arc = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
  // close from the last point back to the first through the throat control
  return `${arc.join(' ')} Q ${ctrl.x.toFixed(1)} ${ctrl.y.toFixed(1)} ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)} Z`
}

/** Decorative palate rugae (faint ridges) for the upper jaw. */
export function palateRugae(): string[] {
  const lines: string[] = []
  const cy = UPPER_CY
  for (let i = 0; i < 4; i++) {
    const y = cy - 40 + i * 22
    const w = 36 - i * 4
    lines.push(`M ${CX - w} ${y} Q ${CX} ${y + 7} ${CX + w} ${y}`)
  }
  return lines
}
