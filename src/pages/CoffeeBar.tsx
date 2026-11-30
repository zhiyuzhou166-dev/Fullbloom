import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useExperience } from '../context/ExperienceContext'
import { DRINKS, getDrink } from '../data/drinks'
import { DrinkCup } from '../components/DrinkCup'
import { BackButton, NextButton, PageHeading } from '../components/UI'

const GROUPS = ['COFFEE', 'MILK TEA', 'SIGNATURE'] as const

export function CoffeeBar() {
  const { state, setDrink, prev, next } = useExperience()
  const selected = getDrink(state.selectedDrink)

  return (
    <div className="paper-bg grain min-h-screen pt-16">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <PageHeading eyebrow="STEP 02 · COFFEE BAR" title="Pick Your Drink" titleCn="选择一杯饮品"
          desc="点一杯喜欢的饮品，慢慢开始。这里只是体验的一部分，不涉及任何付款。"
          right={<BackButton onClick={prev} />} />

        {GROUPS.map((group) => (
          <section key={group} className="mt-10">
            <div className="mb-4 flex items-center gap-4">
              <h3 className="eyebrow whitespace-nowrap">{group}</h3>
              <div className="h-px w-full bg-coffee/10" />
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {DRINKS.filter((d) => d.group === group).map((drink, i) => {
                const active = state.selectedDrink === drink.id
                return (
                  <motion.button key={drink.id} onClick={() => setDrink(drink.id)}
                    initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                    className={`relative flex flex-col items-center rounded-2xl border p-4 text-center transition-all duration-300 ${
                      active ? 'border-rose bg-[#FBEFEC] shadow-card' : 'border-coffee/10 bg-[#FBF7F0] hover:-translate-y-1 hover:shadow-card'
                    }`}>
                    {active && <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-rose text-white"><Check size={12} /></span>}
                    <div className="flex h-28 items-end justify-center"><DrinkCup drink={drink} size={78} /></div>
                    <p className="font-display mt-2 text-lg leading-tight text-coffee">{drink.nameEn}</p>
                    <p className="mt-0.5 text-xs text-milk">{drink.nameCn}</p>
                    <p className="mt-2 text-[11px] leading-relaxed text-coffee/55">{drink.desc}</p>
                  </motion.button>
                )
              })}
            </div>
          </section>
        ))}

        <div className="mt-12 flex flex-col items-end gap-4 border-t border-coffee/10 pt-7">
          <div className="mr-auto text-sm text-coffee/70">
            {selected ? <>已选：<span className="font-medium text-coffee">{selected.nameCn} · {selected.nameEn}</span></> : '请从上方选择一款饮品'}
          </div>
          <NextButton onClick={next} disabled={!selected} label="CONFIRM MY DRINK" hint={!selected ? '选择后可继续' : undefined} />
        </div>
      </div>
    </div>
  )
}
