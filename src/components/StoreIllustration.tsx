import type { CSSProperties } from 'react'
import { FlowerSVG } from './FlowerSVG'
import type { ColorKey, FlowerDef } from '../types'

interface TinyFlowerProps { shape: FlowerDef['shape']; color: ColorKey; x: number; y: number; s: number; rot?: number }
function TinyFlower({ shape, color, x, y, s, rot = 0 }: TinyFlowerProps) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <FlowerSVG shape={shape} color={color} seed={x + y} size={s} />
    </g>
  )
}

function HangingLamp({ x, y, drop = 0 }: { x: number; y: number; drop?: number }) {
  return (
    <g>
      <line x1={x} y1={0} x2={x} y2={y + drop} stroke="#735D4D" strokeWidth={2} opacity={0.55} />
      <path d={`M ${x - 26} ${y + drop + 18} Q ${x} ${y + drop - 10}, ${x + 26} ${y + drop + 18} Z`} fill="#E8D6BE" stroke="#B8957A" strokeWidth={1.5} />
      <ellipse cx={x} cy={y + drop + 18} rx={26} ry={6} fill="#F7E5C8" />
      <ellipse cx={x} cy={y + drop + 30} rx={70} ry={26} fill="#F5E8C9" opacity={0.28} />
    </g>
  )
}

function Chairs() {
  return (
    <g stroke="#735D4D" strokeWidth={2.5} fill="#C9A884" strokeLinecap="round">
      {/* 椅子 1 */}
      <g transform="translate(700 400)">
        <path d="M 0 60 L -6 12 Q -30 0 -26 -26" fill="none" />
        <path d="M -30 -30 Q -8 -38 8 -22 L 2 4 Q -18 0 -30 -30 Z" fill="#DCC8B4" />
        <path d="M -6 12 L 26 8 M -6 12 L -22 34 M 26 8 L 24 60" fill="none" />
      </g>
      {/* 椅子 2 */}
      <g transform="translate(980 405)">
        <path d="M 0 60 L 6 12 Q 30 0 26 -26" fill="none" />
        <path d="M 30 -30 Q 8 -38 -8 -22 L -2 4 Q 18 0 30 -30 Z" fill="#DCC8B4" />
        <path d="M 6 12 L -26 8 M 6 12 L 22 34 M -26 8 L -24 60" fill="none" />
      </g>
    </g>
  )
}

/** 完整店铺空间插画：左咖啡吧台 · 右花艺工作室 */
export function StoreIllustration({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 1200 640" width="100%" height="100%" className={className} style={style} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="fb-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F7F1E8" /><stop offset="100%" stopColor="#EDE2D3" />
        </linearGradient>
        <linearGradient id="fb-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DCC8B4" /><stop offset="100%" stopColor="#CDB393" />
        </linearGradient>
        <linearGradient id="fb-window" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E8F0E6" /><stop offset="100%" stopColor="#F5EFE6" />
        </linearGradient>
        <radialGradient id="fb-warm"><stop offset="0%" stopColor="#F6E3BE" stopOpacity="0.8" /><stop offset="100%" stopColor="#F6E3BE" stopOpacity="0" /></radialGradient>
      </defs>

      {/* 墙面与地面 */}
      <rect width="1200" height="470" fill="url(#fb-wall)" />
      <rect y="470" width="1200" height="170" fill="url(#fb-floor)" />
      <path d="M 0 470 L 1200 470 M 120 640 L 60 470 M 400 640 L 380 470 M 800 640 L 820 470 M 1080 640 L 1140 470" stroke="#B8957A" strokeWidth={1} opacity={0.25} />
      <rect y="452" width="1200" height="22" fill="#C9A884" opacity={0.5} />

      {/* 拱形窗 */}
      <g>
        <path d="M 60 250 L 60 130 Q 160 20 260 130 L 260 250 Z" fill="url(#fb-window)" stroke="#B8957A" strokeWidth={3} />
        <path d="M 160 62 L 160 250 M 60 180 L 260 180" stroke="#B8957A" strokeWidth={2} opacity={0.75} />
        <circle cx="210" cy="120" r="18" fill="#F5E8C9" opacity={0.85} />
        <path d="M 70 240 Q 110 200 150 240 Q 190 210 250 240 Z" fill="#AAB5A0" opacity={0.45} />
      </g>
      <g>
        <path d="M 940 250 L 940 130 Q 1040 20 1140 130 L 1140 250 Z" fill="url(#fb-window)" stroke="#B8957A" strokeWidth={3} />
        <path d="M 1040 62 L 1040 250 M 940 180 L 1140 180" stroke="#B8957A" strokeWidth={2} opacity={0.75} />
        <path d="M 950 240 Q 990 205 1030 240 Q 1080 212 1130 240 Z" fill="#AAB5A0" opacity={0.4} />
      </g>

      {/* 墙上搁板与杯子 */}
      <g>
        <rect x="320" y="150" width="270" height="9" rx={2} fill="#B8957A" />
        <rect x="320" y="250" width="270" height="9" rx={2} fill="#B8957A" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i} transform={`translate(${340 + i * 42} 150)`}>
            <path d="M 0 -4 L 3 24 Q 12 28 21 24 L 24 -4 Z" fill={i % 2 ? '#F5EFE6' : '#DDAFAF'} stroke="#B8957A" strokeWidth={1} />
            <ellipse cx="12" cy="-4" rx="12" ry="3" fill="#fff" opacity={0.6} />
          </g>
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={`jar-${i}`} transform={`translate(${345 + i * 52} 250)`}>
            <rect x="0" y="-38" width="30" height="38" rx="5" fill={['#E8DCC8', '#DDAFAF', '#C7D0BE', '#DCC8B4', '#E8DCC8'][i]} stroke="#B8957A" strokeWidth={1} />
            <rect x="-2" y="-42" width="34" height="6" rx="2" fill="#735D4D" opacity={0.7} />
          </g>
        ))}
      </g>

      {/* 挂画 */}
      <g transform="translate(626 108)">
        <rect x="0" y="0" width="100" height="86" rx="3" fill="#FBF6EE" stroke="#B8957A" strokeWidth={3} />
        <path d="M 18 62 Q 36 30 50 56 Q 66 26 84 60" stroke="#AAB5A0" strokeWidth={2} fill="none" />
        <circle cx="50" cy="36" r="7" fill="#DDAFAF" opacity={0.8} />
      </g>
      <g transform="translate(742 118)">
        <rect x="0" y="0" width="72" height="66" rx="3" fill="#FBF6EE" stroke="#B8957A" strokeWidth={3} />
        <text x="36" y="42" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="28" fontStyle="italic" fill="#735D4D">bloom</text>
      </g>

      {/* 吊灯 */}
      <HangingLamp x={380} y={40} />
      <HangingLamp x={830} y={18} />
      <HangingLamp x={1020} y={60} />

      {/* 暖光 */}
      <ellipse cx="360" cy="360" rx="230" ry="160" fill="url(#fb-warm)" />
      <ellipse cx="860" cy="360" rx="260" ry="170" fill="url(#fb-warm)" />

      {/* ── 左侧：咖啡吧台 ── */}
      <g>
        {/* 吧台台面 */}
        <rect x="40" y="392" width="440" height="20" rx="5" fill="#C9A884" stroke="#735D4D" strokeWidth={2} />
        <rect x="52" y="412" width="416" height="118" fill="#B8957A" />
        {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={52 + i * 69} y1="412" x2={52 + i * 69} y2="530" stroke="#9C7A60" strokeWidth={1.5} />)}
        <rect x="52" y="412" width="416" height="8" fill="#A58267" opacity={0.5} />

        {/* 咖啡机 */}
        <g transform="translate(90 268)">
          <rect x="0" y="46" width="152" height="80" rx="10" fill="#AAB5A0" stroke="#735D4D" strokeWidth={2.5} />
          <rect x="12" y="58" width="58" height="36" rx="4" fill="#EDE4D5" stroke="#735D4D" strokeWidth={1.5} />
          <circle cx="98" cy="70" r="10" fill="#F5EFE6" stroke="#735D4D" strokeWidth={1.5} />
          <circle cx="126" cy="70" r="10" fill="#F5EFE6" stroke="#735D4D" strokeWidth={1.5} />
          <rect x="40" y="94" width="72" height="12" rx="3" fill="#735D4D" />
          <rect x="58" y="106" width="10" height="20" fill="#735D4D" />
          <rect x="84" y="106" width="10" height="20" fill="#735D4D" />
          <path d="M 62 126 L 68 144 M 89 126 L 83 144" stroke="#735D4D" strokeWidth={2} />
          {/* 蒸汽 */}
          <path d="M 68 140 Q 60 126 68 112 M 83 140 Q 91 126 83 112" stroke="#F5EFE6" strokeWidth={2} fill="none" opacity={0.75} />
          <rect x="0" y="38" width="152" height="10" rx={3} fill="#C3CCB6" />
        </g>

        {/* 杯具与饮品展示 */}
        <g transform="translate(278 336)">
          <path d="M 0 0 L 5 54 Q 22 60 40 54 L 45 0 Z" fill="#F5EFE6" stroke="#B8957A" strokeWidth={1.5} />
          <ellipse cx="22" cy="0" rx="22" ry="5" fill="#E8DCC8" stroke="#B8957A" strokeWidth={1} />
          <path d="M 45 12 Q 62 12 60 28 Q 58 42 42 40" fill="none" stroke="#B8957A" strokeWidth={3} />
        </g>
        <g transform="translate(344 344)">
          <path d="M 0 0 L 4 46 Q 18 52 34 46 L 38 0 Z" fill="#DDAFAF" stroke="#B8957A" strokeWidth={1.5} />
          <ellipse cx="19" cy="0" rx="19" ry="4" fill="#F5EFE6" stroke="#B8957A" strokeWidth={1} />
        </g>
        <g transform="translate(404 330)">
          <rect x="0" y="0" width="42" height="62" rx="5" fill="#EDE4D5" stroke="#B8957A" strokeWidth={1.5} />
          <rect x="4" y="18" width="34" height="40" rx="3" fill="#B8957A" opacity={0.6} />
          <ellipse cx="21" cy="0" rx="21" ry="4" fill="#F5EFE6" stroke="#B8957A" strokeWidth={1} />
        </g>

        {/* 菜单立牌 */}
        <g transform="translate(150 300) rotate(-4)">
          <rect x="0" y="0" width="70" height="72" rx="4" fill="#FBF6EE" stroke="#735D4D" strokeWidth={2} />
          <text x="35" y="26" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="17" fill="#735D4D">MENU</text>
          <line x1="14" y1="36" x2="56" y2="36" stroke="#B8957A" strokeWidth={1} />
          <line x1="14" y1="46" x2="48" y2="46" stroke="#B8957A" strokeWidth={1} opacity={0.6} />
          <line x1="14" y1="56" x2="52" y2="56" stroke="#B8957A" strokeWidth={1} opacity={0.6} />
        </g>
      </g>

      {/* ── 右侧：花艺工作室 ── */}
      <g>
        {/* 长条插花桌 */}
        <path d="M 620 452 L 1160 452 L 1210 530 L 588 530 Z" fill="#DCC8B4" stroke="#735D4D" strokeWidth={2.5} />
        <path d="M 620 452 L 1160 452 L 1150 470 L 630 470 Z" fill="#E8D6BE" opacity={0.75} />
        {[700, 860, 1020].map((x) => <line key={x} x1={x} y1="470" x2={x - 10} y2="526" stroke="#B8957A" strokeWidth={1} opacity={0.5} />)}
        <rect x="640" y="530" width="18" height="70" fill="#B8957A" />
        <rect x="1120" y="530" width="18" height="70" fill="#B8957A" />

        <Chairs />

        {/* 桌面花桶与花材 */}
        <g transform="translate(666 372)">
          <path d="M 0 0 L 6 78 L 54 78 L 60 0 Z" fill="#C3CCB6" stroke="#735D4D" strokeWidth={2} />
          <ellipse cx="30" cy="0" rx="30" ry="8" fill="#AAB5A0" stroke="#735D4D" strokeWidth={1.5} />
          <TinyFlower shape="rose" color="pink" x={4} y={-46} s={62} rot={-12} />
          <TinyFlower shape="peony" color="white" x={34} y={-58} s={68} rot={8} />
          <TinyFlower shape="eucalyptus" color="white" x={52} y={-38} s={60} rot={18} />
          <TinyFlower shape="rose" color="pink" x={20} y={-30} s={56} rot={-6} />
        </g>
        <g transform="translate(794 386)">
          <path d="M 0 0 L 5 64 L 48 64 L 53 0 Z" fill="#E8DCC8" stroke="#735D4D" strokeWidth={2} />
          <ellipse cx="26" cy="0" rx="26" ry="7" fill="#DCC8B4" stroke="#735D4D" strokeWidth={1.5} />
          <TinyFlower shape="tulip" color="yellow" x={2} y={-38} s={54} rot={-14} />
          <TinyFlower shape="tulip" color="purple" x={26} y={-48} s={58} rot={6} />
          <TinyFlower shape="tulip" color="pink" x={44} y={-34} s={50} rot={16} />
        </g>
        <g transform="translate(900 390)">
          <path d="M 0 0 L 4 60 L 44 60 L 48 0 Z" fill="#DDAFAF" stroke="#735D4D" strokeWidth={2} />
          <ellipse cx="24" cy="0" rx="24" ry="6" fill="#C98F91" stroke="#735D4D" strokeWidth={1.5} />
          <TinyFlower shape="hydrangea" color="purple" x={0} y={-40} s={52} rot={-8} />
          <TinyFlower shape="gerbera" color="orange" x={30} y={-34} s={50} rot={12} />
        </g>

        {/* 桌面工具：剪刀、包装纸卷、丝带 */}
        <g transform="translate(1050 424)">
          <circle cx="0" cy="30" r="10" fill="none" stroke="#735D4D" strokeWidth={3} />
          <circle cx="24" cy="30" r="10" fill="none" stroke="#735D4D" strokeWidth={3} />
          <path d="M 7 22 L 38 50 M 17 50 L 48 22" stroke="#735D4D" strokeWidth={3} strokeLinecap="round" />
        </g>
        <g transform="translate(1000 392)">
          <rect x="0" y="0" width="48" height="60" rx="3" fill="#F6E3E2" stroke="#DDAFAF" strokeWidth={1.5} />
          <path d="M 12 0 L 12 60 M 24 0 L 24 60 M 36 0 L 36 60" stroke="#DDAFAF" strokeWidth={1} opacity={0.7} />
        </g>
        <g transform="translate(1096 398)">
          <circle cx="0" cy="0" r="18" fill="#DDAFAF" stroke="#735D4D" strokeWidth={2} />
          <circle cx="0" cy="0" r="6" fill="#F5EFE6" />
          <path d="M 8 14 Q 30 40 18 62" stroke="#DDAFAF" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>

        {/* 桌上的包装纸卷 */}
        <g transform="translate(766 418)">
          <rect x="0" y="0" width="90" height="34" rx="6" fill="#EDE0C8" stroke="#B8957A" strokeWidth={1.5} />
          <ellipse cx="0" cy="17" rx="8" ry="17" fill="#DCC8B4" stroke="#B8957A" strokeWidth={1} />
          <path d="M 18 6 L 18 28 M 36 6 L 36 28 M 54 6 L 54 28 M 72 6 L 72 28" stroke="#DDAFAF" strokeWidth={1} opacity={0.5} />
        </g>

        {/* 花艺区标识 */}
        <g transform="translate(1010 288)">
          <text x="0" y="0" fontFamily="Cormorant Garamond, serif" fontSize="26" fontStyle="italic" fill="#735D4D" opacity={0.85}>Flower Studio</text>
          <line x1="0" y1="12" x2="150" y2="12" stroke="#B8957A" strokeWidth={1} opacity={0.6} />
        </g>
        <g transform="translate(120 288)">
          <text x="0" y="0" fontFamily="Cormorant Garamond, serif" fontSize="26" fontStyle="italic" fill="#735D4D" opacity={0.85}>Coffee Bar</text>
          <line x1="0" y1="12" x2="120" y2="12" stroke="#B8957A" strokeWidth={1} opacity={0.6} />
        </g>
      </g>

      {/* 悬挂绿植 */}
      <g transform="translate(570 20)">
        <line x1="0" y1="0" x2="0" y2="46" stroke="#735D4D" strokeWidth={1.5} opacity={0.6} />
        <path d="M -22 46 Q 0 34 22 46 L 14 78 Q 0 86 -14 78 Z" fill="#C9A884" stroke="#735D4D" strokeWidth={1.5} />
        <path d="M 0 46 Q -34 66 -28 116 M 0 46 Q 34 66 28 116 M 0 46 L 0 130" stroke="#7E8E71" strokeWidth={2} fill="none" />
        {[[-26, 74], [-30, 96], [26, 78], [28, 100], [0, 92], [-2, 116]].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx={8} ry={4} fill={i % 2 ? '#AAB5A0' : '#9DAE8C'} transform={`rotate(${i % 2 ? 28 : -28} ${x} ${y})`} />
        ))}
      </g>

      {/* 前景地面花桶 */}
      <g transform="translate(110 528)">
        <path d="M 0 0 L 8 72 L 74 72 L 82 0 Z" fill="#C3CCB6" stroke="#735D4D" strokeWidth={2.5} />
        <ellipse cx="41" cy="0" rx="41" ry="10" fill="#AAB5A0" stroke="#735D4D" strokeWidth={2} />
        <TinyFlower shape="rose" color="pink" x={8} y={-56} s={80} rot={-10} />
        <TinyFlower shape="peony" color="white" x={46} y={-66} s={84} rot={8} />
        <TinyFlower shape="fern" color="white" x={70} y={-48} s={72} rot={22} />
      </g>
    </svg>
  )
}
