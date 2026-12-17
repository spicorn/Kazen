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
  const committedRef = useRef(children)
  const renderKeyRef = useRef(renderKey)
  const timers = useRef<number[]>([])

  childrenRef.current = children
  renderKeyRef.current = renderKey

  // Keep a live snapshot while settled so interactions (reasons, etc.) stay fresh
  const isSettled = phase === 'idle' && pageKey === renderKey
  if (isSettled) {
    committedRef.current = children
  }

  useEffect(() => {
    // Only react to pageKey / direction / duration — not renderKey.
    // Including renderKey cleared the settle timer and left phase stuck on "enter".
    if (pageKey === renderKeyRef.current) return

    timers.current.forEach((id) => window.clearTimeout(id))
    timers.current = []

    setActiveDir(direction)
    setContent(committedRef.current)
    setPhase('exit')

    const exitTimer = window.setTimeout(() => {
      setContent(childrenRef.current)
      committedRef.current = childrenRef.current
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
  }, [pageKey, direction, durationMs])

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
        className="absolute inset-3 rounded-[20px] bg-[#e8dff4] sm:inset-5"
        style={{ boxShadow: 'inset 0 0 0 1px rgba(221, 208, 236, 0.8)' }}
      />
      <div className={`book-page relative h-full min-h-[100dvh] w-full ${animClass}`}>
        {isSettled ? children : content}
      </div>
    </div>
  )
}
