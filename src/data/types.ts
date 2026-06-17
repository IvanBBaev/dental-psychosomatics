// Language-independent structure of the dental chart.
// All translatable display text lives in the locale resources (src/i18n/*).

export type Jaw = 'upper' | 'lower'
export type Side = 'left' | 'right'
export type ToothType = 'incisor' | 'canine' | 'premolar' | 'molar'
export type QuadrantKey = `${Jaw}-${Side}`

/** Tooth type by FDI position (1 = central incisor … 8 = wisdom). */
export const typeByPos: Record<number, ToothType> = {
  1: 'incisor',
  2: 'incisor',
  3: 'canine',
  4: 'premolar',
  5: 'premolar',
  6: 'molar',
  7: 'molar',
  8: 'molar',
}

/** Translatable content for one tooth position. */
export interface PosStrings {
  name: string
  short: string
  theme: string
  note?: string
  med?: string
  m: Record<QuadrantKey, string>
}

/** A `[term, meaning]` pair (gum conditions, bite symbolism). */
export type Term = readonly [string, string]

/** The complete set of translatable strings for one language. */
export interface Strings {
  ui: {
    title: string
    subtitle: string
    languageLabel: string
    introTitle: string
    introLead: string
    howToReadHeading: string
    perspective: string
    leftLegend: string
    rightLegend: string
    jawLegend: string
    quadrantsHeading: string
    meaningHeading: string
    themeHeading: string
    quadrantHeading: string
    medHeading: string
    notesHeading: string
    conditionsHeading: string
    biteHeading: string
    personalHeading: string
  }
  chart: {
    aria: string
    yourLeft: string
    yourRight: string
    upperJaw: string
    lowerJaw: string
    toothWord: string
  }
  jawContext: Record<Jaw, string>
  sideContext: Record<Side, string>
  quadrantContext: Record<QuadrantKey, string>
  jawLabel: Record<Jaw, string>
  sideLabel: Record<Side, string>
  pos: Record<number, PosStrings>
  conditions: Term[]
  biteData: Term[]
  personalNote: string
  disclaimer: string
}
