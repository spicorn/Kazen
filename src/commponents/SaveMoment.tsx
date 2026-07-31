import { DownloadSimple } from '@phosphor-icons/react'
import { dedicationDate, daysTogether } from '../loveData'

export default function SaveMoment() {
  const save = () => {
    const size = 900
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const g = ctx.createLinearGradient(0, 0, size, size)
    g.addColorStop(0, '#fff9f6')
    g.addColorStop(1, '#f3e4dc')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, size, size)

    ctx.fillStyle = '#c45b74'
    ctx.font = '500 22px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.fillText('Our love book', size / 2, 210)

    ctx.fillStyle = '#2a1f1c'
    ctx.font = '500 72px Georgia, serif'
    ctx.fillText('Kazen', size / 2, 320)

    ctx.fillStyle = '#c45b74'
    ctx.font = 'italic 48px Georgia, serif'
    ctx.fillText('& Suspect', size / 2, 390)

    ctx.fillStyle = '#8a6f68'
    ctx.font = '400 24px Georgia, serif'
    ctx.fillText(`${daysTogether()} days of us`, size / 2, 470)
    ctx.fillText(dedicationDate, size / 2, 520)

    ctx.fillStyle = '#c45b74'
    ctx.beginPath()
    // simple heart
    const hx = size / 2
    const hy = 620
    const s = 18
    ctx.moveTo(hx, hy + s * 0.3)
    ctx.bezierCurveTo(hx, hy, hx - s * 2, hy - s, hx - s * 2, hy - s * 2.2)
    ctx.bezierCurveTo(hx - s * 2, hy - s * 3.4, hx, hy - s * 2.8, hx, hy - s * 1.6)
    ctx.bezierCurveTo(hx, hy - s * 2.8, hx + s * 2, hy - s * 3.4, hx + s * 2, hy - s * 2.2)
    ctx.bezierCurveTo(hx + s * 2, hy - s, hx, hy, hx, hy + s * 0.3)
    ctx.fill()

    ctx.fillStyle = '#8a6f68'
    ctx.font = 'italic 28px Georgia, serif'
    ctx.fillText('always', size / 2, 720)

    const link = document.createElement('a')
    link.download = 'kazen-and-suspect.png'
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  return (
    <button
      data-no-tap-heart
      onClick={save}
      className="inline-flex items-center gap-2 rounded-full border border-aura-border bg-white px-4 py-2.5 text-xs font-medium text-aura-text transition-colors hover:bg-aura-muted"
    >
      <DownloadSimple weight="bold" className="size-3.5 text-aura-rose" />
      Save this moment
    </button>
  )
}
