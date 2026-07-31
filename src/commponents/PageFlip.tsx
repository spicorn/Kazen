import { useEffect, useRef, useState, type ReactNode } from 'react'

type Direction = 'forward' | 'back'

type Props = {
  pageKey: string | number
  direction?: Direction
  children: ReactNode
  className?: string
  durationMs?: number
}

export default function PageFlip({
  pageKey,
  direction = 'forward',
  children,
  className = '',
  durationMs = 850,
}: Props) {
  const [renderKey, setRenderKey] = useState(pageKey)
  const [content, setContent] = useState(children)
  const [phase, setPhase] = useState<'idle' | 'exit' | 'enter'>('idle')
  const [activeDir, setActiveDir] = useState<Direction>(direction)
  const childrenRef = useRef(children)
  const timers = useRef<number[]>([])

  childrenRef.current = children

  useEffect(() => {
    if (pageKey === renderKey) {
      setContent(childrenRef.current)
      return
    }

    timers.current.forEach((id) => window.clearTimeout(id))
    timers.current = []

    setActiveDir(direction)
    setPhase('exit')

    const exitTimer = window.setTimeout(() => {
      setContent(childrenRef.current)
      setRenderKey(pageKey)
      setPhase('enter')
    }, durationMs * 0.55)

    const settleTimer = window.setTimeout(() => {
      setPhase('idle')
    }, durationMs)

    timers.current = [exitTimer, settleTimer]

    return () => {
      timers.current.forEach((id) => window.clearTimeout(id))
    }
  }, [pageKey, direction, durationMs, renderKey])

  const animClass =
    phase === 'exit'
      ? activeDir === 'forward'
        ? 'is-flip-forward'
        : 'is-flip-back'
      : phase === 'enter'
        ? activeDir === 'forward'
          ? 'is-enter-forward'
          : 'is-enter-back'
        : ''

  return (
    <div className={`book-stage relative h-full min-h-[100dvh] w-full ${className}`}>
      <div
        aria-hidden
        className="absolute inset-3 rounded-[20px] bg-[#efe4dc] sm:inset-5"
        style={{ boxShadow: 'inset 0 0 0 1px rgba(232, 216, 208, 0.8)' }}
      />
      <div className={`book-page relative h-full min-h-[100dvh] w-full ${animClass}`}>
        {content}
      </div>
    </div>
  )
}
