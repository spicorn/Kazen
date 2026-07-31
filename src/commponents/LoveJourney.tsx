import { useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowLeft, ArrowRight, Heart } from '@phosphor-icons/react'
import PageFlip from './PageFlip'
import TapHearts from './TapHearts'
import ScratchReveal from './ScratchReveal'
import WhisperNote from './WhisperNote'
import HeartBurst from './HeartBurst'
import SaveMoment from './SaveMoment'
import MusicDock from './MusicDock'
import {
  daysTogether,
  insideJokes,
  reasons,
  secretMessage,
  timeline,
  vow,
} from '../loveData'
import pic1 from '../assets/pic1.jpeg'
import pic2 from '../assets/pic2.jpeg'
import pic3 from '../assets/pic3.jpeg'
import pic5 from '../assets/pic5.jpeg'
import pic6 from '../assets/pic6.jpeg'
import dancel from '../assets/dancel.jpeg'

type Props = {
  onBack: () => void
  playing: boolean
  onToggleMusic: () => void
}

const pages = ['intro', 'us', 'reasons', 'secrets', 'closing'] as const

export default function LoveJourney({ onBack, playing, onToggleMusic }: Props) {
  const [page, setPage] = useState(0)
  const [direction, setDirection] = useState<'forward' | 'back'>('forward')
  const [busy, setBusy] = useState(false)
  const [reasonIndex, setReasonIndex] = useState(0)
  const [burst, setBurst] = useState(false)

  const goTo = (index: number) => {
    if (busy || index === page || index < 0 || index >= pages.length) return
    setBusy(true)
    setDirection(index > page ? 'forward' : 'back')
    setPage(index)
    if (index === pages.length - 1) {
      window.setTimeout(() => setBurst(true), 400)
    } else {
      setBurst(false)
    }
    window.setTimeout(() => setBusy(false), 900)
  }

  const key = pages[page]

  const topNav = (
    <header className="fixed inset-x-0 top-0 z-[60] border-b border-aura-border/80 bg-[#fffaf7]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em] text-aura-rose">
          <Heart weight="fill" className="size-3" />
          Love journey
        </div>

        <p className="font-display text-sm tabular-nums text-aura-secondary">
          {page + 1} / {pages.length}
        </p>
      </div>
      <div className="h-0.5 w-full bg-aura-blush/50">
        <div
          className="h-full bg-aura-rose transition-[width] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
          style={{ width: `${((page + 1) / pages.length) * 100}%` }}
        />
      </div>
    </header>
  )

  const bottomNav = (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-[60] flex items-center justify-center px-3">
      <div
        data-no-tap-heart
        className="pointer-events-auto flex items-center gap-2 rounded-full border border-aura-border bg-white/95 p-1.5 shadow-[0_10px_30px_rgba(74,44,53,0.12)] backdrop-blur-md"
      >
        <MusicDock compact playing={playing} onToggle={onToggleMusic} />

        <button
          onClick={() => goTo(page - 1)}
          disabled={page === 0 || busy}
          className="inline-flex size-10 items-center justify-center rounded-full text-aura-text transition-colors enabled:hover:bg-aura-muted disabled:opacity-30"
          aria-label="Previous page"
        >
          <ArrowLeft weight="bold" className="size-3.5" />
        </button>

        <div className="flex items-center gap-1.5 px-2">
          {pages.map((id, i) => (
            <button
              key={id}
              aria-label={`Go to page ${i + 1}`}
              onClick={() => goTo(i)}
              disabled={busy}
              className={`h-1.5 rounded-full transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                i === page ? 'w-5 bg-aura-rose' : 'w-1.5 bg-aura-border hover:bg-aura-secondary'
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => goTo(page + 1)}
          disabled={page === pages.length - 1 || busy}
          className="inline-flex size-10 items-center justify-center rounded-full text-aura-text transition-colors enabled:hover:bg-aura-muted disabled:opacity-30"
          aria-label="Next page"
        >
          <ArrowRight weight="bold" className="size-3.5" />
        </button>
      </div>
    </div>
  )

  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col">
      {createPortal(topNav, document.body)}
      {createPortal(bottomNav, document.body)}

      <div className="relative min-h-0 flex-1 pt-[3.625rem]">
        <TapHearts />
        <HeartBurst play={burst} />
        <PageFlip pageKey={key} direction={direction} className="min-h-[calc(100dvh-3.625rem)]">
          <section className="relative flex min-h-[calc(100dvh-3.625rem)] items-center px-4 pb-24 pt-8 sm:px-8">
            {key === 'intro' && <IntroPage />}
            {key === 'us' && <UsPage />}
            {key === 'reasons' && (
              <ReasonsPage
                index={reasonIndex}
                onNext={() => setReasonIndex((i) => Math.min(i + 1, reasons.length - 1))}
                onPrev={() => setReasonIndex((i) => Math.max(i - 1, 0))}
              />
            )}
            {key === 'secrets' && <SecretsPage />}
            {key === 'closing' && <ClosingPage onBack={onBack} />}
          </section>
        </PageFlip>
      </div>
    </div>
  )
}

function Frame({
  children,
  className = '',
  caption,
}: {
  children: React.ReactNode
  className?: string
  caption?: string
}) {
  return (
    <div className={className}>
      <div className="overflow-hidden rounded-[18px] border-[3px] border-white bg-white shadow-[0_14px_34px_rgba(74,44,53,0.14)]">
        <div className="relative">{children}</div>
        {caption && (
          <p className="bg-white px-3 py-2.5 text-center font-display text-sm italic text-aura-secondary">
            {caption}
          </p>
        )}
      </div>
    </div>
  )
}

function IntroPage() {
  return (
    <div className="mx-auto grid w-full max-w-5xl gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
      <div className="lg:col-span-5">
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-aura-rose">
          Our story · short & soft
        </p>
        <h1 className="font-display mt-4 text-[clamp(2.4rem,7vw,3.6rem)] font-medium leading-[0.95] text-aura-text">
          Our love journey
        </h1>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-aura-secondary">
          Five little pages. Tap the hearts. Scratch a secret. Keep choosing us.
        </p>
        <p className="mt-5 font-display text-xl italic text-aura-rose">
          {daysTogether()} days of us
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
          {timeline.map((t) => (
            <div key={t.when} className="rounded-[14px] border border-aura-border bg-white/80 px-3 py-3">
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-aura-rose">
                {t.when}
              </p>
              <p className="mt-1 text-xs leading-snug text-aura-secondary">{t.note}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="lg:col-span-7">
        <Frame caption="Sunlight finds her first">
          <img src={pic5} alt="Kazen" className="aspect-[4/5] w-full object-cover sm:aspect-[5/4]" />
        </Frame>
      </div>
    </div>
  )
}

function UsPage() {
  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="mb-7 max-w-xl">
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-aura-rose">
          You and me
        </p>
        <h2 className="font-display mt-3 text-[clamp(1.9rem,4vw,2.8rem)] font-medium leading-[1.05] text-aura-text">
          Two hearts. One book.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-aura-secondary">
          He writes. She lights every page.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
        <Frame caption="Suspect · always yours">
          <img src={dancel} alt="Suspect" className="aspect-[4/5] w-full object-cover" />
        </Frame>
        <Frame caption="Kazen · my soft place">
          <img src={pic2} alt="Kazen" className="aspect-[4/5] w-full object-cover" />
        </Frame>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          { src: pic1, caption: 'Soft mornings' },
          { src: pic3, caption: 'Joy, oversized' },
          { src: pic6, caption: 'Warmth, up close' },
        ].map((p) => (
          <Frame key={p.caption} caption={p.caption}>
            <img src={p.src} alt="" className="aspect-[5/4] w-full object-cover" />
          </Frame>
        ))}
      </div>
    </div>
  )
}

function ReasonsPage({
  index,
  onNext,
  onPrev,
}: {
  index: number
  onNext: () => void
  onPrev: () => void
}) {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
      <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-aura-rose">
        Reasons I love you
      </p>
      <p className="mt-2 font-display text-sm italic text-aura-secondary">
        {index + 1} of {reasons.length}
      </p>

      <div
        data-no-tap-heart
        role="button"
        tabIndex={0}
        onClick={onNext}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onNext()
          }
        }}
        className="mt-8 w-full cursor-pointer rounded-[22px] bg-aura-deep px-7 py-12 sm:px-10"
      >
        <Heart weight="fill" className="mx-auto size-5 text-aura-blush" />
        <p className="font-display mt-6 text-[clamp(1.6rem,4vw,2.4rem)] font-medium leading-[1.15] text-white">
          {reasons[index]}
        </p>
        <p className="mt-8 text-[10px] font-medium uppercase tracking-[0.16em] text-white/45">
          {index < reasons.length - 1 ? 'Tap for another' : 'That’s all my reasons — for now'}
        </p>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <button
          data-no-tap-heart
          onClick={onPrev}
          disabled={index === 0}
          className="rounded-full border border-aura-border bg-white px-4 py-2 text-xs font-medium text-aura-text disabled:opacity-30"
        >
          Back
        </button>
        <div className="flex items-center gap-1.5">
          {reasons.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? 'w-4 bg-aura-rose' : 'w-1.5 bg-aura-border'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function SecretsPage() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="mb-7 text-center">
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-aura-rose">
          Laughs & secrets
        </p>
        <h2 className="font-display mt-3 text-[clamp(1.9rem,4vw,2.8rem)] font-medium text-aura-text">
          Only we know these
        </h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {insideJokes.map((j) => (
          <div
            key={j.stamp}
            className="rounded-[16px] border border-dashed border-aura-rose/40 bg-white/90 px-4 py-4 shadow-sm"
          >
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-aura-rose">
              {j.stamp}
            </p>
            <p className="mt-2 font-display text-base leading-snug text-aura-text">{j.line}</p>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <ScratchReveal message={secretMessage} />
      </div>

      <div className="mt-6">
        <WhisperNote />
      </div>
    </div>
  )
}

function ClosingPage({ onBack }: { onBack: () => void }) {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
      <div className="mb-7 w-28 sm:w-32">
        <Frame>
          <img src={pic5} alt="" className="aspect-square w-full object-cover" />
        </Frame>
      </div>

      <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-aura-rose">
        With all of me
      </p>
      <h2 className="font-display mt-4 text-[clamp(2rem,5vw,3rem)] font-medium leading-[1.05] text-aura-text">
        A promise
      </h2>
      <p className="mx-auto mt-5 max-w-md font-display text-xl leading-snug text-aura-deep sm:text-2xl">
        {vow}
      </p>

      <div className="mx-auto mt-8 flex items-center gap-3">
        <div className="h-px w-10 bg-aura-border" />
        <p className="font-display text-lg italic text-aura-rose">Yours, Suspect</p>
        <div className="h-px w-10 bg-aura-border" />
      </div>

      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
        <SaveMoment />
        <button
          data-no-tap-heart
          onClick={onBack}
          className="inline-flex items-center gap-2.5 rounded-full bg-aura-deep px-6 py-2.5 text-sm font-medium text-white transition-transform active:scale-[0.98] hover:bg-[#3a2229]"
        >
          Back to the letter
          <Heart weight="fill" className="size-3.5" />
        </button>
      </div>
    </div>
  )
}
