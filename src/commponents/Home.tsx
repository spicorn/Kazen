import { useState, useEffect, useRef } from 'react'
import { ArrowRight, Heart } from '@phosphor-icons/react'
import ImageTrail from './ImageTrail'
import LoveJourney from './LoveJourney'
import PageFlip from './PageFlip'
import MusicDock from './MusicDock'
import pic1 from '../assets/pic1.jpeg'
import pic2 from '../assets/pic2.jpeg'
import pic3 from '../assets/pic3.jpeg'
import pic4 from '../assets/pic4.jpeg'
import pic5 from '../assets/pic5.jpeg'
import pic6 from '../assets/pic6.jpeg'
import song from '../assets/zvikomborero.mp3'

const trailItems = [pic1, pic2, pic3, pic4, pic5, pic6, pic4, pic2]

const letterLead =
  'I do not even know where to start because words feel so small when I try to describe how I feel about you. It has only been almost a month, and somehow you already feel like the softest part of my days. Sometimes I just stare at your pictures and wonder how someone like me got so lucky to meet someone like you. You have been my peace in the chaos, my calm, and my reason to smile even on the days I feel completely lost.'

const letterRest = `

Do you remember the first time we really talked? That was only a month ago, and I did not know one conversation could change my life. I did not know your voice would become the sound that keeps me going, or that your name would be the one I whisper when a day feels heavy. You did not just walk into my life. You walked in quietly, softly, and already made a home there.

There are nights when I lie awake thinking about you (a lot, ufunge). About this short, sweet month. The laughter, the late talks, the way something so new can feel this sure. And I realize I do not want a single day of what comes next without you in it. You are teaching me what love feels like. Not only butterflies, but the kind that stays, that is gentle, that understands.

Sometimes I am scared, you know? Scared because this is still so new, and already I cannot imagine it any other way. Scared of losing someone I only just found. But I want you to remember this: I will carry you with me in my words, in my thoughts, and in my heart. You are not just someone I met a month ago. You are already a part of who I am becoming.

If I could, I would wrap this first month in a box and keep it close forever. Every laugh, every look, every "I love you" still new between us. They are pieces of my heart now, all belonging to you.

And maybe one day when you read this again, I want you to remember, I did not love you only because you are beautiful, though you are breathtaking. I loved you for how you made me feel in these first weeks. For how you looked at me like I was enough. For how you chose me when you did not have to. For how quickly you made me feel loved.

So if you ever doubt it, even for a second, know this. A month with you has already changed me in ways I cannot explain. You have made me softer, kinder, better, and I am only just beginning to learn you. And if my life were to end tomorrow, I would go knowing that I truly lived....because I got to love you Rutendo.`

type Props = {
  onBackToCover?: () => void
}

function Home({ onBackToCover }: Props) {
  const [view, setView] = useState<'letter' | 'journey'>('letter')
  const [flipDir, setFlipDir] = useState<'forward' | 'back'>('forward')
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [typed, setTyped] = useState('')
  const [leadDone, setLeadDone] = useState(false)
  const hasStartedRef = useRef(false)

  const openJourney = () => {
    setFlipDir('forward')
    setView('journey')
  }

  const backToLetter = () => {
    setFlipDir('back')
    setView('letter')
  }

  const handleLetterScroll = (event: React.UIEvent<HTMLDivElement>) => {
    const target = event.currentTarget
    const maxScroll = target.scrollHeight - target.clientHeight
    if (maxScroll <= 0) {
      setScrollProgress(0)
      return
    }
    setScrollProgress(target.scrollTop / maxScroll)
  }

  useEffect(() => {
    let i = 0
    const tick = () => {
      i += 1
      setTyped(letterLead.slice(0, i))
      if (i < letterLead.length) {
        timer = window.setTimeout(tick, 16)
      } else {
        setLeadDone(true)
      }
    }
    let timer = window.setTimeout(tick, 280)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.9

    const unlockAudio = async () => {
      if (hasStartedRef.current) return
      try {
        await audio.play()
        hasStartedRef.current = true
        setPlaying(true)
        window.removeEventListener('click', unlockAudio)
        window.removeEventListener('touchstart', unlockAudio)
        window.removeEventListener('keydown', unlockAudio)
      } catch (err) {
        console.warn('Audio still blocked', err)
      }
    }

    window.addEventListener('click', unlockAudio)
    window.addEventListener('touchstart', unlockAudio)
    window.addEventListener('keydown', unlockAudio)

    return () => {
      window.removeEventListener('click', unlockAudio)
      window.removeEventListener('touchstart', unlockAudio)
      window.removeEventListener('keydown', unlockAudio)
    }
  }, [])

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
      return
    }
    try {
      await audio.play()
      hasStartedRef.current = true
      setPlaying(true)
    } catch (err) {
      console.warn('Could not play', err)
    }
  }

  const letterPage = (
    <div className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden px-3 py-8 pb-24 sm:px-6">
      {view === 'letter' && <ImageTrail key="trail" items={trailItems} variant={4} />}

      <div className="relative z-10 w-full max-w-3xl">
        <div
          className="relative overflow-hidden rounded-[22px] border border-aura-border bg-[#fbf8ff]"
          style={{
            boxShadow:
              '0 24px 50px rgba(76, 53, 110, 0.12), inset 0 1px 0 rgba(255,255,255,0.8)',
          }}
        >
          <div
            aria-hidden
            className="absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-[#4c356e]/90 to-transparent sm:w-3"
          />

          <div className="relative pl-6 pr-4 py-6 sm:pl-9 sm:pr-7 sm:py-8">
            <div className="mb-5 flex items-center justify-between gap-3">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-aura-rose">
                Page one · A letter
              </p>
              {onBackToCover && (
                <button
                  onClick={onBackToCover}
                  className="text-[10px] font-medium uppercase tracking-[0.16em] text-aura-secondary transition-colors hover:text-aura-text"
                >
                  Cover
                </button>
              )}
            </div>

            <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
              <div className="min-w-0 flex-1">
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-full bg-aura-blush">
                    <Heart weight="fill" className="size-3.5 text-aura-rose" />
                  </span>
                  <span className="font-display text-xl text-aura-text">Dear Rutendo,</span>
                </div>

                <div className="relative mb-6">
                  <div
                    className="max-h-[min(56vh,480px)] overflow-y-auto pr-2"
                    onScroll={handleLetterScroll}
                    style={{
                      scrollbarWidth: 'thin',
                      scrollbarColor: '#ddd0ec transparent',
                    }}
                  >
                    <p className="whitespace-pre-line text-[15px] leading-[1.8] text-aura-text/90 sm:text-base">
                      {typed}
                      {!leadDone && (
                        <span className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[2px] bg-aura-rose align-baseline animate-pulse" />
                      )}
                      {leadDone && letterRest}
                    </p>

                    <div className="pointer-events-none absolute inset-0">
                      {[0, 1, 2, 3].map((index) => {
                        const center = 0.15 + index * 0.2
                        const fadeRadius = 0.25
                        const start = center - fadeRadius
                        const end = center + fadeRadius
                        const span = end - start
                        const raw = (scrollProgress - start) / span
                        let t = 0
                        if (raw > 0 && raw < 1) {
                          if (raw < 0.25) t = raw / 0.25
                          else if (raw > 0.75) t = (1 - raw) / 0.25
                          else t = 1
                        }
                        t = Math.max(0, Math.min(1, t))
                        const lanes = [14, 38, 62, 28]
                        return (
                          <Heart
                            key={index}
                            weight="fill"
                            className="absolute size-3.5 text-aura-rose transition-all duration-200"
                            style={{
                              left: `${lanes[index]}%`,
                              bottom: `${10 + index * 8 + t * 70}px`,
                              opacity: t * 0.5,
                              transform: `scale(${0.7 + t * 0.4})`,
                            }}
                          />
                        )
                      })}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-4 border-t border-aura-border pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-display text-lg italic text-aura-rose">Yours, Dancel</p>

                  <button
                    onClick={openJourney}
                    className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-aura-deep px-5 py-3 text-sm font-medium text-white transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#3d2a5c] active:scale-[0.98]"
                  >
                    Turn the page
                    <span className="flex size-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5">
                      <ArrowRight weight="bold" className="size-3.5" />
                    </span>
                  </button>
                </div>
              </div>

              <div className="hidden shrink-0 lg:block">
                <div className="overflow-hidden rounded-[18px] border-[3px] border-white shadow-[0_14px_30px_rgba(76,53,110,0.14)]">
                  <img src={pic2} alt="Rutendo and Dancel" className="h-52 w-44 object-cover" />
                </div>
                <p className="mt-3 w-44 text-center font-display text-base leading-[0.95] text-aura-text">
                  Rutendo
                  <span className="mt-0.5 block text-[0.78em] italic leading-tight text-aura-rose">
                    &amp; Dancel
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="relative min-h-[100dvh] w-full">
      <audio ref={audioRef} src={song} loop playsInline className="hidden" />
      {view === 'letter' && <MusicDock playing={playing} onToggle={toggleMusic} />}

      <PageFlip pageKey={view} direction={flipDir}>
        {view === 'letter' ? (
          letterPage
        ) : (
          <LoveJourney
            onBack={backToLetter}
            playing={playing}
            onToggleMusic={toggleMusic}
          />
        )}
      </PageFlip>
    </div>
  )
}

export default Home
