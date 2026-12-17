import { SpeakerHigh, SpeakerSlash } from '@phosphor-icons/react'
import { songTitle } from '../loveData'

type Props = {
  playing: boolean
  onToggle: () => void
  /** Compact icon-only — for the journey bottom bar */
  compact?: boolean
}

export default function MusicDock({ playing, onToggle, compact = false }: Props) {
  if (compact) {
    return (
      <button
        data-no-tap-heart
        onClick={onToggle}
        aria-label={playing ? `Mute ${songTitle}` : `Play ${songTitle}`}
        title={songTitle}
        className="relative inline-flex size-10 items-center justify-center rounded-full text-aura-text transition-colors hover:bg-aura-muted"
      >
        {playing ? (
          <SpeakerHigh weight="fill" className="size-3.5 text-aura-rose" />
        ) : (
          <SpeakerSlash weight="fill" className="size-3.5" />
        )}
        {playing && (
          <span aria-hidden className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-aura-rose" />
        )}
      </button>
    )
  }

  return (
    <div
      data-no-tap-heart
      className="pointer-events-auto fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-aura-border bg-white/95 px-3 py-2 shadow-[0_10px_30px_rgba(76,53,110,0.12)] backdrop-blur-md"
    >
      <button
        onClick={onToggle}
        aria-label={playing ? 'Mute song' : 'Play song'}
        className="inline-flex size-8 items-center justify-center rounded-full bg-aura-deep text-white transition-transform active:scale-95"
      >
        {playing ? (
          <SpeakerHigh weight="fill" className="size-3.5" />
        ) : (
          <SpeakerSlash weight="fill" className="size-3.5" />
        )}
      </button>
      <div className="max-w-[140px] pr-1">
        <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-aura-secondary">
          Now playing
        </p>
        <p className="truncate font-display text-sm leading-none text-aura-text">{songTitle}</p>
      </div>
      {playing && (
        <div aria-hidden className="flex h-3 items-end gap-0.5 pr-1">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="music-bar w-0.5 rounded-full bg-aura-rose"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      )}
    </div>
  )
}
