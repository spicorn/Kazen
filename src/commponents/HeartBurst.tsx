import { useEffect, useState } from 'react'
import { Heart } from '@phosphor-icons/react'

const pieces = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  angle: (i / 18) * 360,
  dist: 48 + (i % 4) * 22,
  size: 8 + (i % 3) * 3,
  delay: (i % 6) * 40,
}))

export default function HeartBurst({ play }: { play: boolean }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (!play) return
    setShow(true)
    const id = window.setTimeout(() => setShow(false), 1600)
    return () => window.clearTimeout(id)
  }, [play])

  if (!show) return null

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center">
      {pieces.map((p) => (
        <Heart
          key={p.id}
          weight="fill"
          className="burst-heart absolute text-aura-rose"
          style={{
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}ms`,
            ['--angle' as string]: `${p.angle}deg`,
            ['--dist' as string]: `${p.dist}px`,
          }}
        />
      ))}
    </div>
  )
}
