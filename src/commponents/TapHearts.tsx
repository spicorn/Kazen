import { useEffect, useRef, useState } from 'react'
import { Heart } from '@phosphor-icons/react'

type Burst = { id: number; x: number; y: number }

/** Listens on the parent; hearts never block clicks. */
export default function TapHearts() {
  const layerRef = useRef<HTMLDivElement>(null)
  const [bursts, setBursts] = useState<Burst[]>([])

  useEffect(() => {
    const layer = layerRef.current
    const parent = layer?.parentElement
    if (!parent) return

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('button, a, input, canvas, [data-no-tap-heart]')) return
      const rect = parent.getBoundingClientRect()
      const id = Date.now() + Math.random()
      setBursts((prev) => [
        ...prev,
        { id, x: e.clientX - rect.left, y: e.clientY - rect.top },
      ])
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id))
      }, 900)
    }

    parent.addEventListener('click', onClick)
    return () => parent.removeEventListener('click', onClick)
  }, [])

  return (
    <div
      ref={layerRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      {bursts.map((b) => (
        <Heart
          key={b.id}
          weight="fill"
          className="tap-heart absolute size-4 text-aura-rose"
          style={{ left: b.x, top: b.y }}
        />
      ))}
    </div>
  )
}
