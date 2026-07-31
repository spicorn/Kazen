import { Heart } from '@phosphor-icons/react'

const hearts = [
  { left: '8%', delay: '0s', size: 10, dur: '11s', drift: 18 },
  { left: '22%', delay: '1.6s', size: 8, dur: '13s', drift: -12 },
  { left: '41%', delay: '0.8s', size: 12, dur: '10s', drift: 10 },
  { left: '58%', delay: '2.4s', size: 9, dur: '14s', drift: -16 },
  { left: '74%', delay: '1.1s', size: 11, dur: '12s', drift: 14 },
  { left: '88%', delay: '3s', size: 8, dur: '15s', drift: -8 },
]

export default function AmbientHearts() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((h, i) => (
        <Heart
          key={i}
          weight="fill"
          className="ambient-heart absolute text-aura-rose/35"
          style={{
            left: h.left,
            bottom: '-8%',
            width: h.size,
            height: h.size,
            animationDelay: h.delay,
            animationDuration: h.dur,
            ['--drift' as string]: `${h.drift}px`,
          }}
        />
      ))}
    </div>
  )
}
