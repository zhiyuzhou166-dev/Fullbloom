import { forwardRef, useId, useMemo, type CSSProperties } from 'react'
import type { ColorKey, SelectedFlower } from '../types'
import { FLOWERS, getFlowerDef } from '../data/flowers'
import { getPaper, getRibbonMaterial, getRibbonColor } from '../data/studio'
import { FlowerSVG } from './FlowerSVG'

/** 确定性伪随机：同一个 seed 永远得到同一位置，保证切换包装时花束不跳动 */
function rand(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

const GOLDEN = 137.508

interface PlacedFlower {
  key: string
  flowerId: string
  color: ColorKey
  x: number
  y: number
  rot: number
  scale: number
  z: number
  seed: number
}

function placeFlowers(selected: SelectedFlower[]): PlacedFlower[] {
  const buckets: Record<string, { flowerId: string; color: ColorKey; seed: number }[]> = { focal: [], filler: [], greenery: [] }
  let counter = 0
  selected.forEach((f) => {
    const def = getFlowerDef(f.id)
    if (!def) return
    for (let i = 0; i < f.qty; i++) {
      buckets[def.category].push({ flowerId: f.id, color: f.color, seed: ++counter })
    }
  })

  // 轮转交错三类花材，再用黄金角分布，得到自然且各品类分区的布局
  const interleaved: { flowerId: string; color: ColorKey; seed: number; category: string }[] = []
  const cats = ['focal', 'filler', 'greenery']
  let added = true
  let round = 0
  while (added) {
    added = false
    for (const cat of cats) {
      const item = buckets[cat][round]
      if (item) { interleaved.push({ ...item, category: cat }); added = true }
    }
    round++
  }

  return interleaved.map((item, i) => {
    const def = getFlowerDef(item.flowerId)!
    const angle = i * GOLDEN + (rand(item.seed) - 0.5) * 22 + 8
    const rBase = def.category === 'focal' ? 22 + rand(item.seed + 7) * 92
      : def.category === 'filler' ? 88 + rand(item.seed + 11) * 78
      : 138 + rand(item.seed + 19) * 72
    const x = 300 + Math.cos((angle * Math.PI) / 180) * rBase * 1.06
    const y = 300 + Math.sin((angle * Math.PI) / 180) * rBase * 0.82 - 16
    const scale = def.category === 'focal' ? 0.92 + rand(item.seed + 31) * 0.22
      : def.category === 'filler' ? 0.58 + rand(item.seed + 37) * 0.16
      : 0.82 + rand(item.seed + 41) * 0.24
    const rot = (rand(item.seed + 53) - 0.5) * (def.category === 'greenery' ? 70 : 46)
    const z = def.category === 'greenery' ? 0 : def.category === 'filler' ? 1 : 2
    return { key: `${item.flowerId}-${item.color}-${item.seed}`, flowerId: item.flowerId, color: item.color, x, y, rot, scale, z, seed: item.seed }
  }).sort((a, b) => {
    if (a.z !== b.z) return a.z - b.z
    return a.y - b.y
  })

}

function paperFill(paper: ReturnType<typeof getPaper>, uid: string) {
  if (paper.pattern === 'gingham') return `url(#${uid}-gingham)`
  if (paper.pattern === 'dots') return `url(#${uid}-dots)`
  return paper.base
}

export interface BouquetCanvasProps {
  flowers: SelectedFlower[]
  paperId?: string
  ribbonMaterial?: string | null
  ribbonColor?: string | null
  cardText?: string
  cardStyleId?: string
  /** 是否绘制包装与丝带；花材市场预览可传 false */
  wrapped?: boolean
  className?: string
  style?: CSSProperties
}

export const BouquetCanvas = forwardRef<SVGSVGElement, BouquetCanvasProps>(function BouquetCanvas(
  { flowers, paperId = 'cream', ribbonMaterial = null, ribbonColor = null, cardText = '', cardStyleId = 'minimal', wrapped = true, className, style },
  ref,
) {
  const uid = useId().replace(/:/g, '')
  const placed = useMemo(() => placeFlowers(flowers), [flowers])
  const paper = getPaper(paperId)
  const ribbon = getRibbonMaterial(ribbonMaterial)
  const ribbonDef = getRibbonColor(ribbonColor)
  const ribbonColorHex = ribbonDef?.deep ?? '#C99A8C'
  const ribbonLight = ribbonDef?.light ?? '#F0DAD8'
  const cardBase = cardStyleId === 'vintage' ? '#EDE0C8' : cardStyleId === 'botanical' ? '#F3EFE3' : '#FBF6EE'
  const cardInk = cardStyleId === 'vintage' ? '#6B5138' : cardStyleId === 'botanical' ? '#5E6E52' : '#735D4D'

  const total = placed.length

  return (
    <svg ref={ref} viewBox="0 0 600 800" width="100%" height="100%" className={className} style={style} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id={`${uid}-gingham`} width="26" height="26" patternUnits="userSpaceOnUse">
          <rect width="26" height="26" fill={paper.base} />
          <rect width="13" height="26" fill={paper.accent} opacity="0.38" />
          <rect width="26" height="13" fill={paper.accent} opacity="0.38" />
        </pattern>
        <pattern id={`${uid}-dots`} width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill={paper.base} />
          <circle cx="12" cy="12" r="3.2" fill={paper.accent} opacity="0.6" />
        </pattern>
        <linearGradient id={`${uid}-sheen`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff" stopOpacity={ribbon?.sheen ? ribbon.sheen * 0.55 : 0.1} />
          <stop offset="45%" stopColor="#fff" stopOpacity={0} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.08} />
        </linearGradient>
      </defs>

      {/* 空状态 */}
      {total === 0 && (
        <g opacity={0.5}>
          <path d="M 300 610 L 300 380" stroke="#B8957A" strokeWidth="3" strokeLinecap="round" strokeDasharray="8 10" />
          <circle cx="300" cy="350" r="34" fill="none" stroke="#DCC8B4" strokeWidth="2" strokeDasharray="6 6" />
          <text x="300" y="700" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="15" letterSpacing="3" fill="#B8957A">YOUR BOUQUET AWAITS</text>
        </g>
      )}

      {/* 后层包装纸：从花束背后展开的纸翼 */}
      {wrapped && total > 0 && (
        <g opacity={0.95}>
          <path d={`M 300 610 C 175 575, 92 450, 78 318 C 120 336, 176 362, 226 412 C 248 470, 274 532, 300 578 Z`} fill={paperFill(paper, uid)} stroke={paper.accent} strokeWidth={1.5} opacity={0.9} />
          <path d={`M 300 610 C 425 575, 508 450, 522 318 C 480 336, 424 362, 374 412 C 352 470, 326 532, 300 578 Z`} fill={paperFill(paper, uid)} stroke={paper.accent} strokeWidth={1.5} opacity={0.85} />
          <path d={`M 300 600 C 220 560, 130 470, 104 360 C 150 390, 210 430, 258 480 Z`} fill={paper.base} opacity={0.25} />
        </g>
      )}

      {/* 花茎：全部汇聚到绑扎点 */}
      {placed.map((p) => {
        const bend = (rand(p.seed + 71) - 0.5) * 46
        return (
          <path key={`stem-${p.key}`} d={`M ${p.x} ${p.y + 8} Q ${p.x + bend} ${(p.y + 600) / 2}, 300 600`} stroke="#7E8E71" strokeWidth={2.4} fill="none" opacity={0.85} strokeLinecap="round" />
        )
      })}

      {/* 花朵图层 */}
      {placed.map((p) => {
        const def = FLOWERS.find((f) => f.id === p.flowerId)
        if (!def) return null
        const size = (def.category === 'focal' ? 132 : def.category === 'filler' ? 120 : 128) * p.scale
        return (
          <g key={p.key} transform={`translate(${p.x} ${p.y}) rotate(${p.rot})`}>
            <g transform={`translate(${-size / 2} ${-size / 2})`}>
              <FlowerSVG shape={def.shape} color={p.color} seed={p.seed} size={size} />
            </g>
          </g>
        )
      })}

      {/* 前层包装纸：包裹茎秆的漏斗形 */}
      {wrapped && total > 0 && (
        <g>
          <path d={`M 300 618 C 236 578, 188 505, 158 432 Q 232 468 300 478 Q 368 468 442 432 C 412 505, 364 578, 300 618 Z`} fill={paperFill(paper, uid)} stroke={paper.accent} strokeWidth={2} />
          <path d={`M 300 618 C 262 582, 226 520, 208 462 Q 254 482 300 488 Z`} fill="#ffffff" opacity={0.12} />
          <path d={`M 300 618 C 338 582, 374 520, 392 462 Q 346 482 300 488 Z`} fill="#000000" opacity={0.035} />
          <path d={`M 158 432 Q 232 468 300 478 Q 368 468 442 432`} fill="none" stroke={paper.accent} strokeWidth={1.5} opacity={0.8} />
          {/* 折痕 */}
          <path d={`M 222 470 L 286 606 M 378 470 L 314 606`} stroke={paper.accent} strokeWidth={1.2} opacity={0.4} fill="none" />
        </g>
      )}

      {/* 丝带：缎带/棉带/纱带/麻绳 + 蝴蝶结 */}
      {wrapped && ribbon && ribbonColor && (
        <g>
          {ribbon.id === 'twine' ? (
            <g stroke={ribbonColorHex} strokeWidth={3} fill="none" strokeLinecap="round">
              <path d="M 246 548 Q 300 562 354 548 M 246 574 Q 300 560 354 574" />
              <path d="M 262 542 Q 256 566 268 588 M 338 542 Q 344 566 332 588" opacity={0.75} />
              <circle cx="300" cy="560" r="7" fill={ribbonColorHex} stroke="none" />
              <path d="M 296 556 Q 300 560 296 566 M 304 556 Q 300 560 304 566" stroke={ribbonLight} strokeWidth={1.4} />
            </g>
          ) : (
            <g>
              {/* 缠绕带 */}
              <path d={`M 244 548 Q 300 566 356 548 L 356 578 Q 300 596 244 578 Z`} fill={ribbonColorHex} opacity={0.96} />
              <path d={`M 244 548 Q 300 566 356 548 L 356 578 Q 300 596 244 578 Z`} fill={`url(#${uid}-sheen)`} />
              {/* 蝴蝶结左环 */}
              <path d={`M 298 560 C 250 522, 214 534, 222 566 C 230 592, 272 576, 298 562 Z`} fill={ribbonColorHex} stroke={ribbonColorHex} strokeWidth={1.5} />
              <path d={`M 292 560 C 258 540, 238 548, 244 566 C 250 580, 272 570, 292 562 Z`} fill={ribbonLight} opacity={0.55} />
              {/* 蝴蝶结右环 */}
              <path d={`M 302 560 C 350 522, 386 534, 378 566 C 370 592, 328 576, 302 562 Z`} fill={ribbonColorHex} stroke={ribbonColorHex} strokeWidth={1.5} />
              <path d={`M 308 560 C 342 540, 362 548, 356 566 C 350 580, 328 570, 308 562 Z`} fill={ribbonLight} opacity={0.55} />
              {/* 垂下的飘带 */}
              <path d={`M 296 572 Q 282 610 268 656 L 288 662 Q 298 616 306 578 Z`} fill={ribbonColorHex} opacity={0.95} />
              <path d={`M 304 572 Q 318 608 334 650 L 314 658 Q 302 616 296 578 Z`} fill={ribbonColorHex} opacity={0.9} />
              {/* 结心 */}
              <ellipse cx="300" cy="561" rx="10" ry="9" fill={ribbonColorHex} stroke={ribbonLight} strokeWidth={1.2} />
              {ribbon.id === 'organza' && <ellipse cx="300" cy="561" rx="10" ry="9" fill="#fff" opacity={0.22} />}
            </g>
          )}
        </g>
      )}

      {/* 贺卡：斜插在花束中 */}
      {wrapped && cardText && (
        <g transform="translate(352 556) rotate(-13)">
          <rect x="0" y="0" width="106" height="72" rx="3" fill={cardBase} stroke={cardInk} strokeWidth={1} opacity={0.97} />
          <rect x="6" y="6" width="94" height="60" rx="1.5" fill="none" stroke={cardInk} strokeWidth={0.6} opacity={0.35} />
          {cardStyleId === 'botanical' && (
            <path d="M 14 56 Q 26 40 34 54 M 18 58 Q 30 44 40 56" stroke="#AAB5A0" strokeWidth={1.2} fill="none" opacity={0.8} />
          )}
          {cardStyleId === 'vintage' && <circle cx="88" cy="16" r="7" fill="none" stroke="#B8957A" strokeWidth={0.8} opacity={0.6} />}
          <text x="53" y="30" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="13" fontStyle="italic" fill={cardInk} opacity={0.9}>{cardText.slice(0, 22)}</text>
          <line x1="28" y1="40" x2="78" y2="40" stroke={cardInk} strokeWidth={0.7} opacity={0.4} />
          <text x="53" y="54" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="7" letterSpacing="1.4" fill={cardInk} opacity={0.7}>FULLBLOOM</text>
        </g>
      )}
    </svg>
  )
})
