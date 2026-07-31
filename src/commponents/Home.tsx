import { useState, useEffect, useRef } from 'react'
import { CursorClick, Heart, X } from '@phosphor-icons/react'
import ImageTrail from './ImageTrail'
import pic1 from '../assets/pic1.jpeg'
import pic2 from '../assets/pic2.jpeg'
import pic3 from '../assets/pic3.jpeg'
import pic4 from '../assets/pic4.jpeg'
import pic5 from '../assets/pic5.jpeg'
import pic6 from '../assets/pic6.jpeg'
import song from '../assets/zvikomborero.mp3'

const trailItems = [pic1, pic2, pic3, pic4, pic5, pic6, pic4, pic2]

function Home() {
  const [clicked, setClicked] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 })
  const [confetti, setConfetti] = useState<
    { left: string; size: string; duration: string; delay: string }[]
  >([])
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const hasStartedRef = useRef(false)

  const handleYes = () => {
    setClicked(true)
    const items = Array.from({ length: 36 }).map(() => ({
      left: `${Math.random() * 100}%`,
      size: `${4 + Math.random() * 6}px`,
      duration: `${2.8 + Math.random() * 2}s`,
      delay: `${Math.random() * 1.2}s`,
    }))
    setConfetti(items)
    setShowConfetti(true)
    setTimeout(() => setConfetti([]), 5000)
    setTimeout(() => {
      alert('If its a NO just send No to my inbox hey')
    }, 500)
  }

  const handleNoHover = () => {
    setNoButtonPos({
      x: Math.random() * 200 - 100,
      y: Math.random() * 200 - 100,
    })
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
    const audio = audioRef.current
    if (!audio) return

    audio.volume = 0.9

    const unlockAudio = async () => {
      if (hasStartedRef.current) return
      try {
        await audio.play()
        hasStartedRef.current = true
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

  return (
    <div className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-aura-bg">
      <audio ref={audioRef} src={song} loop playsInline className="hidden" />

      {/* Aura framing rails */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-[6%] hidden w-px bg-aura-border lg:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-[6%] hidden w-px bg-aura-border lg:block"
      />

      <style>{`
        @keyframes confetti-fall {
          to { transform: translateY(100vh) rotate(540deg); opacity: 0; }
        }
        @keyframes rise-in {
          from { transform: translateY(28px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes scale-in {
          from { transform: scale(0.96); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .aura-enter {
          animation: rise-in 0.8s cubic-bezier(0.32, 0.72, 0, 1) both;
        }
        .aura-modal {
          animation: scale-in 0.55s cubic-bezier(0.32, 0.72, 0, 1) both;
        }
        .letter-scroll {
          max-height: min(48vh, 420px);
          overflow-y: auto;
          padding-right: 12px;
          scrollbar-width: thin;
          scrollbar-color: #d4d4d4 transparent;
        }
        .letter-scroll::-webkit-scrollbar { width: 4px; }
        .letter-scroll::-webkit-scrollbar-thumb {
          background: #d4d4d4;
          border-radius: 9999px;
        }
        .letter-fade {
          pointer-events: none;
          position: sticky;
          bottom: 0;
          left: 0;
          right: 0;
          height: 48px;
          background: linear-gradient(to top, #fafafa, transparent);
        }
        .progress-dot {
          transition: opacity 220ms cubic-bezier(0.32, 0.72, 0, 1),
                      transform 220ms cubic-bezier(0.32, 0.72, 0, 1);
        }
      `}</style>

      {/* Soft confetti - grayscale Aura */}
      {showConfetti && (
        <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
          {confetti.map((c, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-aura-ink"
              style={{
                left: c.left,
                top: '-12px',
                width: c.size,
                height: c.size,
                opacity: 0.35 + (i % 5) * 0.08,
                animation: `confetti-fall ${c.duration} ease-in forwards`,
                animationDelay: c.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* Full-bleed photo trail */}
      {!clicked && <ImageTrail key="trail" items={trailItems} variant={4} />}

      {/* Main letter */}
      <div
        className={`aura-enter relative z-10 w-full max-w-4xl px-4 py-10 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] sm:px-8 ${
          clicked
            ? 'pointer-events-none scale-[0.98] opacity-0'
            : 'scale-100 opacity-100'
        }`}
      >
        {/* Hint */}
        <div className="mb-6 flex items-center justify-center gap-2 text-aura-secondary">
          <CursorClick weight="light" className="size-4" />
          <p className="text-[11px] font-medium uppercase tracking-[0.15em]">
            Click anywhere before reading
          </p>
        </div>

        {/* Letter panel - double bezel */}
        <div className="relative mx-auto rounded-[12px] border border-aura-border bg-aura-subtle p-1.5">
          <div className="rounded-[8px] border border-aura-border bg-aura-muted px-5 py-7 sm:px-8 sm:py-9">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
              <div className="min-w-0 flex-1">
                <div className="mb-5 flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-[8px] border border-aura-border bg-white">
                    <Heart weight="fill" className="size-3.5 text-aura-ink" />
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-aura-secondary">
                    Dear Kazen
                  </span>
                </div>

                <div className="relative mb-8">
                  <div className="letter-scroll" onScroll={handleLetterScroll}>
                    <p className="whitespace-pre-line text-[15px] leading-[1.7] text-aura-text sm:text-base">
                      {`I do not even know where to start because words feel so small when I try to describe how I feel about you. Sometimes I just stare at your pictures and wonder how someone like me got so lucky to have someone like you. You have been my peace in chaos, my calm in storms and my reason to smile even on days when I feel completely lost.

Do you remember the first time we really talked? I did not know that day would change my life forever. I did not know that one day, your voice would become the sound that keeps me going, that your name would be the one I whisper to myself when I feel like giving up. You did not just walk into my life, you walked into my soul, quietly, softly and made a home there.

There are nights when I lie awake thinking about you(a lot ufunge), about everything we have shared the laughter, the small arguments, the tears and the apologies. And I realize that no matter how hard life gets, I never want to go through a single day without you in it. You have taught me what love truly feels like not just butterflies or excitement, but the kind of love that stays, that forgives, that understands.

Sometimes I am scared, you know? Scared of losing you. Scared that one day, life might take us in different directions. But even if it ever does, I want you to remember this: I will always carry you with me in my words, in my thoughts and in my heart. You are not just my friend; you are a part of who I am.

If I could, I would wrap every moment we have shared in a box and keep it close forever. Every laugh, every hug, every "I love you" whispered between breaths. they are pieces of my heart now, all belonging to you.

And maybe one day when you read this again, I want you to remember, I did not love you for how beautiful you are, though you are breathtaking, I loved you for how you made me feel. For how you looked at me like I was enough. For how you stood by me when you did not have to. For how you loved me even when I did not love myself enough.

So if ever you doubt it even for a second just know this, you have changed me in ways I can never explain. You have made me softer, kinder, better and l am yet to change and learn more. And if my life were to end tomorrow, I would go knowing that I truly lived....because I got to love you Kazen.`}
                    </p>

                    {/* Scroll progress markers */}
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
                            className="progress-dot absolute size-3.5 text-aura-ink"
                            style={{
                              left: `${lanes[index]}%`,
                              bottom: `${10 + index * 8 + t * 70}px`,
                              opacity: t * 0.55,
                              transform: `scale(${0.7 + t * 0.4})`,
                            }}
                          />
                        )
                      })}
                    </div>

                    <div className="letter-fade" />
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    onClick={handleYes}
                    className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-aura-deep px-6 py-3 text-sm font-medium text-white transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-black active:scale-[0.98]"
                  >
                    Yes
                    <span className="flex size-7 items-center justify-center rounded-full bg-white/10 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105">
                      <Heart weight="fill" className="size-3.5" />
                    </span>
                  </button>

                  <button
                    onMouseEnter={handleNoHover}
                    onTouchStart={handleNoHover}
                    style={{
                      transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
                      transition: 'transform 0.25s cubic-bezier(0.32, 0.72, 0, 1)',
                    }}
                    className="inline-flex items-center justify-center rounded-full border border-aura-border bg-white px-6 py-3 text-sm font-medium text-aura-text transition-colors duration-300 hover:bg-aura-subtle active:scale-[0.98]"
                  >
                    No
                  </button>
                </div>
              </div>

              {/* Portrait - dark island with anchors */}
              <div className="hidden shrink-0 lg:block">
                <div className="rounded-[12px] border border-aura-border bg-white p-1.5">
                  <div className="relative overflow-hidden rounded-[8px]">
                    <img
                      src={pic2}
                      alt=""
                      className="h-56 w-56 object-cover"
                    />
                    <span className="absolute left-1.5 top-1.5 h-1.5 w-1.5 bg-white/90" />
                    <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 bg-white/90" />
                    <span className="absolute bottom-1.5 left-1.5 h-1.5 w-1.5 bg-white/90" />
                    <span className="absolute bottom-1.5 right-1.5 h-1.5 w-1.5 bg-white/90" />
                  </div>
                </div>
                <p className="mt-3 text-center text-[11px] font-medium uppercase tracking-[0.15em] text-aura-secondary">
                  Kazen
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success - Aura dark island */}
      {clicked && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-md" />

          <div className="aura-modal relative w-full max-w-md overflow-hidden rounded-[12px] border border-white/10 bg-[#262626]">
            <button
              onClick={() => setClicked(false)}
              className="absolute right-3 top-3 z-20 flex size-8 items-center justify-center rounded-full border border-white/10 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Close"
            >
              <X weight="bold" className="size-3.5" />
            </button>

            <div className="relative px-8 pb-10 pt-12 text-center">
              <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-full border border-white/15 bg-white/5">
                <Heart weight="fill" className="size-6 text-white" />
              </div>

              <h2 className="text-[1.75rem] font-medium leading-none tracking-[-0.02em] text-white sm:text-[2rem]">
                You made me the happiest
              </h2>

              <div className="mx-auto mt-5 h-px w-16 bg-white/20" />

              <p className="mx-auto mt-5 max-w-xs text-sm leading-relaxed text-white/60">
                This moment means the world. Thank you for saying yes. Let us make new memories together.
              </p>

              <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.15em] text-white/40">
                Yours Suspect
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Home
