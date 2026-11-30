/**
 * Capas e galerias 100% locais: cada imagem é um SVG gerado em memória.
 * Assim o catálogo não depende de nenhuma URL externa.
 */

function hash(text) {
  let value = 0
  for (let i = 0; i < text.length; i += 1) {
    value = (value * 31 + text.charCodeAt(i)) % 100000
  }
  return value
}

function escapeXml(text) {
  return String(text).replace(/[<>&"']/g, (char) => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    '"': '&quot;',
    "'": '&apos;',
  })[char])
}

/** Quebra o título em até 3 linhas curtas para caber na capa. */
function titleLines(title, maxChars = 13) {
  const words = title.toUpperCase().split(' ')
  const lines = []
  let current = ''

  for (const word of words) {
    if (!current) current = word
    else if ((current + ' ' + word).length <= maxChars) current += ' ' + word
    else {
      lines.push(current)
      current = word
    }
  }
  if (current) lines.push(current)

  // Evita uma última linha com uma palavra solta ("3"), comum em títulos reais.
  if (lines.length > 1 && lines[lines.length - 1].length <= 2) {
    lines.splice(lines.length - 2, 2, lines[lines.length - 2] + ' ' + lines[lines.length - 1])
  }

  return lines.slice(0, 3)
}

function sceneFor(variant, seed, accent) {
  const x = 210 + (seed % 220)
  const y = 210 + (seed % 140)

  if (variant === 1) {
    return `
      <path d="M${x - 90} 640 L${x - 40} ${y} L${x + 40} ${y} L${x + 90} 640 Z" fill="${accent}" opacity=".28"/>
      <path d="M${x - 40} ${y} L${x} ${y - 110} L${x + 40} ${y} Z" fill="none" stroke="${accent}" stroke-width="4" opacity=".75"/>
      <rect x="${x - 8}" y="${y + 40}" width="16" height="300" fill="${accent}" opacity=".55"/>
    `
  }

  if (variant === 2) {
    return `
      <path d="M60 520 L${x} ${y} L580 520" fill="none" stroke="${accent}" stroke-width="5" opacity=".65"/>
      <path d="M140 600 L${x} ${y + 70} L500 600" fill="none" stroke="#ffffff" stroke-width="2" opacity=".35"/>
      <circle cx="${x}" cy="${y}" r="58" fill="none" stroke="${accent}" stroke-width="10" opacity=".8"/>
    `
  }

  if (variant === 3) {
    return `
      <rect x="${x - 120}" y="${y - 60}" width="240" height="240" rx="12" fill="none" stroke="${accent}" stroke-width="4" opacity=".6" transform="rotate(12 ${x} ${y})"/>
      <rect x="${x - 70}" y="${y - 10}" width="240" height="240" rx="12" fill="none" stroke="#ffffff" stroke-width="2" opacity=".32" transform="rotate(-9 ${x} ${y})"/>
      <circle cx="${x}" cy="${y}" r="26" fill="${accent}" opacity=".9"/>
    `
  }

  return `
    <circle cx="${x}" cy="${y}" r="150" fill="${accent}" opacity=".16"/>
    <circle cx="${x}" cy="${y}" r="96" fill="none" stroke="${accent}" stroke-width="6" opacity=".8"/>
    <circle cx="${x}" cy="${y}" r="46" fill="${accent}" opacity=".75"/>
    <path d="M0 ${y + 190} Q${x} ${y - 40} 640 ${y + 150} L640 800 L0 800 Z" fill="#05070e" opacity=".55"/>
  `
}

/**
 * @param {string} title Texto exibido na capa.
 * @param {[string, string, string]} palette Cores [base, segundo plano, destaque].
 * @param {number} variant 0..3 muda a composição geométrica.
 */
export function createArtwork(title, palette, variant = 0) {
  const [base, deep, accent] = palette
  const seed = hash(`${title}-${variant}`)
  const lines = titleLines(title)
  const longest = Math.max(...lines.map((line) => line.length))
  // Ajusta o corpo do texto ao comprimento da maior linha (títulos reais são longos).
  const fontSize = Math.min(58, Math.max(28, Math.floor(540 / (longest * 0.62))))
  const lineHeight = Math.round(fontSize * 1.08)
  // O texto fica na metade inferior, mas acima da faixa usada pelos overlays dos cards.
  // Título ancorado no topo, abaixo da marca, para não competir com os overlays dos cards.
  const firstBaseline = 196
  const lastBaseline = firstBaseline + (lines.length - 1) * lineHeight
  const barY = firstBaseline - fontSize - 20
  const titleMarkup = lines
    .map((line, index) => {
      const fill = index === 0 ? '#ffffff' : accent
      return `<text x="44" y="${firstBaseline + index * lineHeight}" fill="${fill}" font-family="Arial Black, Impact, sans-serif" font-size="${fontSize}" font-weight="900" letter-spacing="${fontSize > 44 ? -2 : -1}">${escapeXml(line)}</text>`
    })
    .join('\n  ')
  const angle = 12 + (seed % 48)

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 800" width="640" height="800">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${base}"/>
      <stop offset=".55" stop-color="${deep}"/>
      <stop offset="1" stop-color="#05070e"/>
    </linearGradient>
    <radialGradient id="glow" cx="${0.3 + (seed % 40) / 100}" cy=".32" r=".72">
      <stop offset="0" stop-color="${accent}" stop-opacity=".72"/>
      <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset=".45" stop-color="#05070e" stop-opacity="0"/>
      <stop offset="1" stop-color="#05070e" stop-opacity=".94"/>
    </linearGradient>
    <linearGradient id="titleShade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#05070e" stop-opacity=".55"/>
      <stop offset=".5" stop-color="#05070e" stop-opacity=".78"/>
      <stop offset="1" stop-color="#05070e" stop-opacity=".2"/>
    </linearGradient>
    <pattern id="grid" width="42" height="42" patternUnits="userSpaceOnUse" patternTransform="rotate(${angle})">
      <path d="M42 0H0V42" fill="none" stroke="#ffffff" stroke-opacity=".09" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="640" height="800" fill="url(#bg)"/>
  <rect width="640" height="800" fill="url(#glow)"/>
  <rect width="640" height="800" fill="url(#grid)"/>

  <g opacity=".5">
    <path d="M${-80 + (seed % 120)} 0 L${220 + (seed % 200)} 800" stroke="${accent}" stroke-width="22" opacity=".14"/>
    <path d="M${380 + (seed % 120)} 0 L${80 + (seed % 160)} 800" stroke="#ffffff" stroke-width="2" opacity=".12"/>
  </g>

  ${sceneFor(variant, seed, accent)}

  <rect width="640" height="800" fill="url(#shade)"/>
  <rect x="0" y="${barY - 22}" width="640" height="${lastBaseline - barY + fontSize + 44}" fill="url(#titleShade)"/>
  <text x="44" y="88" fill="${accent}" font-family="Arial, sans-serif" font-size="17" font-weight="700" letter-spacing="6">NEXUS // ARCADE</text>
  ${titleMarkup}
  <rect x="44" y="${barY}" width="72" height="5" fill="${accent}"/>
</svg>`.trim()

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

export function artworkSet(title, palette) {
  return {
    cover: createArtwork(title, palette, 0),
    gallery: [1, 2, 3].map((variant) => createArtwork(title, palette, variant)),
  }
}
