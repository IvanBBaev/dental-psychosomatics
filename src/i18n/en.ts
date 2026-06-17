import type { Strings } from '../data/types'

const WISDOM =
  'Conduct of life and wisdom; an inclination toward mysticism; level of development; connection to the collective unconscious. Linked to the heart.'

export const en: Strings = {
  ui: {
    title: 'Psychosomatics of Teeth',
    subtitle: 'Which aspect of life, thoughts and feelings each tooth corresponds to',
    languageLabel: 'Language',
    introTitle: 'Psychosomatics of teeth',
    introLead:
      'Each tooth corresponds to an aspect of our life, thoughts and feelings. Click a tooth on the chart to see its meaning.',
    howToReadHeading: 'How to read the chart',
    perspective: "Shown from your own perspective: the left side of the chart is your left side.",
    leftLegend: 'Left — Yin ☾: feminine, feelings, the past (right brain hemisphere).',
    rightLegend: 'Right — Yang ☉: masculine, logic, the future (left brain hemisphere).',
    jawLegend:
      'Upper jaw — the spirit and higher desires. Lower jaw — the body and our link to the world.',
    quadrantsHeading: 'Quadrants',
    meaningHeading: 'Meaning',
    themeHeading: 'Theme of the tooth',
    quadrantHeading: 'Quadrant',
    medHeading: 'Medical correlation',
    notesHeading: 'Notes for the tooth group',
    conditionsHeading: 'Conditions of teeth and gums',
    biteHeading: 'Jaw, mouth and bite',
    personalHeading: 'From personal experience',
  },
  chart: {
    aria: 'Dental chart — click a tooth for its meaning',
    yourLeft: '☾ YOUR LEFT · Yin',
    yourRight: 'Yang · YOUR RIGHT ☉',
    upperJaw: 'UPPER JAW · spirit',
    lowerJaw: 'LOWER JAW · body',
    toothWord: 'Tooth',
  },
  jawContext: {
    upper: 'Upper jaw — the spirit; our inner and higher desires.',
    lower: 'Lower jaw — the body; our link to the surrounding world.',
  },
  sideContext: {
    left:
      'Left side — Yin ☾, archetypally feminine; right brain hemisphere; musical and analogical perception; longings and feelings; the past.',
    right:
      'Right side — Yang ☉, archetypally masculine; left brain hemisphere; the analytical, logical mind; the material and concrete; the future.',
  },
  quadrantContext: {
    'upper-right': 'Upper right — difficulties with our dreams and desires.',
    'lower-right': 'Lower right — realizing those dreams in reality.',
    'upper-left': 'Upper left — desires connected to our existence.',
    'lower-left': 'Lower left — lack of recognition within the family.',
  },
  jawLabel: { upper: 'Upper · spirit', lower: 'Lower · body' },
  sideLabel: { left: 'Left · Yin ☾', right: 'Right · Yang ☉' },
  pos: {
    1: {
      name: 'Central incisor (1st tooth)',
      short: 'Central incisor',
      theme: 'The basic archetypes of the parents and of gender.',
      note:
        'A gap between the central incisors → disharmony between the masculine and feminine sides and conflict in the partnership. Overlapping → dominance of one archetype.',
      m: {
        'upper-left': 'The mother and the woman — the Goddess.',
        'upper-right': 'The father and the man — God.',
        'lower-left': 'The Animus — the masculine part of our soul.',
        'lower-right': 'How we perceive our femininity (the Anima) and how we realize it.',
      },
    },
    2: {
      name: 'Lateral incisor (2nd tooth)',
      short: 'Lateral incisor',
      theme: 'Separation from the parents and self-reliance.',
      note:
        'Front incisors overlapping → children dominating the parents. Set back → submission to adults. Small incisors → suppressed aggression, peaceableness and goodwill.',
      m: {
        'upper-left':
          'Coming to terms with the feminine archetype — the mother and the maternal. Protruding → we separated from the mother early and "swim" on our own.',
        'upper-right':
          'Self-reliance and conduct in life. Protruding → free self-expression and independence from the father figure, seeking conflict with the father.',
        'lower-left':
          'The source describes only the upper lateral incisors; the lower-left follows the side symbolism (Yin ☾) and the general notes for the group.',
        'lower-right':
          'The source describes only the upper lateral incisors; the lower-right follows the side symbolism (Yang ☉) and the general notes for the group.',
      },
    },
    3: {
      name: 'Canine (3rd tooth)',
      short: 'Canine',
      theme: 'Fundamental changes and transitions in life.',
      med:
        'Meridian of the liver and gallbladder; ovaries and sexual desire. Upper → respiratory tract; lower → kidneys and bladder. Lower overlapping the upper → forcing our way through by improper means.',
      m: {
        'upper-left': 'Our inner attitude toward fundamental changes in life.',
        'upper-right': 'Our attitude toward the world in times of transition.',
        'lower-left':
          'How we express inner changes concretely. A crooked tooth → a tendency to flee.',
        'lower-right':
          'What we want to accomplish outwardly in life; our physical development and vitality.',
      },
    },
    4: {
      name: 'First premolar (4th tooth)',
      short: 'First premolar',
      theme:
        'Premolars and molars relate to marriage and partnership — whether we can "grind" together with another. The fourth teeth → the ego and the Self.',
      m: {
        'upper-left': 'Expressing our feelings and longings.',
        'lower-left': 'How far we can show those feelings and longings to our surroundings.',
        'upper-right': 'How we want to present ourselves outwardly.',
        'lower-right': 'How we realize our plans in the real world.',
      },
    },
    5: {
      name: 'Second premolar (5th tooth)',
      short: 'Second premolar',
      theme: 'Creativity, talents, having children and relationships.',
      m: {
        'upper-left':
          'The karma and tasks of this life; our gifts, talents and the meaning of our life.',
        'upper-right':
          'Desires for development in the world, our plans, the wish for children. Dead (devitalized) or crowned → abortions.',
        'lower-left':
          'How we integrate our mother’s energy. Bent inward → a suppressive mother. Governs the shoulders and their problems.',
        'lower-right': 'Realizing our plans and our professional ambitions.',
      },
    },
    6: {
      name: 'First molar (6th tooth)',
      short: 'First molar',
      theme: 'The position we hold in life.',
      med:
        'The lower molars are linked to the organs of the lower abdomen (genitals and hip joints).',
      m: {
        'upper-left': 'Our role in expressing our feelings and sensations.',
        'upper-right': 'Our social standing in the world.',
        'lower-left': 'How loved we feel.',
        'lower-right': 'Work and its problems; the theme of death.',
      },
    },
    7: {
      name: 'Second molar (7th tooth)',
      short: 'Second molar',
      theme:
        'Our relationship to our surroundings — what we project onto them and their response to it.',
      m: {
        'upper-left': 'How we harmonize with those close to us; our emotional disappointments.',
        'upper-right': 'Problems at work and in daily life.',
        'lower-left': 'Disappointments over promises or material losses.',
        'lower-right': 'How we react to conflict and, in general, what our relationships are like.',
      },
    },
    8: {
      name: 'Wisdom tooth (8th tooth)',
      short: 'Wisdom tooth',
      theme:
        'Our conduct of life and wisdom, an inclination toward mysticism, level of development, connection to the collective unconscious; linked to the heart.',
      m: {
        'upper-left': WISDOM,
        'upper-right': WISDOM,
        'lower-left': WISDOM,
        'lower-right': WISDOM,
      },
    },
  },
  conditions: [
    ['Caries', '"Rotting" — a lack of vital force.'],
    ['Tartar (calculus)', 'A feeling of loneliness and a barricade toward someone or something.'],
    ['Night grinding (bruxism)', 'Bitterness, refusal to accept defeat, disagreement.'],
    ['Bleeding gums', 'Vulnerability of trust; loss of faith in oneself.'],
    ['Gingivitis (inflammation)', 'Conflict over the corresponding theme.'],
    ['Periodontosis (receding gums)', 'Resignation, retreat.'],
    ['Loosening and loss', 'Loss of vital force; impotence along the corresponding line.'],
    ['Granuloma', 'Accumulated aggression at the spot — a "powder keg".'],
  ],
  biteData: [
    ['Chin', 'Will, instinctual forces.'],
    ['Upper jaw', 'The spirit; inner and higher desires. Protruding → dominance of spirit over body.'],
    ['Lower jaw', 'The body; the link to the world. Protruding → our behavior in conflict situations.'],
    ['Left half', 'Yin ☾ — feminine, right hemisphere, feelings and longings, the past.'],
    ['Right half', 'Yang ☉ — masculine, left hemisphere, logic and matter, the future.'],
    ['Large oral cavity', 'Shyness.'],
    ['Narrow oral cavity', 'Anxiety; the world seen as something limiting and obstructing.'],
    ['Open bite / mouth', 'A longing for symbiotic bonds; difficulty with independence.'],
    ['Deep bite', 'Introverted people.'],
    ['Cross bite', 'A problem between the right and left halves of the brain.'],
  ],
  personalNote:
    'Teeth are directly related to how we cope with the problems of our life. Those who can "crack the tough nut" — handle their trials — have healthy teeth; those who give way and wait for someone else to solve their problems have trouble with their teeth. It is no coincidence that babies and the very old — helpless and dependent — have no teeth.',
  disclaimer:
    'This is an esoteric/psychosomatic interpretation of a provided text, not a medical diagnosis or advice. If you have complaints, consult a dentist.',
}
