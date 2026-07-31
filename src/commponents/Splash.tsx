import { useEffect, useState } from 'react'
import { Heart } from '@phosphor-icons/react'
import dancel from '../assets/dancel.jpeg'

type Props = {
  onFinish: () => void
  duration?: number
}

export default function Splash({ onFinish, duration = 3500 }: Props) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const enter = requestAnimationFrame(() => setVisible(true))
    const t = setTimeout(onFinish, duration)
    return () => {
      cancelAnimationFrame(enter)
      clearTimeout(t)
    }
  }, [onFinish, duration])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-aura-bg">
      {/* Aura framing rails */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-[8%] w-px bg-aura-border hidden sm:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-[8%] w-px bg-aura-border hidden sm:block"
      />

      <div
        className={`relative z-10 w-full max-w-xl px-6 text-center transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <p className="mb-8 text-[11px] font-medium uppercase tracking-[0.15em] text-aura-secondary">
          A letter for you
        </p>

        {/* Double-bezel photo frame with corner anchors */}
        <div className="mx-auto w-fit rounded-[12px] border border-aura-border bg-aura-subtle p-1.5">
          <div className="relative overflow-hidden rounded-[8px] bg-aura-deep">
            <img
              src={dancel}
              alt=""
              className="h-44 w-44 object-cover sm:h-52 sm:w-52"
            />
            {/* Corner anchors */}
            <span className="absolute left-1.5 top-1.5 h-1.5 w-1.5 bg-white/80" />
            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 bg-white/80" />
            <span className="absolute bottom-1.5 left-1.5 h-1.5 w-1.5 bg-white/80" />
            <span className="absolute bottom-1.5 right-1.5 h-1.5 w-1.5 bg-white/80" />
          </div>
        </div>

        <h1 className="mt-10 text-[clamp(2rem,6vw,3.75rem)] font-medium leading-none tracking-[-0.02em] text-aura-text">
          Will you be my valentine
        </h1>

        <p className="mt-4 flex items-center justify-center gap-2 text-sm text-aura-secondary">
          <Heart weight="fill" className="size-3.5 text-aura-ink" />
          Yours Suspect
        </p>

        <p className="mx-auto mt-6 max-w-sm text-sm leading-relaxed text-aura-secondary">
          Take a breath. Click anywhere to unlock the letter, then read at your own pace.
        </p>

        {/* Progress hairline */}
        <div className="mx-auto mt-12 h-px w-32 overflow-hidden bg-aura-border">
          <div
            className="h-full origin-left bg-aura-ink"
            style={{
              animation: `splash-progress ${duration}ms linear forwards`,
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes splash-progress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
    </div>
  )
}
