import { useEffect, useState } from 'react'
import { Heart, BookOpen } from '@phosphor-icons/react'
import dancel from '../assets/dancel.jpeg'
import pic5 from '../assets/pic5.jpeg'
import AmbientHearts from './AmbientHearts'
import { dedicationDate, daysTogether } from '../loveData'

type Props = {
  onOpen: () => void
}

export default function Welcome({ onOpen }: Props) {
  const [visible, setVisible] = useState(false)
  const days = daysTogether()

  useEffect(() => {
    const id = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <div className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden px-4 py-10 sm:px-6">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-aura-blush/50 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-aura-subtle blur-3xl"
      />
      <AmbientHearts />

      <div
        className={`relative z-10 w-full max-w-md transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] sm:max-w-lg ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <div
          className="relative overflow-hidden rounded-[22px] border border-aura-border bg-gradient-to-br from-[#fff9f6] via-[#fbf3ef] to-[#f3e4dc]"
          style={{
            boxShadow:
              '0 30px 60px rgba(74, 44, 53, 0.14), 0 8px 20px rgba(74, 44, 53, 0.08), inset 0 1px 0 rgba(255,255,255,0.7)',
          }}
        >
          <div
            aria-hidden
            className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-[#4a2c35] via-[#6b3f4c] to-transparent opacity-90 sm:w-4"
          />
          <div
            aria-hidden
            className="absolute inset-y-4 left-[10px] w-px bg-white/20 sm:left-[14px]"
          />

          <div className="relative pl-7 pr-5 pb-8 pt-7 sm:pl-9 sm:pr-7 sm:pb-10 sm:pt-9">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-aura-rose">
                Our love book
              </p>
              <Heart weight="fill" className="size-3.5 text-aura-rose" />
            </div>

            <div className="relative mx-auto mt-8 flex w-full max-w-[280px] items-end justify-center">
              <div
                className="relative z-10 -mr-4 overflow-hidden rounded-[18px] border-[3px] border-white shadow-[0_12px_30px_rgba(74,44,53,0.16)]"
                style={{ width: '48%' }}
              >
                <img
                  src={dancel}
                  alt="Suspect"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <div
                className="relative z-20 -ml-4 overflow-hidden rounded-[18px] border-[3px] border-white shadow-[0_16px_36px_rgba(74,44,53,0.18)]"
                style={{ width: '52%' }}
              >
                <img
                  src={pic5}
                  alt="Kazen"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-3 left-1/2 z-30 flex size-9 -translate-x-1/2 items-center justify-center rounded-full border border-white bg-aura-rose text-white shadow-md">
                <Heart weight="fill" className="size-3.5" />
              </div>
            </div>

            <div className="mt-10 text-center">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-aura-secondary">
                For my love
              </p>
              <h1 className="font-display mt-3 text-[clamp(2.6rem,10vw,3.6rem)] font-medium leading-[0.95] tracking-[-0.01em] text-aura-text">
                Kazen
                <span className="mt-1 block pb-1 text-[0.72em] italic leading-[1.15] text-aura-rose">
                  &amp; Suspect
                </span>
              </h1>
              <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-aura-secondary">
                A little book of us. Letters, laughter and every soft reason I choose you.
              </p>
              <p className="mt-4 font-display text-base italic text-aura-rose">
                {days} days of us · {dedicationDate}
              </p>
            </div>

            <div className="mx-auto mt-6 flex max-w-xs items-center gap-3">
              <div className="h-px flex-1 bg-aura-border" />
              <span className="font-display text-lg italic text-aura-rose">always</span>
              <div className="h-px flex-1 bg-aura-border" />
            </div>

            <button
              onClick={onOpen}
              className="group mt-8 flex w-full items-center justify-center gap-2.5 rounded-full bg-aura-deep px-6 py-3.5 text-sm font-medium text-white transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#3a2229] active:scale-[0.98]"
            >
              Open our book
              <span className="flex size-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:scale-105">
                <BookOpen weight="fill" className="size-3.5" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
