/** Tweak these — everything personal lives here. */
export const togetherSince = '2024-06-15' // YYYY-MM-DD — your first real talk / together day
export const songTitle = 'Zvikomborero'
export const dedicationDate = 'For forever'

export function daysTogether(since = togetherSince, now = new Date()): number {
  const start = new Date(`${since}T12:00:00`)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const origin = new Date(start.getFullYear(), start.getMonth(), start.getDate())
  return Math.max(1, Math.floor((today.getTime() - origin.getTime()) / 86_400_000) + 1)
}

export const reasons = [
  'How you look at me like I am enough.',
  'Your calm when my world feels loud.',
  'The way your name softens my hardest days.',
  'Your laugh — my favorite sound.',
  'How you stay. Softly. Fully. Always.',
]

export const insideJokes = [
  { stamp: 'ufunge', line: 'Nights I lie awake thinking about you… a lot.' },
  { stamp: 'home', line: 'You walked into my soul and made a home there.' },
  { stamp: 'enough', line: 'You looked at me like I was already whole.' },
]

export const secretMessage =
  'If you ever doubt it — even for a second — I choose you. Quiet days. Loud days. Every day.'

export const vow =
  'I choose you on the soft mornings and the heavy nights. Keep writing this with me?'

export const whisper =
  'Hey love… if you are reading this, know I meant every word. You are my favorite forever.'

export const timeline = [
  { when: 'First talk', note: 'Everything shifted.' },
  { when: 'Laughter', note: 'We found our rhythm.' },
  { when: 'Hard days', note: 'We stayed soft.' },
  { when: 'Today', note: 'Still choosing you.' },
]
