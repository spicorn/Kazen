import { useState } from 'react'
import { ArrowLeft, ArrowRight, Heart } from '@phosphor-icons/react'
import PageFlip from './PageFlip'
import pic1 from '../assets/pic1.jpeg'
import pic2 from '../assets/pic2.jpeg'
import pic3 from '../assets/pic3.jpeg'
import pic4 from '../assets/pic4.jpeg'
import pic5 from '../assets/pic5.jpeg'
import pic6 from '../assets/pic6.jpeg'
import dancel from '../assets/dancel.jpeg'

type Props = {
  onBack: () => void
}

const chapters = [
  {
    id: 'cover',
    layout: 'cover' as const,
    kicker: 'Our story continues',
    title: 'Our love journey',
    body: 'Turn these pages slowly. Every photo is a little piece of us.',
    photo: pic5,
    photoAlt: 'Kazen',
  },
  {
    id: 'cast',
    layout: 'duo' as const,
    kicker: 'You and me',
    title: 'Two hearts. One book.',
    body: 'He writes. She lights every page. This is how we found home in each other.',
    left: { src: dancel, label: 'Suspect' },
    right: { src: pic2, label: 'Kazen' },
  },
  {
    id: 'hello',
    layout: 'split-right' as const,
    kicker: 'Where it began',
    title: 'The first real talk',
    body: 'I did not know that day would change my life. Your voice became the sound that keeps me going.',
    photo: pic2,
    caption: 'Everyday magic',
  },
  {
    id: 'peace',
    layout: 'full-bleed' as const,
    kicker: 'My soft place',
    title: 'My peace in chaos',
    body: 'You have been my calm in storms and my reason to smile on days I feel completely lost.',
    photo: pic1,
    caption: 'Soft mornings',
  },
  {
    id: 'gifts',
    layout: 'split-left' as const,
    kicker: 'Joy we keep',
    title: 'Laughter, gifts and home',
    body: 'The laughter. The small arguments. The tears and the apologies. I never want a day without you.',
    photo: pic3,
    caption: 'Joy, oversized',
  },
  {
    id: 'rooted',
    layout: 'quote' as const,
    kicker: 'From my heart',
    title: 'You walked into my soul',
    body: 'Quietly. Softly. And made a home there.',
    photo: pic4,
  },
  {
    id: 'sun',
    layout: 'split-right' as const,
    kicker: 'How I see you',
    title: 'How you look at me',
    body: 'I loved you for how you made me feel. Like I was enough. Like I was home.',
    photo: pic5,
    caption: 'Sunlight finds her first',
  },
  {
    id: 'warmth',
    layout: 'full-bleed' as const,
    kicker: 'The forever kind',
    title: 'The love that stays',
    body: 'Not just butterflies. The love that forgives, understands, and stays.',
    photo: pic6,
    caption: 'Warmth, up close',
  },
  {
    id: 'closing',
    layout: 'closing' as const,
    kicker: 'With all of me',
    title: 'Keep writing this with me?',
    body: 'If my life ended tomorrow, I would go knowing I truly lived. Because I got to love you, Kazen.',
    photo: pic5,
    signoff: 'Yours, Suspect',
  },
]

export default function LoveJourney({ onBack }: Props) {
  const [page, setPage] = useState(0)
  const [direction, setDirection] = useState<'forward' | 'back'>('forward')
  const [busy, setBusy] = useState(false)

  const goTo = (index: number) => {
    if (busy || index === page || index < 0 || index >= chapters.length) return
    setBusy(true)
    setDirection(index > page ? 'forward' : 'back')
    setPage(index)
    window.setTimeout(() => setBusy(false), 900)
  }

  const chapter = chapters[page]

  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col">
      <header className="relative z-20 border-b border-aura-border/80 bg-[#fffaf7]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-full border border-aura-border bg-white px-3 py-1.5 text-xs font-medium text-aura-text transition-colors hover:bg-aura-muted"
          >
            <ArrowLeft weight="bold" className="size-3.5" />
            Letter
          </button>

          <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em] text-aura-rose">
            <Heart weight="fill" className="size-3" />
            Love journey
          </div>

          <p className="font-display text-sm tabular-nums text-aura-secondary">
            {page + 1} / {chapters.length}
          </p>
        </div>
        <div className="h-0.5 w-full bg-aura-blush/50">
          <div
            className="h-full bg-aura-rose transition-[width] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
            style={{ width: `${((page + 1) / chapters.length) * 100}%` }}
          />
        </div>
      </header>

      <div className="relative min-h-0 flex-1">
        <PageFlip pageKey={chapter.id} direction={direction} className="min-h-[calc(100dvh-3.5rem)]">
          <section className="flex min-h-[calc(100dvh-3.5rem)] items-center px-4 pb-24 pt-8 sm:px-8">
            {chapter.layout === 'cover' && <CoverSpread chapter={chapter} />}
            {chapter.layout === 'duo' && <DuoSpread chapter={chapter} />}
            {chapter.layout === 'split-right' && (
              <SplitSpread chapter={chapter} imageSide="right" />
            )}
            {chapter.layout === 'split-left' && (
              <SplitSpread chapter={chapter} imageSide="left" />
            )}
            {chapter.layout === 'full-bleed' && <FullBleedSpread chapter={chapter} />}
            {chapter.layout === 'quote' && <QuoteSpread chapter={chapter} />}
            {chapter.layout === 'closing' && (
              <ClosingSpread chapter={chapter} onBack={onBack} />
            )}
          </section>
        </PageFlip>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-5 z-30 flex items-center justify-center gap-3">
        <button
          onClick={() => goTo(page - 1)}
          disabled={page === 0 || busy}
          className="pointer-events-auto inline-flex size-10 items-center justify-center rounded-full border border-aura-border bg-white text-aura-text shadow-sm transition-colors enabled:hover:bg-aura-muted disabled:opacity-30"
          aria-label="Previous page"
        >
          <ArrowLeft weight="bold" className="size-3.5" />
        </button>

        <div className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-aura-border bg-white/95 px-3 py-2 shadow-sm">
          {chapters.map((c, i) => (
            <button
              key={c.id}
              aria-label={`Go to ${c.title}`}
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
          disabled={page === chapters.length - 1 || busy}
          className="pointer-events-auto inline-flex size-10 items-center justify-center rounded-full border border-aura-border bg-white text-aura-text shadow-sm transition-colors enabled:hover:bg-aura-muted disabled:opacity-30"
          aria-label="Next page"
        >
          <ArrowRight weight="bold" className="size-3.5" />
        </button>
      </div>
    </div>
  )
}

type Chapter = (typeof chapters)[number]

function Frame({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={`overflow-hidden rounded-[18px] border-[3px] border-white shadow-[0_14px_34px_rgba(74,44,53,0.14)] ${className}`}
    >
      <div className="relative">{children}</div>
    </div>
  )
}

function CoverSpread({ chapter }: { chapter: Chapter }) {
  if (!('photo' in chapter) || !chapter.photo) return null
  return (
    <div className="mx-auto grid w-full max-w-5xl gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
      <div className="lg:col-span-5">
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-aura-rose">
          {chapter.kicker}
        </p>
        <h1 className="font-display mt-4 text-[clamp(2.5rem,7vw,4rem)] font-medium leading-[0.95] text-aura-text">
          {chapter.title}
        </h1>
        <p className="mt-5 max-w-sm text-sm leading-relaxed text-aura-secondary">
          {chapter.body}
        </p>
      </div>
      <div className="lg:col-span-7">
        <Frame>
          <img
            src={chapter.photo}
            alt={'photoAlt' in chapter ? chapter.photoAlt ?? '' : ''}
            className="aspect-[4/5] w-full object-cover sm:aspect-[5/4]"
          />
        </Frame>
      </div>
    </div>
  )
}

function DuoSpread({ chapter }: { chapter: Chapter }) {
  if (!('left' in chapter) || !chapter.left || !chapter.right) return null
  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="mb-8 max-w-xl">
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-aura-rose">
          {chapter.kicker}
        </p>
        <h2 className="font-display mt-3 text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.05] text-aura-text">
          {chapter.title}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-aura-secondary">{chapter.body}</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
        {[chapter.left, chapter.right].map((person) => (
          <div key={person.label}>
            <Frame>
              <img
                src={person.src}
                alt={person.label}
                className="aspect-[4/5] w-full object-cover"
              />
            </Frame>
            <p className="mt-3 text-center font-display text-lg italic text-aura-secondary">
              {person.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function SplitSpread({
  chapter,
  imageSide,
}: {
  chapter: Chapter
  imageSide: 'left' | 'right'
}) {
  if (!('photo' in chapter) || !chapter.photo) return null
  const image = (
    <Frame className="w-full">
      <img src={chapter.photo} alt="" className="aspect-[4/5] w-full object-cover" />
    </Frame>
  )
  const copy = (
    <div className="flex flex-col justify-center">
      <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-aura-rose">
        {chapter.kicker}
      </p>
      <h2 className="font-display mt-3 text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.05] text-aura-text">
        {chapter.title}
      </h2>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-aura-secondary sm:text-[15px]">
        {chapter.body}
      </p>
      {'caption' in chapter && chapter.caption && (
        <p className="mt-8 border-t border-aura-border pt-4 font-display text-base italic text-aura-rose">
          {chapter.caption}
        </p>
      )}
    </div>
  )

  return (
    <div className="mx-auto grid w-full max-w-5xl gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
      {imageSide === 'left' ? (
        <>
          {image}
          {copy}
        </>
      ) : (
        <>
          {copy}
          {image}
        </>
      )}
    </div>
  )
}

function FullBleedSpread({ chapter }: { chapter: Chapter }) {
  if (!('photo' in chapter) || !chapter.photo) return null
  return (
    <div className="relative mx-auto w-full max-w-5xl">
      <Frame>
        <img
          src={chapter.photo}
          alt=""
          className="aspect-[3/4] w-full object-cover sm:aspect-[16/10] md:max-h-[68vh]"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2a1f1c]/80 via-[#2a1f1c]/35 to-transparent px-5 pb-6 pt-24 sm:px-8 sm:pb-8">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/65">
            {chapter.kicker}
          </p>
          <h2 className="font-display mt-2 max-w-lg text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.05] text-white">
            {chapter.title}
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">
            {chapter.body}
          </p>
        </div>
      </Frame>
    </div>
  )
}

function QuoteSpread({ chapter }: { chapter: Chapter }) {
  if (!('photo' in chapter) || !chapter.photo) return null
  return (
    <div className="mx-auto grid w-full max-w-5xl gap-6 lg:grid-cols-12 lg:items-stretch">
      <div className="flex flex-col justify-center rounded-[22px] bg-aura-deep px-7 py-10 sm:px-10 lg:col-span-7">
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-aura-blush">
          {chapter.kicker}
        </p>
        <blockquote className="font-display mt-6 text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.1] text-white">
          {chapter.title}
        </blockquote>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-white/60">{chapter.body}</p>
      </div>
      <div className="lg:col-span-5">
        <Frame className="h-full">
          <img
            src={chapter.photo}
            alt=""
            className="h-full min-h-[320px] w-full object-cover"
          />
        </Frame>
      </div>
    </div>
  )
}

function ClosingSpread({
  chapter,
  onBack,
}: {
  chapter: Chapter
  onBack: () => void
}) {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
      {'photo' in chapter && chapter.photo && (
        <div className="mb-8 w-28 sm:w-32">
          <Frame>
            <img
              src={chapter.photo}
              alt=""
              className="aspect-square w-full object-cover"
            />
          </Frame>
        </div>
      )}

      <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-aura-rose">
        {chapter.kicker}
      </p>
      <h2 className="font-display mt-4 text-[clamp(2rem,5vw,3.2rem)] font-medium leading-[1.05] text-aura-text">
        {chapter.title}
      </h2>
      <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-aura-secondary sm:text-[15px]">
        {chapter.body}
      </p>

      <div className="mx-auto mt-8 flex items-center gap-3">
        <div className="h-px w-10 bg-aura-border" />
        {'signoff' in chapter && chapter.signoff && (
          <p className="font-display text-lg italic text-aura-rose">{chapter.signoff}</p>
        )}
        <div className="h-px w-10 bg-aura-border" />
      </div>

      <button
        onClick={onBack}
        className="group mt-10 inline-flex items-center gap-2.5 rounded-full bg-aura-deep px-6 py-3 text-sm font-medium text-white transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#3a2229] active:scale-[0.98]"
      >
        Back to the letter
        <span className="flex size-7 items-center justify-center rounded-full bg-white/15">
          <Heart weight="fill" className="size-3.5" />
        </span>
      </button>
    </div>
  )
}
