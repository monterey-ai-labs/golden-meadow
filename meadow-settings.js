// Keep the original meadow untouched unless opened as a remix.
export function settings(data) {
  const { puppy, weather, speed, ball } = data || {}
  if (typeof puppy !== 'string' || !/^[\p{L}\p{M}\d '’.-]{0,16}$/u.test(puppy)) return null
  if (!['sun', 'snow', 'fireflies'].includes(weather)) return null
  if (!Number.isInteger(speed) || speed < 50 || speed > 200) return null
  if (!['red', 'yellow', 'blue', 'violet'].includes(ball)) return null
  return { puppy, weather, speed, ball }
}

export function listen(apply) {
  if (location.hash !== '#ot=1' || parent === window) return
  const expected = document.referrer ? new URL(document.referrer).origin : null
  window.addEventListener('message', (e) => {
    if (e.source !== parent || e.data?.type !== 'opentoken:settings') return
    if (expected && expected !== e.origin) return
    const options = settings(e.data.values)
    if (options) apply(options)
  })
  parent.postMessage({ type: 'opentoken:ready' }, expected || '*')
}

export function weatherLayer(ctx, weather, t) {
  if (!weather || weather === 'sun') return
  const { width: w, height: h } = ctx.canvas
  const night = weather === 'fireflies'
  const layer = ctx.createLinearGradient(0, 0, 0, h)
  layer.addColorStop(0, night ? '#151143e8' : '#719bb885')
  layer.addColorStop(0.47, night ? '#a4345244' : '#c3dcf459')
  layer.addColorStop(1, night ? '#131a4bb3' : '#deedfb44')
  ctx.fillStyle = layer
  ctx.fillRect(0, 0, w, h)
  if (night) {
    // The moon and its faint glow sit above the mountain ridge.
    const x = Math.round(w * 0.76),
      y = Math.round(h * 0.185),
      r = Math.round(h / 31)
    const glow = ctx.createRadialGradient(x, y, r, x, y, r * 4)
    glow.addColorStop(0, '#fff2d850')
    glow.addColorStop(1, '#fff2d800')
    ctx.fillStyle = glow
    ctx.fillRect(x - 4 * r, y - 4 * r, r * 8, r * 8)
    ctx.fillStyle = '#fff7d7'
    ctx.beginPath()
    ctx.arc(x, y, r, 0, 2 * Math.PI)
    ctx.fill()
  }
  ctx.save()
  for (let i = 0; i < (night ? 46 : 122); i++) {
    const f = (i * 0.617) % 1
    const size = f > 0.81 ? 2 : 1
    const x = Math.floor(w * ((i * 0.381966) % 1) + 6 * Math.sin(t + i * 0.33))
    const y = night
      ? Math.floor(h * (0.5 + 0.43 * ((i * 0.7123) % 1)) + 7 * Math.sin(1.13 * t + i))
      : Math.floor((i * 83.7 + (11 + 31 * f) * t) % (h + 2))
    ctx.globalAlpha = night ? (1 + Math.sin(t * (1.2 + f) + i)) / 2 : 0.48 + f * 0.52
    if (night) {
      ctx.fillStyle = '#fcff4055'
      ctx.fillRect(x - 2, y - 2, size + 4, size + 4)
    }
    ctx.fillStyle = night ? '#ffff91' : '#ffffff'
    ctx.fillRect(x, y, size, size)
  }
  ctx.restore()
}

export function nameTag(ctx, label, { x, y, size }) {
  if (!label?.trim()) return
  ctx.save()
  const text = label.trim()
  const font = Math.max(9, Math.round(ctx.canvas.width / 53))
  ctx.font = 'bold ' + font + 'px system-ui'
  ctx.textAlign = 'center'
  const width = Math.round(ctx.measureText(text).width) + 12
  const left = Math.max(2, Math.min(ctx.canvas.width - width - 2, Math.round(x - width / 2)))
  const top = Math.round(y - size - font - 12)
  ctx.fillStyle = '#132537eb'
  ctx.beginPath()
  ctx.roundRect(left, top, width, font + 7, 5)
  ctx.fill()
  ctx.fillStyle = '#fff'
  ctx.fillText(text, left + width / 2, top + font + 1)
  ctx.restore()
}
