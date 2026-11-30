import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useExperience } from '../context/ExperienceContext'
import { SEATS, getSeat } from '../data/studio'
import type { SeatDef } from '../types'
import { BackButton, NextButton, PageHeading } from '../components/UI'

function SeatScene({ scene }: { scene: SeatDef['scene'] }) {
  const bg: Record<SeatDef['scene'], string> = { window: '#F3EFE3', garden: '#ECF0E6', center: '#F5EFE6', corner: '#F0E7DC' }
  return (
    <svg viewBox="0 0 200 140" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="140" fill={bg[scene]} />
      {scene === 'window' && (
        <>
          <path d="M 20 12 L 20 88 Q 70 -8 120 88 L 120 12 Z" fill="#E6F0E8" stroke="#B8957A" strokeWidth={2} />
          <path d="M 70 8 L 70 88 M 20 52 L 120 52" stroke="#B8957A" strokeWidth={1.5} opacity={0.7} />
          <circle cx="92" cy="38" r="10" fill="#F7E8C2" />
        </>
      )}
      {scene === 'garden' && (
        <>
          {[18, 42, 160, 184].map((x, i) => (
            <g key={x} transform={`translate(${x} 96)`}>
              <path d={`M 0 0 Q ${i % 2 ? 14 : -14} -40 ${i % 2 ? 6 : -6} -70`} stroke="#7E8E71" strokeWidth={2} fill="none" />
              {[[0, -28], [8, -46], [-6, -56], [4, -66]].map(([dx, dy], j) => (
                <ellipse key={j} cx={dx} cy={dy} rx={10} ry={5} fill={j % 2 ? '#AAB5A0' : '#9DAE8C'} transform={`rotate(${j % 2 ? 30 : -30} ${dx} ${dy})`} />
              ))}
            </g>
          ))}
          <circle cx="100" cy="34" r="14" fill="#F7E8C2" opacity={0.7} />
        </>
      )}
      {scene === 'center' && (
        <>
          <rect x="24" y="20" width="152" height="42" rx="3" fill="#FBF6EE" stroke="#B8957A" strokeWidth={1.5} />
          <path d="M 40 36 L 160 36 M 40 48 L 130 48" stroke="#DCC8B4" strokeWidth={2} strokeLinecap="round" />
        </>
      )}
      {scene === 'corner' && (
        <>
          <line x1="150" y1="0" x2="150" y2="46" stroke="#735D4D" strokeWidth={1.5} />
          <path d="M 132 62 Q 150 38 168 62 Z" fill="#E8D6BE" stroke="#B8957A" strokeWidth={1.5} />
          <ellipse cx="150" cy="76" rx="35" ry="14" fill="#F7E8C2" opacity={0.35} />
          <rect x="16" y="24" width="34" height="52" rx="2" fill="#FBF6EE" stroke="#B8957A" strokeWidth={1.5} />
        </>
      )}
      {/* 桌子与花瓶 */}
      <path d="M 46 96 L 154 96 L 164 112 L 36 112 Z" fill="#DCC8B4" stroke="#735D4D" strokeWidth={2} />
      <rect x="52" y="112" width="6" height="20" fill="#B8957A" />
      <rect x="142" y="112" width="6" height="20" fill="#B8957A" />
      <path d="M 92 96 L 94 78 L 106 78 L 108 96 Z" fill="#C3CCB6" stroke="#735D4D" strokeWidth={1.5} />
      <g transform="translate(100 66)">
        <circle cx="-7" cy="-6" r="7" fill="#DDAFAF" /><circle cx="6" cy="-10" r="8" fill="#E3A7B0" /><circle cx="2" cy="2" r="6" fill="#F6D3D8" />
        <path d="M 0 0 L -10 -18 M 0 0 L 12 -20" stroke="#7E8E71" strokeWidth={1.5} />
      </g>
      {/* 椅子 */}
      <path d="M 74 130 L 70 112 M 126 130 L 130 112 M 70 112 Q 58 104 62 92 Q 72 88 78 100 L 76 112 M 130 112 Q 142 104 138 92 Q 128 88 122 100 L 124 112" fill="#F3EADA" stroke="#735D4D" strokeWidth={1.8} strokeLinejoin="round" />
    </svg>
  )
}

export function SeatSelection() {
  const { state, setSeat, prev, next } = useExperience()
  const selected = getSeat(state.selectedSeat)

  return (
    <div className="paper-bg grain min-h-screen pt-16">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <PageHeading eyebrow="STEP 03 · PICK YOUR SEAT" title="Pick Your Seat" titleCn="选择插花座位"
          desc="找一个喜欢的位置坐下。每个座位都有属于自己的光线和氛围。"
          right={<BackButton onClick={prev} />} />

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {SEATS.map((seat, i) => {
            const active = state.selectedSeat === seat.id
            return (
              <motion.button key={seat.id} onClick={() => setSeat(seat.id)}
                initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                className={`group flex flex-col overflow-hidden rounded-2xl border text-left transition-all duration-300 sm:flex-row ${
                  active ? 'border-rose shadow-card' : 'border-coffee/10 bg-[#FBF7F0] hover:-translate-y-1 hover:shadow-card'
                }`}>
                <div className="h-40 w-full shrink-0 overflow-hidden sm:h-auto sm:w-48">
                  <SeatScene scene={seat.scene} />
                </div>
                <div className="relative flex-1 p-5">
                  {active && <span className="absolute right-4 top-4 flex h-5 w-5 items-center justify-center rounded-full bg-rose text-white"><Check size={12} /></span>}
                  <p className="font-display text-2xl text-coffee">{seat.nameEn}</p>
                  <p className="mt-1 text-xs tracking-[0.2em] text-milk">{seat.nameCn}</p>
                  <p className="mt-3 text-[13px] leading-relaxed text-coffee/65">{seat.desc}</p>
                </div>
              </motion.button>
            )
          })}
        </div>

        <div className="mt-12 flex flex-col items-end gap-4 border-t border-coffee/10 pt-7">
          <div className="mr-auto text-sm text-coffee/70">{selected ? <>已选座位：<span className="font-medium text-coffee">{selected.nameEn} · {selected.nameCn}</span></> : '请选择一个座位'}</div>
          <NextButton onClick={next} disabled={!selected} label="TAKE MY SEAT" hint={!selected ? '选择后可继续' : undefined} />
        </div>
      </div>
    </div>
  )
}
