import type { DrinkDef } from '../types'

/** 手绘风格饮品杯，按 drink topping 变化呈现冰块 / 珍珠 / 奶泡 / 玫瑰 */
export function DrinkCup({ drink, size = 130 }: { drink: DrinkDef; size?: number }) {
  return (
    <svg viewBox="0 0 120 150" width={size} height={size * 1.25} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`cup-${drink.id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="45%" stopColor="#fff" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#735D4D" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      {/* 杯身 */}
      <path d="M 22 34 L 30 132 Q 60 142 90 132 L 98 34 Z" fill="#FBF6EE" stroke="#B8957A" strokeWidth={2} />
      {/* 液体 */}
      <path d={`M 25 52 L 32 130 Q 60 139 88 130 L 95 52 Z`} fill={drink.liquid} opacity={0.92} />
      <path d={`M 25 52 L 32 130 Q 60 139 88 130 L 95 52 Z`} fill={`url(#cup-${drink.id})`} />
      {/* 奶泡层 */}
      {drink.topping === 'foam' && (
        <>
          <path d="M 25 52 Q 60 62 95 52 L 94 40 Q 60 30 26 40 Z" fill={drink.foam} />
          <path d="M 30 44 Q 42 36 54 44 Q 66 36 78 44 Q 88 38 93 44" fill="none" stroke="#fff" strokeWidth={1.5} opacity={0.6} />
        </>
      )}
      {(drink.topping === 'ice' || drink.id === 'strawberry-matcha') && (
        <>
          <path d="M 25 52 Q 60 62 95 52 L 94 42 Q 60 32 26 42 Z" fill={drink.foam} opacity={0.95} />
          {[[40, 66], [62, 74], [78, 62]].map(([x, y], i) => (
            <g key={i} transform={`rotate(${i * 18} ${x} ${y})`}>
              <rect x={x - 9} y={y - 8} width="18" height="16" rx="3" fill="#fff" opacity={0.35} stroke="#fff" strokeWidth={1} strokeOpacity={0.6} />
            </g>
          ))}
        </>
      )}
      {/* 珍珠 */}
      {drink.topping === 'pearl' && Array.from({ length: 9 }, (_, i) => (
        <circle key={i} cx={38 + (i % 3) * 20 + (i > 5 ? 6 : 0)} cy={116 - Math.floor(i / 3) * 9} r="5.5" fill="#5B4030" opacity={0.85} />
      ))}
      {/* 玫瑰花瓣 */}
      {drink.topping === 'rose' && (
        <g transform="translate(60 46)">
          <path d="M 0 0 Q -14 -10 -6 -18 Q 0 -22 6 -16 Q 14 -10 0 0 Z" fill="#DDAFAF" />
          <path d="M 0 0 Q -8 -6 -3 -13 Q 0 -16 4 -12 Q 9 -6 0 0 Z" fill="#C98F91" />
        </g>
      )}
      {/* 杯盖 / 杯口 */}
      <ellipse cx="60" cy="34" rx="38" ry="8" fill="#F5EFE6" stroke="#B8957A" strokeWidth={2} />
      <ellipse cx="60" cy="34" rx="32" ry="5" fill={drink.liquid} opacity={0.55} />
      {/* 吸管 */}
      {drink.topping !== 'foam' && <path d="M 70 32 L 82 -2" stroke="#DDAFAF" strokeWidth="5" strokeLinecap="round" />}
      {/* 高光 */}
      <path d="M 32 60 L 38 122" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity={0.4} />
      {/* 杯垫 */}
      <ellipse cx="60" cy="140" rx="40" ry="7" fill="#DCC8B4" opacity={0.5} />
    </svg>
  )
}
