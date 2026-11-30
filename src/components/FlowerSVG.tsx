import { memo, type CSSProperties, type ReactNode } from 'react'
import type { ColorKey, ColorPalette, FlowerDef } from '../types'
import { COLOR_PALETTES } from '../data/flowers'

/**
 * 单枝花材的手绘 SVG。所有花材共享同一套绘制语言：
 * 柔和填色 + 同色系深色描边 + 半透明叠层，营造水彩植物图鉴质感。
 * 坐标系以花朵中心为原点，花朵本体大致落在 -50..50 区间。
 */

const GREEN = { main: '#9DAE8C', light: '#C3CFB6', deep: '#78896A', dark: '#5F7355' }
const COLOR_GREEN: ColorPalette = { main: GREEN.main, light: GREEN.light, deep: GREEN.deep, center: '#A9B798' }

function polar(r: number, deg: number) {
  const a = (deg * Math.PI) / 180
  return { x: r * Math.cos(a), y: r * Math.sin(a) }
}

/** 通用花瓣路径：根部在原点，尖端朝上（负 y），带轻微缺刻 */
function petalPath(len: number, wid: number, notch = 0.12, wave = 0) {
  const tipY = -len
  const c1x = -wid * 1.05
  const c1y = -len * (0.35 + wave)
  const c2x = -wid * 0.85
  const c2y = -len * 0.82
  const inner = wid * notch
  return `M 0 0 C ${c1x} ${c1y}, ${c2x} ${c2y}, ${-inner} ${tipY} Q 0 ${tipY + len * 0.13}, ${inner} ${tipY} C ${wid * 0.85} ${c2y}, ${wid * 1.05} ${c1y}, 0 0 Z`
}

/** 圆润叶片路径 */
function leafPath(len: number, wid: number) {
  return `M 0 0 C ${-wid} ${-len * 0.25}, ${-wid * 0.9} ${-len * 0.8}, 0 ${-len} C ${wid * 0.9} ${-len * 0.8}, ${wid} ${-len * 0.25}, 0 0 Z`
}

interface RenderParams {
  palette: ColorPalette
  seed: number
}

function renderRose({ palette, seed }: RenderParams) {
  const rings = [
    { count: 8, len: 40, wid: 21, r: 0, rotate: seed % 20 },
    { count: 7, len: 30, wid: 17, r: 0, rotate: 18 + (seed % 13) },
    { count: 6, len: 20, wid: 12, r: 0, rotate: 36 + (seed % 11) },
    { count: 5, len: 12, wid: 8, r: 0, rotate: 54 + (seed % 9) },
  ]
  return (
    <g>
      {rings.map((ring, ri) =>
        Array.from({ length: ring.count }, (_, i) => {
          const angle = (360 / ring.count) * i + ring.rotate
          const fill = ri % 2 === 0 ? palette.main : ri === 0 ? palette.deep : palette.light
          return (
            <g key={`${ri}-${i}`} transform={`rotate(${angle})`}>
              <path d={petalPath(ring.len - ri * 2, ring.wid - ri * 2, 0.18)} fill={fill} stroke={palette.deep} strokeWidth={0.7} strokeOpacity={0.35} opacity={0.96} />
            </g>
          )
        }),
      )}
      <circle r={6} fill={palette.deep} opacity={0.75} />
      <path d="M -5 2 Q 2 -5 6 0 M -3 5 Q 4 -1 7 3" stroke={palette.light} strokeWidth={1.2} fill="none" opacity={0.8} strokeLinecap="round" />
    </g>
  )
}

function renderPeony({ palette, seed }: RenderParams) {
  const rings = [
    { count: 9, len: 44, wid: 24, rotate: seed % 18 },
    { count: 9, len: 34, wid: 20, rotate: 14 + (seed % 12) },
    { count: 7, len: 24, wid: 15, rotate: 28 + (seed % 10) },
    { count: 6, len: 15, wid: 10, rotate: 45 + (seed % 8) },
  ]
  return (
    <g>
      {rings.map((ring, ri) =>
        Array.from({ length: ring.count }, (_, i) => (
          <g key={`${ri}-${i}`} transform={`rotate(${(360 / ring.count) * i + ring.rotate})`}>
            <path d={petalPath(ring.len - ri * 3, ring.wid - ri * 2, 0.26, 0.06)} fill={ri % 2 ? palette.light : palette.main} stroke={palette.deep} strokeWidth={0.6} strokeOpacity={0.3} opacity={0.95} />
          </g>
        )),
      )}
      {Array.from({ length: 7 }, (_, i) => {
        const p = polar(5, i * 51 + seed)
        return <circle key={i} cx={p.x} cy={p.y} r={2.6} fill={palette.center} opacity={0.85} />
      })}
    </g>
  )
}

function renderTulip({ palette, seed }: RenderParams) {
  return (
    <g>
      {/* 外层三瓣 */}
      {[-42, 0, 42].map((a, i) => (
        <g key={i} transform={`rotate(${a + (seed % 8)})`}>
          <path d="M 0 28 C -22 10, -25 -26, -10 -44 Q 0 -52, 10 -44 C 25 -26, 22 10, 0 28 Z" fill={i === 1 ? palette.main : palette.light} stroke={palette.deep} strokeWidth={0.9} strokeOpacity={0.4} />
        </g>
      ))}
      {/* 内层两瓣 */}
      {[-20, 20].map((a, i) => (
        <g key={`in-${i}`} transform={`rotate(${a})`}>
          <path d="M 0 22 C -15 4, -17 -22, -6 -38 Q 0 -44, 6 -38 C 17 -22, 15 4, 0 22 Z" fill={palette.main} opacity={0.9} />
        </g>
      ))}
      <path d="M -4 -30 Q 0 -40 4 -30 Q 0 -36 -4 -30" fill={palette.deep} opacity={0.5} />
    </g>
  )
}

function renderLily({ palette, seed }: RenderParams) {
  return (
    <g>
      {Array.from({ length: 6 }, (_, i) => {
        const a = i * 60 + (seed % 10)
        return (
          <g key={i} transform={`rotate(${a})`}>
            <path d={petalPath(48, 15, 0.05)} fill={i % 2 ? palette.light : palette.main} stroke={palette.deep} strokeWidth={0.7} strokeOpacity={0.35} />
            <path d="M 0 -6 L 0 -40" stroke={palette.deep} strokeWidth={0.6} opacity={0.25} />
          </g>
        )
      })}
      {/* 花蕊 */}
      {Array.from({ length: 6 }, (_, i) => {
        const p = polar(13 + (i % 2) * 4, i * 60 + 15)
        return (
          <g key={`st-${i}`}>
            <line x1={0} y1={0} x2={p.x} y2={p.y} stroke={palette.center} strokeWidth={1.4} strokeLinecap="round" />
            <ellipse cx={p.x} cy={p.y} rx={3} ry={2} fill={palette.deep} transform={`rotate(${i * 60 + 15} ${p.x} ${p.y})`} />
          </g>
        )
      })}
      <circle r={5} fill={palette.center} opacity={0.5} />
    </g>
  )
}

function renderGerbera({ palette, seed }: RenderParams) {
  const outer = Array.from({ length: 18 }, (_, i) => (
    <g key={`o-${i}`} transform={`rotate(${(360 / 18) * i + (seed % 10)})`}>
      <path d={petalPath(42, 6.5, 0.02)} fill={i % 3 ? palette.main : palette.light} stroke={palette.deep} strokeWidth={0.5} strokeOpacity={0.3} />
    </g>
  ))
  const inner = Array.from({ length: 14 }, (_, i) => (
    <g key={`i-${i}`} transform={`rotate(${(360 / 14) * i + 12 + (seed % 7)})`}>
      <path d={petalPath(29, 5.5, 0.02)} fill={palette.light} opacity={0.9} />
    </g>
  ))
  return (
    <g>
      {outer}{inner}
      <circle r={14} fill={palette.center} opacity={0.9} />
      <circle r={11} fill={palette.deep} opacity={0.45} />
      {Array.from({ length: 22 }, (_, i) => {
        const p = polar(7 + (i % 3) * 2.5, i * 47)
        return <circle key={i} cx={p.x} cy={p.y} r={1.3} fill={palette.light} opacity={0.7} />
      })}
    </g>
  )
}

function renderHydrangea({ palette, seed }: RenderParams) {
  const centers = [
    { x: -26, y: -14, r: 19 }, { x: 24, y: -18, r: 18 }, { x: -4, y: -34, r: 18 },
    { x: 6, y: 6, r: 19 }, { x: -30, y: 20, r: 16 }, { x: 30, y: 18, r: 16 },
    { x: -2, y: 32, r: 15 },
  ]
  return (
    <g>
      {centers.map((c, ci) => (
        <g key={ci} transform={`translate(${c.x} ${c.y})`}>
          {Array.from({ length: 5 }, (_, i) => {
            const a = i * 72 + (seed + ci * 7) % 16
            return (
              <g key={i} transform={`rotate(${a}) translate(0 ${-c.r * 0.42})`}>
                {Array.from({ length: 4 }, (_, j) => (
                  <g key={j} transform={`rotate(${j * 90})`}>
                    <ellipse cx={0} cy={-5} rx={4.6} ry={6.4} fill={(ci + i + j) % 3 === 0 ? palette.light : palette.main} stroke={palette.deep} strokeWidth={0.4} strokeOpacity={0.3} />
                  </g>
                ))}
                <circle r={2.4} fill={palette.center} opacity={0.8} />
              </g>
            )
          })}
        </g>
      ))}
    </g>
  )
}

function renderSpray({ palette }: RenderParams) {
  const dots: { x: number; y: number; r: number }[] = []
  for (let b = 0; b < 7; b++) {
    const angle = -160 + b * 27
    const len = 26 + (b % 3) * 9
    const end = polar(len, angle)
    dots.push({ x: end.x, y: end.y, r: 3.6 })
    for (let d = 1; d <= 3; d++) {
      const t = d / 4
      const spread = (d % 2 ? 1 : -1) * (6 + d * 2)
      dots.push({ x: end.x * t + spread, y: end.y * t - 3, r: 2.8 })
    }
  }
  return (
    <g>
      {dots.map((d, i) => (
        <g key={i}>
          <circle cx={d.x} cy={d.y} r={d.r} fill={palette.light} stroke={palette.deep} strokeWidth={0.4} strokeOpacity={0.35} />
          <circle cx={d.x - 0.8} cy={d.y - 0.8} r={d.r * 0.35} fill="#fff" opacity={0.9} />
        </g>
      ))}
    </g>
  )
}

function renderDaisy({ palette, seed }: RenderParams) {
  return (
    <g>
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i} transform={`rotate(${(360 / 12) * i + (seed % 9)})`}>
          <ellipse cx={0} cy={-22} rx={5.2} ry={14} fill={palette.light} stroke={palette.deep} strokeWidth={0.5} strokeOpacity={0.3} />
        </g>
      ))}
      <circle r={11} fill="#E5BE62" />
      <circle r={8.5} fill="#D5A64E" opacity={0.75} />
      {Array.from({ length: 14 }, (_, i) => {
        const p = polar(6, i * 51)
        return <circle key={i} cx={p.x} cy={p.y} r={1.2} fill="#B98636" opacity={0.7} />
      })}
    </g>
  )
}

function renderWax({ palette, seed }: RenderParams) {
  const buds = [
    { x: -20, y: -26, s: 1 }, { x: 14, y: -32, s: 0.9 }, { x: 30, y: -8, s: 0.85 },
    { x: -32, y: 2, s: 0.8 }, { x: 4, y: -6, s: 1.05 }, { x: -12, y: 24, s: 0.85 },
    { x: 22, y: 22, s: 0.8 }, { x: -2, y: 38, s: 0.7 },
  ]
  return (
    <g>
      {buds.map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y}) scale(${b.s}) rotate(${(seed + i * 23) % 40 - 20})`}>
          {Array.from({ length: 5 }, (_, j) => (
            <g key={j} transform={`rotate(${j * 72})`}>
              <circle cx={0} cy={-6} r={5} fill={i % 2 ? palette.main : palette.light} stroke={palette.deep} strokeWidth={0.4} strokeOpacity={0.3} />
            </g>
          ))}
          <circle r={3} fill={palette.center} opacity={0.85} />
        </g>
      ))}
    </g>
  )
}

function renderStatice({ palette, seed }: RenderParams) {
  const clusters = [
    { x: -24, y: -22, s: 1 }, { x: 20, y: -26, s: 0.95 }, { x: 34, y: -2, s: 0.8 },
    { x: -34, y: 0, s: 0.85 }, { x: 2, y: -6, s: 1.1 }, { x: -14, y: 26, s: 0.85 }, { x: 24, y: 26, s: 0.8 },
  ]
  return (
    <g>
      {clusters.map((c, ci) => (
        <g key={ci} transform={`translate(${c.x} ${c.y}) scale(${c.s})`}>
          {Array.from({ length: 8 }, (_, i) => {
            const p = polar(8 + (i % 3) * 5, i * 45 + (seed + ci * 11) % 20)
            return (
              <g key={i} transform={`translate(${p.x} ${p.y})`}>
                {Array.from({ length: 4 }, (_, j) => (
                  <g key={j} transform={`rotate(${j * 90})`}>
                    <ellipse cx={0} cy={-3.4} rx={2.6} ry={4.2} fill={i % 2 ? palette.main : palette.light} opacity={0.95} />
                  </g>
                ))}
                <circle r={1.6} fill={palette.center} />
              </g>
            )
          })}
        </g>
      ))}
    </g>
  )
}

function renderEucalyptus({ seed }: RenderParams) {
  const leaves: { x: number; y: number; rot: number; s: number }[] = []
  for (let i = 0; i < 9; i++) {
    const t = i / 8
    const y = -44 + i * 11
    const side = i % 2 ? 1 : -1
    leaves.push({ x: side * (16 + Math.sin(t * Math.PI) * 10 + (seed % 5)), y, rot: side * (58 + (i % 3) * 9), s: 0.9 + (i % 3) * 0.12 })
  }
  return (
    <g>
      <path d="M 0 46 C -3 20, 3 -20, 0 -48" stroke={GREEN.dark} strokeWidth={2} fill="none" strokeLinecap="round" />
      {leaves.map((l, i) => (
        <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.rot}) scale(${l.s})`}>
          <path d={leafPath(22, 11)} fill={i % 3 ? GREEN.main : GREEN.light} stroke={GREEN.deep} strokeWidth={0.6} strokeOpacity={0.4} />
          <path d="M 0 -2 L 0 -19" stroke={GREEN.deep} strokeWidth={0.6} opacity={0.35} />
        </g>
      ))}
    </g>
  )
}

function renderBerry({ seed }: RenderParams) {
  const berries: { x: number; y: number; r: number }[] = []
  for (let i = 0; i < 16; i++) {
    const a = i * 2.4 + seed
    const r = 8 + (i % 4) * 7
    berries.push({ x: Math.cos(a) * r * 1.25, y: -12 + Math.sin(a) * r * 0.8, r: 4.5 + (i % 3) })
  }
  return (
    <g>
      <path d="M 0 46 C -2 18, 2 -10, 0 -30" stroke={GREEN.dark} strokeWidth={1.8} fill="none" />
      {berries.map((b, i) => (
        <g key={i}>
          {i % 3 === 0 && <line x1={0} y1={-12} x2={b.x} y2={b.y} stroke={GREEN.dark} strokeWidth={1} opacity={0.6} />}
          <circle cx={b.x} cy={b.y} r={b.r} fill={i % 2 ? '#A9B798' : '#93A582'} stroke={GREEN.deep} strokeWidth={0.6} strokeOpacity={0.5} />
          <circle cx={b.x - b.r * 0.3} cy={b.y - b.r * 0.3} r={b.r * 0.28} fill="#E6EDDF" opacity={0.55} />
        </g>
      ))}
    </g>
  )
}

function renderFern() {
  const leaflets = []
  for (let i = 0; i < 12; i++) {
    const t = i / 11
    const y = -46 + i * 8
    const len = 24 * Math.sin(Math.PI * (0.15 + t * 0.8))
    for (const side of [-1, 1]) {
      leaflets.push({ x: side * len * 0.52, y, rot: side * (62 + (i % 2) * 8), s: len / 24, side })
    }
  }
  return (
    <g>
      <path d="M 0 48 C -4 16, 4 -18, 0 -48" stroke={GREEN.dark} strokeWidth={1.6} fill="none" strokeLinecap="round" />
      {leaflets.map((l, i) => (
        <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.rot}) scale(${l.s})`}>
          <path d={leafPath(17, 4.4)} fill={i % 4 < 2 ? GREEN.main : GREEN.light} stroke={GREEN.deep} strokeWidth={0.5} strokeOpacity={0.4} />
        </g>
      ))}
    </g>
  )
}

export interface FlowerSVGProps {
  shape: FlowerDef['shape']
  color: ColorKey
  seed?: number
  size?: number
  className?: string
  style?: CSSProperties
}

export const FlowerSVG = memo(function FlowerSVG({ shape, color, seed = 0, size = 100, className, style }: FlowerSVGProps) {
  const palette = shape === 'eucalyptus' || shape === 'berry' || shape === 'fern'
    ? COLOR_GREEN
    : COLOR_PALETTES[color] ?? COLOR_PALETTES.pink
  const params: RenderParams = { palette, seed }
  let content: ReactNode
  switch (shape) {
    case 'rose': content = renderRose(params); break
    case 'peony': content = renderPeony(params); break
    case 'tulip': content = renderTulip(params); break
    case 'lily': content = renderLily(params); break
    case 'gerbera': content = renderGerbera(params); break
    case 'hydrangea': content = renderHydrangea(params); break
    case 'spray': content = renderSpray(params); break
    case 'daisy': content = renderDaisy(params); break
    case 'wax': content = renderWax(params); break
    case 'statice': content = renderStatice(params); break
    case 'eucalyptus': content = renderEucalyptus(params); break
    case 'berry': content = renderBerry(params); break
    case 'fern': content = renderFern(); break
    default: content = renderRose(params)
  }
  return (
    <svg viewBox="-56 -60 112 120" width={size} height={size} className={className} style={style} xmlns="http://www.w3.org/2000/svg">
      {content}
    </svg>
  )
})
