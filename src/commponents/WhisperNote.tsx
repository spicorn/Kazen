import { useState } from 'react'
import { Play, Pause } from '@phosphor-icons/react'
import { whisper } from '../loveData'

export default function WhisperNote() {
  const [open, setOpen] = useState(false)

  return (
    <div data-no-tap-heart className="mx-auto w-full max-w-sm">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-3 rounded-[18px] border border-aura-border bg-white px-4 py-3 text-left shadow-sm transition-colors hover:bg-aura-muted"
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-aura-deep text-white">
          {open ? <Pause weight="fill" className="size-3.5" /> : <Play weight="fill" className="size-3.5" />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-aura-rose">
            Soft whisper
          </span>
          <span className="mt-0.5 block truncate text-sm text-aura-secondary">
            {open ? 'Playing for you…' : 'Tap to hear my quiet words'}
          </span>
        </span>
        <span aria-hidden className="flex h-4 items-end gap-0.5">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className={`w-0.5 rounded-full bg-aura-rose/70 ${open ? 'music-bar' : 'h-1.5'}`}
              style={open ? { animationDelay: `${i * 0.1}s` } : undefined}
            />
          ))}
        </span>
      </button>

      <div
        className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          open ? 'mt-3 max-h-40 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="rounded-[16px] bg-aura-deep px-5 py-4 font-display text-lg leading-snug text-white/90">
          {whisper}
        </p>
      </div>
    </div>
  )
}
