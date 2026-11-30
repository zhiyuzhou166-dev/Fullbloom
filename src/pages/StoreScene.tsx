import { useState } from 'react'
import { motion } from 'framer-motion'
import { Coffee, Flower2, ArrowRight } from 'lucide-react'
import { useExperience } from '../context/ExperienceContext'
import { StoreIllustration } from '../components/StoreIllustration'

export function StoreScene() {
  const { state, goTo } = useExperience()
  const [hint, setHint] = useState('')

  const toCoffee = () => { setHint(''); goTo('coffee') }
  const toFlowers = () => {
    if (!state.selectedDrink) {
      setHint('先去左边的咖啡吧台选一杯饮品吧。')
      return
    }
    if (!state.selectedSeat) {
      setHint('请先挑选一个插花座位。')
      goTo('seat')
      return
    }
    setHint('')
    goTo('flowers')
  }

  return (
    <div className="paper-bg grain min-h-screen pt-16">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="eyebrow">STEP 01 · THE STUDIO</p>
          <h1 className="font-display mt-3 text-4xl text-coffee sm:text-5xl">Welcome to FULLBLOOM</h1>
          <p className="mt-3 text-sm leading-relaxed text-coffee/70">
            欢迎来到我们的小工作室。左边是咖啡吧台，右边是花艺区。<br className="hidden sm:block" />
            WELCOME TO FULLBLOOM. LET&apos;S START WITH A DRINK.
          </p>
        </motion.div>

        {/* 可点击的店铺空间 */}
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}
          className="relative mt-8 overflow-hidden rounded-[26px] border border-coffee/10 bg-[#F3EADA] shadow-soft">
          <StoreIllustration className="block w-full" />

          {/* 咖啡吧台热区 */}
          <button onClick={toCoffee} aria-label="进入咖啡吧台"
            className="group absolute left-[2%] top-[42%] h-[48%] w-[38%] rounded-2xl transition-colors hover:bg-rose/10 focus:outline-none focus:ring-2 focus:ring-rose/50">
            <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-cream/95 px-4 py-2 text-[11px] tracking-[0.12em] text-coffee shadow-card transition-transform group-hover:-translate-y-1">
              <Coffee size={14} /> 咖啡吧台 COFFEE BAR <ArrowRight size={13} />
            </span>
            <span className="absolute left-[16%] top-[24%] h-3 w-3 animate-ping rounded-full bg-rose/70" />
            <span className="absolute left-[16%] top-[24%] h-3 w-3 rounded-full bg-rose" />
          </button>

          {/* 花艺区热区 */}
          <button onClick={toFlowers} aria-label="进入花艺工作室"
            className="group absolute right-[2%] top-[42%] h-[48%] w-[38%] rounded-2xl transition-colors hover:bg-sage/10 focus:outline-none focus:ring-2 focus:ring-sage/50">
            <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-cream/95 px-4 py-2 text-[11px] tracking-[0.12em] text-coffee shadow-card transition-transform group-hover:-translate-y-1">
              <Flower2 size={14} /> 花艺工作室 FLOWER STUDIO <ArrowRight size={13} />
            </span>
            <span className="absolute right-[16%] top-[24%] h-3 w-3 animate-ping rounded-full bg-sage/70" />
            <span className="absolute right-[16%] top-[24%] h-3 w-3 rounded-full bg-sage" />
          </button>
        </motion.div>

        {hint && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            className="mt-5 flex items-center justify-center gap-2 text-sm text-coffee">
            <span className="h-1.5 w-1.5 rounded-full bg-rose" />{hint}
          </motion.div>
        )}

        <div className="mt-8 flex flex-col items-center gap-3">
          <button onClick={toCoffee} className="btn-primary px-10">
            先选一杯饮品 <ArrowRight size={15} />
          </button>
          <p className="text-[11px] tracking-[0.14em] text-milk">LET&apos;S START WITH A DRINK.</p>
        </div>
      </div>
    </div>
  )
}
