import { motion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import { useExperience } from '../context/ExperienceContext'
import { PAPERS, getPaper, RIBBON_MATERIALS, RIBBON_COLORS } from '../data/studio'
import type { PaperDef } from '../types'
import { BouquetCanvas } from '../components/BouquetCanvas'
import { BackButton, PageHeading } from '../components/UI'

function PaperSwatch({ paper }: { paper: PaperDef }) {
  return (
    <svg viewBox="0 0 60 60" width="52" height="52" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id={`sw-g-${paper.id}`} width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill={paper.base} /><rect width="6" height="12" fill={paper.accent} opacity="0.38" /><rect width="12" height="6" fill={paper.accent} opacity="0.38" />
        </pattern>
        <pattern id={`sw-d-${paper.id}`} width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill={paper.base} /><circle cx="6" cy="6" r="1.8" fill={paper.accent} opacity="0.7" />
        </pattern>
      </defs>
      <rect width="60" height="60" rx="8" fill={paper.pattern === 'gingham' ? `url(#sw-g-${paper.id})` : paper.pattern === 'dots' ? `url(#sw-d-${paper.id})` : paper.base} stroke={paper.accent} strokeWidth="1.5" />
      <path d="M 10 44 Q 30 30 50 44" fill="none" stroke="#fff" strokeWidth={2} opacity={0.4} />
    </svg>
  )
}

export function WrappingStation() {
  const { state, prev, next, setPaper, setRibbon } = useExperience()
  const paper = getPaper(state.selectedPaper)
  const ribbonMaterialName = RIBBON_MATERIALS.find((r) => r.id === state.selectedRibbonMaterial)?.nameCn
  const ribbonColorName = RIBBON_COLORS.find((c) => c.id === state.selectedRibbonColor)?.cn

  return (
    <div className="paper-bg grain min-h-screen pt-16">
      <div className="mx-auto max-w-7xl px-5 py-9 sm:px-8">
        <PageHeading eyebrow="STEP 05 · WRAPPING STATION" title="Wrapping Station" titleCn="包装工作台"
          desc="选一张纸，系一条丝带。所有包装都免费，尽情搭配你喜欢的样子。"
          right={<BackButton onClick={prev} />} />

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_400px]">
          <div className="min-w-0 space-y-8">
            <section>
              <div className="mb-4 flex items-center gap-4"><h3 className="eyebrow whitespace-nowrap">01 · 包装纸 WRAPPING PAPER</h3><div className="h-px w-full bg-coffee/10" /></div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {PAPERS.map((p, i) => {
                  const active = state.selectedPaper === p.id
                  return (
                    <motion.button key={p.id} onClick={() => setPaper(p.id)} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                      className={`relative flex items-center gap-3 rounded-xl border p-3 text-left transition-all ${active ? 'border-rose bg-[#FDF6F4] shadow-card' : 'border-coffee/10 bg-[#FBF7F0] hover:border-coffee/40'}`}>
                      <PaperSwatch paper={p} />
                      <div className="min-w-0">
                        <p className="font-display text-base text-coffee truncate">{p.nameEn}</p>
                        <p className="text-[11px] text-milk">{p.nameCn}</p>
                      </div>
                      {active && <span className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-rose text-white"><Check size={10} /></span>}
                    </motion.button>
                  )
                })}
              </div>
            </section>

            <section>
              <div className="mb-4 flex items-center gap-4"><h3 className="eyebrow whitespace-nowrap">02 · 丝带材质 RIBBON</h3><div className="h-px w-full bg-coffee/10" /></div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                <button onClick={() => setRibbon(null, null)}
                  className={`rounded-xl border px-3 py-3 text-center text-xs transition-all ${!state.selectedRibbonMaterial ? 'border-coffee bg-coffee text-cream' : 'border-coffee/15 bg-[#FBF7F0] text-coffee hover:border-coffee'}`}>
                  不加丝带
                </button>
                {RIBBON_MATERIALS.map((r) => {
                  const active = state.selectedRibbonMaterial === r.id
                  return (
                    <button key={r.id} onClick={() => setRibbon(r.id, state.selectedRibbonColor ?? 'pink')}
                      className={`rounded-xl border px-2 py-3 text-center transition-all ${active ? 'border-rose bg-[#FDF6F4] shadow-card' : 'border-coffee/10 bg-[#FBF7F0] hover:border-coffee/40'}`}>
                      <p className="font-display text-sm text-coffee">{r.nameEn}</p>
                      <p className="mt-0.5 text-[11px] text-milk">{r.nameCn}</p>
                    </button>
                  )
                })}
              </div>
            </section>

            {state.selectedRibbonMaterial && (
              <motion.section initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                <div className="mb-4 flex items-center gap-4"><h3 className="eyebrow whitespace-nowrap">03 · 丝带颜色 COLOR</h3><div className="h-px w-full bg-coffee/10" /></div>
                <div className="flex flex-wrap gap-3">
                  {RIBBON_COLORS.map((c) => (
                    <button key={c.id} onClick={() => setRibbon(state.selectedRibbonMaterial, c.id)}
                      className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs transition-all ${state.selectedRibbonColor === c.id ? 'border-coffee bg-coffee text-cream' : 'border-coffee/15 bg-[#FBF7F0] text-coffee hover:border-coffee'}`}>
                      <span className="h-3 w-3 rounded-full border border-black/5" style={{ background: c.dot }} />
                      {c.cn}
                    </button>
                  ))}
                </div>
              </motion.section>
            )}
          </div>

          <div className="lg:sticky lg:top-20 lg:self-start">
            <div className="overflow-hidden rounded-2xl border border-coffee/10 bg-[#FBF7F0] shadow-card">
              <div className="border-b border-coffee/10 px-5 py-4">
                <p className="eyebrow">LIVE PREVIEW</p>
                <h3 className="font-display mt-1 text-2xl text-coffee">My Bouquet</h3>
              </div>
              <div className="h-[360px] sm:h-[420px]">
                <BouquetCanvas flowers={state.selectedFlowers} paperId={state.selectedPaper}
                  ribbonMaterial={state.selectedRibbonMaterial} ribbonColor={state.selectedRibbonColor} wrapped />
              </div>
              <div className="border-t border-coffee/10 px-5 py-4 text-xs leading-relaxed text-coffee/70">
                <p>包装纸：{paper.nameCn} · {paper.nameEn}</p>
                <p className="mt-1">丝带：{ribbonMaterialName ? `${ribbonMaterialName} · ${ribbonColorName ?? ''}` : '不加丝带'}</p>
              </div>
            </div>
            <button onClick={next} className="btn-primary mt-5 w-full justify-center group">
              写一张贺卡 <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </button>
            <p className="mt-2 text-center text-[11px] text-milk">贺卡可选，也可以直接跳过</p>
          </div>
        </div>
      </div>
    </div>
  )
}
