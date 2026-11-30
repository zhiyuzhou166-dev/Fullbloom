import { useExperience } from '../context/ExperienceContext'
import type { Step } from '../types'

const ITEMS: { key: string; cn: string; en: string }[] = [
  { key: 'welcome', cn: '欢迎', en: 'Welcome' },
  { key: 'coffee', cn: '饮品', en: 'Coffee' },
  { key: 'seat', cn: '座位', en: 'Seat' },
  { key: 'flowers', cn: '花材', en: 'Flowers' },
  { key: 'bouquet', cn: '花束', en: 'Bouquet' },
  { key: 'wrapping', cn: '包装', en: 'Wrapping' },
  { key: 'card', cn: '贺卡', en: 'Card' },
  { key: 'creation', cn: '作品', en: 'Creation' },
]

const stepIndex: Record<Step, number> = {
  welcome: 0, store: 0, coffee: 1, seat: 2, flowers: 3, wrapping: 5, card: 6, creation: 7,
}

export function ProgressIndicator() {
  const { state } = useExperience()
  const current = stepIndex[state.currentStep] ?? 0
  const hide = state.currentStep === 'welcome' || state.currentStep === 'creation'

  if (hide) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-40 bg-cream/85 backdrop-blur-md border-b border-coffee/10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-center justify-between gap-1 py-3">
          {ITEMS.map((item, i) => {
            const done = i < current
            const active = i === current || (item.key === 'bouquet' && state.currentStep === 'flowers')
            return (
              <div key={item.key} className="flex min-w-0 flex-1 flex-col items-center gap-1">
                <div className={`h-[3px] w-full rounded-full transition-colors duration-500 ${done || active ? 'bg-rose' : 'bg-oat/60'}`} />
                <span className={`truncate text-[8px] tracking-[0.12em] sm:text-[9px] ${active ? 'font-semibold text-coffee' : done ? 'text-milk' : 'text-milk/45'}`}>
                  <span className="hidden sm:inline">{String(i + 1).padStart(2, '0')} </span>{item.cn}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
