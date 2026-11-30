/** 把 SVG 元素（或其字符串）渲染为真实 PNG，用于作品下载与分享卡片 */

function serializeSvgElement(svg: SVGSVGElement, width: number, height: number) {
  const clone = svg.cloneNode(true) as SVGSVGElement
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
  clone.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink')
  clone.setAttribute('width', String(width))
  clone.setAttribute('height', String(height))
  return new XMLSerializer().serializeToString(clone)
}

function renderSvgStringToPng(svgString: string, width: number, height: number, scale = 2): Promise<string> {
  return new Promise((resolve, reject) => {
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      const ctx = canvas.getContext('2d')
      if (!ctx) { URL.revokeObjectURL(url); reject(new Error('无法创建画布')); return }
      ctx.fillStyle = '#F5EFE6'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      resolve(canvas.toDataURL('image/png'))
    }
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('SVG 渲染失败')) }
    img.src = url
  })
}

export async function svgToPng(svg: SVGSVGElement, width = 600, height = 800, scale = 2) {
  return renderSvgStringToPng(serializeSvgElement(svg, width, height), width, height, scale)
}

/** 生成竖版社交分享卡片：奶油底 + 花束 + 品牌 + 花束名 + 标语 */
export async function buildShareCard(svg: SVGSVGElement, name: string, dateLabel: string) {
  const W = 750
  const H = 1120
  const bouquet = serializeSvgElement(svg, 600, 800)
    .replace(/width="100%" height="100%"/, 'width="600" height="800"')

  const xml = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="#F5EFE6"/>
  <rect x="26" y="26" width="${W - 52}" height="${H - 52}" fill="none" stroke="#DCC8B4" stroke-width="1.5"/>
  <circle cx="375" cy="96" r="4" fill="#DDAFAF"/>
  <text x="375" y="140" text-anchor="middle" font-family="Georgia, serif" font-size="34" letter-spacing="10" fill="#735D4D">FULLBLOOM</text>
  <text x="375" y="170" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" letter-spacing="5" fill="#B8957A">COFFEE &amp; FLOWER STUDIO</text>
  <g transform="translate(75 205)">${bouquet}</g>
  <line x1="180" y1="936" x2="570" y2="936" stroke="#DCC8B4" stroke-width="1"/>
  <text x="375" y="990" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="44" fill="#735D4D">${escapeXml(name)}</text>
  <text x="375" y="1030" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" letter-spacing="3" fill="#B8957A">A LITTLE SPACE TO BLOOM</text>
  <text x="375" y="1060" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" letter-spacing="2" fill="#B8957A" opacity="0.75">${escapeXml(dateLabel)}</text>
</svg>`
  return renderSvgStringToPng(xml, W, H, 2)
}

function escapeXml(s: string) {
  return s.replace(/[<>&"']/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' }[c] ?? c))
}

export function downloadDataUrl(dataUrl: string, filename: string) {
  const a = document.createElement('a')
  a.href = dataUrl
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
}
