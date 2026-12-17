import { DownloadSimple } from '@phosphor-icons/react'

export default function SaveMoment() {
  const save = () => {
    const size = 900
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const g = ctx.createLinearGradient(0, 0, size, size)
    g.addColorStop(0, '#fbf8ff')
    g.addColorStop(1, '#e7dcf4')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, size, size)

    ctx.fillStyle = '#8b5fad'
    ctx.font = '500 22px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.fillText('Our love book', size / 2, 210)

    ctx.fillStyle = '#2c2438'
    ctx.font = '500 72px Georgia, serif'
    ctx.fillText('Rutendo', size / 2, 320)

    ctx.fillStyle = '#8b5fad'
    ctx.font = 'italic 48px Georgia, serif'
    ctx.fillText('& Dancel', size / 2, 390)

    ctx.fillStyle = '#7a6c8c'
    ctx.font = '400 24px Georgia, serif'
    ctx.fillText('Happily ever after', size / 2, 490)

    ctx.fillStyle = '#8b5fad'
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

    ctx.fillStyle = '#7a6c8c'
    ctx.font = 'italic 28px Georgia, serif'
    ctx.fillText('always', size / 2, 720)

    const link = document.createElement('a')
    link.download = 'rutendo-and-dancel.png'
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
