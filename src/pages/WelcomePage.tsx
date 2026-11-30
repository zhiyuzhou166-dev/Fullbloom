import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { useExperience } from '../context/ExperienceContext'
import { StoreIllustration } from '../components/StoreIllustration'

export function WelcomePage() {
  const { goTo } = useExperience()

  return (
    <div className="paper-bg grain relative min-h-screen overflow-hidden">
      {/* 顶部品牌栏 */}
      <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
        className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-7 sm:px-10">
        <span className="font-display text-xl tracking-[0.32em] text-coffee">FULLBLOOM</span>
        <span className="hidden text-[10px] tracking-[0.3em] text-milk sm:block">EST. 2026 · A LITTLE SPACE TO BLOOM</span>
      </motion.header>

      {/* 主视觉 */}
      <main className="relative z-10 mx-auto -mt-2 max-w-6xl px-6 pb-16 sm:px-10">
        <div className="text-center">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.8 }}
            className="eyebrow mb-5">COFFEE &amp; FLOWER STUDIO</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 1 }}
            className="font-display text-[clamp(3.6rem,12vw,9rem)] leading-[0.92] tracking-[0.06em] text-coffee">
            FULLBLOOM
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.9 }}
            className="mt-5 font-display text-xl italic tracking-wide text-milk sm:text-2xl">
            A little space to bloom.
          </motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65, duration: 0.9 }}
            className="mx-auto mt-3 max-w-md text-[11px] leading-relaxed tracking-[0.16em] text-coffee/60">
            SIP SLOWLY. PICK FLOWERS. MAKE SOMETHING BEAUTIFUL.
          </motion.p>
        </div>

        {/* 店铺空间插画 */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 1.1 }}
          className="relative mx-auto mt-10 max-w-5xl">
          <div className="overflow-hidden rounded-[28px] border border-coffee/10 bg-[#F3EADA] shadow-soft">
            <StoreIllustration className="block w-full" />
          </div>
          <div className="pointer-events-none absolute -bottom-6 left-1/2 h-16 w-2/3 -translate-x-1/2 rounded-[100%] bg-coffee/10 blur-2xl" />
        </motion.div>

        {/* 进入按钮 */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.8 }}
          className="mt-14 flex flex-col items-center gap-4">
          <button onClick={() => goTo('store')} className="btn-primary group px-10 py-4 text-[12px]">
            ENTER FULLBLOOM
            <ArrowDown size={15} className="transition-transform group-hover:translate-y-1" />
          </button>
          <p className="text-[11px] tracking-[0.14em] text-milk">推开店门，开始一段温柔的花艺时光</p>
        </motion.div>
      </main>

      <footer className="relative z-10 border-t border-coffee/10 py-5 text-center text-[10px] tracking-[0.25em] text-milk/70">
        FULLBLOOM · COFFEE &amp; FLOWER STUDIO · A LITTLE SPACE TO BLOOM
      </footer>
    </div>
  )
}
