import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus, Trash2, RotateCcw, ArrowRight } from 'lucide-react'
import { useExperience } from '../context/ExperienceContext'
import { ALL_COLORS, COLOR_LABELS, FLOWERS, FLOWER_CATEGORIES, getFlowerDef } from '../data/flowers'
import type { FlowerCategory, ColorKey } from '../types'
import { FlowerSVG } from '../components/FlowerSVG'
import { BouquetCanvas } from '../components/BouquetCanvas'
import { BackButton, PageHeading } from '../components/UI'

export function FlowerMarket() {
  const { state, prev, next, setFlowerQty, clearFlowers } = useExperience()
  const [category, setCategory] = useState<FlowerCategory>('focal')
  const [filter, setFilter] = useState<ColorKey | 'all'>('all')
  const [activeColors, setActiveColors] = useState<Record<string, ColorKey>>({})

  const qtyOf = (id: string, color: ColorKey) => state.selectedFlowers.find((f) => f.id === id && f.color === color)?.qty ?? 0

  const visible = useMemo(() => FLOWERS.filter((f) =>
    f.category === category && (filter === 'all' || f.colors.includes(filter))
  ), [category, filter])

  const totalStems = state.selectedFlowers.reduce((s, f) => s + f.qty, 0)

  return (
    <div className="paper-bg grain min-h-screen pt-16">
      <div className="mx-auto max-w-7xl px-5 py-9 sm:px-8">
        <PageHeading eyebrow="STEP 04 · FLOWER MARKET" title="Flower Market" titleCn="花材市场"
          desc="先选颜色，再用加减号决定数量。右侧花束会随你的选择实时生长。"
          right={<BackButton onClick={prev} />} />

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_420px]">
          {/* 左：花材选择 */}
          <div className="min-w-0">
            {/* 分类 */}
            <div className="flex flex-wrap gap-2">
              {FLOWER_CATEGORIES.map((c) => (
                <button key={c.id} onClick={() => setCategory(c.id)}
                  className={`rounded-full border px-5 py-2 text-xs tracking-[0.12em] transition-all ${category === c.id ? 'border-coffee bg-coffee text-cream' : 'border-coffee/20 text-coffee hover:border-coffee'}`}>
                  {c.cn} <span className="ml-1 opacity-60">{c.en}</span>
                </button>
              ))}
            </div>

            {/* 颜色筛选 */}
            <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-coffee/10 bg-[#FBF7F0] px-4 py-3">
              <span className="text-[11px] tracking-[0.14em] text-milk">按颜色筛选 / FILTER</span>
              <button onClick={() => setFilter('all')}
                className={`rounded-full px-3 py-1 text-[11px] transition-all ${filter === 'all' ? 'bg-coffee text-cream' : 'bg-cream text-coffee hover:bg-oat'}`}>全部</button>
              {ALL_COLORS.map((color) => (
                <button key={color} onClick={() => setFilter(color)}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] transition-all ${filter === color ? 'bg-coffee text-cream' : 'bg-cream text-coffee hover:bg-oat'}`}>
                  <span className="h-2.5 w-2.5 rounded-full border border-black/5" style={{ background: COLOR_LABELS[color].dot }} />
                  {COLOR_LABELS[color].cn}
                </button>
              ))}
            </div>

            {/* 花材卡片 */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {visible.map((f, i) => {
                  const color = activeColors[f.id] ?? f.colors[0]
                  const qty = qtyOf(f.id, color)
                  const anySelected = state.selectedFlowers.some((s) => s.id === f.id)
                  return (
                    <motion.div key={f.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: i * 0.02 }}
                      className={`relative flex flex-col rounded-2xl border p-3 transition-all ${anySelected ? 'border-rose bg-[#FDF6F4] shadow-card' : 'border-coffee/10 bg-[#FBF7F0]'}`}>
                      <div className="flex h-24 items-center justify-center">
                        <FlowerSVG shape={f.shape} color={color} seed={i + 3} size={88} />
                      </div>
                      <p className="font-display mt-1 text-center text-lg leading-tight text-coffee">{f.nameEn}</p>
                      <p className="text-center text-[11px] text-milk">{f.nameCn}</p>
                      {/* 颜色选择 */}
                      {f.colors.length > 1 && (
                        <div className="mt-2 flex justify-center gap-1.5">
                          {f.colors.map((c) => (
                            <button key={c} onClick={() => setActiveColors((m) => ({ ...m, [f.id]: c }))} title={COLOR_LABELS[c].cn}
                              className={`h-4 w-4 rounded-full border transition-transform ${color === c ? 'scale-125 border-coffee ring-1 ring-coffee/30' : 'border-black/10 hover:scale-110'}`}
                              style={{ background: COLOR_LABELS[c].dot }} />
                          ))}
                        </div>
                      )}
                      {f.colors.length === 1 && <div className="mt-2 h-4" />}
                      {/* 数量 */}
                      <div className="mt-2 flex items-center justify-between rounded-full bg-cream px-2 py-1">
                        <button onClick={() => setFlowerQty(f.id, color, qty - 1)} disabled={qty === 0}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-coffee transition-colors hover:bg-oat disabled:opacity-30" aria-label="减少">
                          <Minus size={13} />
                        </button>
                        <span className={`min-w-6 text-center text-sm font-medium ${qty > 0 ? 'text-coffee' : 'text-milk/50'}`}>{qty}</span>
                        <button onClick={() => setFlowerQty(f.id, color, qty + 1)}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-coffee transition-colors hover:bg-oat" aria-label="增加">
                          <Plus size={13} />
                        </button>
                      </div>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>
            {visible.length === 0 && <p className="mt-8 text-center text-sm text-milk">这个颜色下暂无花材，换一个颜色看看。</p>}
          </div>

          {/* 右：实时花束预览 */}
          <div className="lg:sticky lg:top-20 lg:self-start">
            <div className="overflow-hidden rounded-2xl border border-coffee/10 bg-[#FBF7F0] shadow-card">
              <div className="flex items-center justify-between border-b border-coffee/10 px-5 py-4">
                <div>
                  <p className="eyebrow">LIVE PREVIEW</p>
                  <h3 className="font-display mt-1 text-2xl text-coffee">My Bouquet</h3>
                </div>
                <button onClick={clearFlowers} disabled={totalStems === 0}
                  className="flex items-center gap-1 text-[11px] text-milk transition-colors hover:text-coffee disabled:opacity-40">
                  <RotateCcw size={12} /> CLEAR ALL
                </button>
              </div>

              <div className="relative h-[300px] sm:h-[340px] lg:h-[360px]">
                <BouquetCanvas flowers={state.selectedFlowers} paperId={state.selectedPaper} wrapped={false} />
              </div>

              <div className="border-t border-coffee/10 px-5 py-4">
                <p className="font-display text-xl italic text-coffee">{state.bouquetName}</p>
                <p className="mt-1 text-[11px] text-milk">共 {totalStems} 枝花材 · {state.selectedFlowers.length} 个品种</p>

                <div className="mt-4 max-h-44 space-y-2 overflow-y-auto pr-1">
                  <AnimatePresence>
                    {state.selectedFlowers.map((f) => {
                      const def = getFlowerDef(f.id)
                      if (!def) return null
                      return (
                        <motion.div key={`${f.id}-${f.color}`} layout initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 12 }}
                          className="flex items-center gap-2 text-xs text-coffee/80">
                          <span className="h-2.5 w-2.5 rounded-full border border-black/5" style={{ background: COLOR_LABELS[f.color].dot }} />
                          <span className="flex-1">{def.nameCn} <span className="text-milk">· {def.nameEn} · {COLOR_LABELS[f.color].cn}</span></span>
                          <span className="font-medium">×{f.qty}</span>
                          <button onClick={() => setFlowerQty(f.id, f.color, 0)} className="text-milk hover:text-rose" aria-label="删除"><Trash2 size={12} /></button>
                        </motion.div>
                      )
                    })}
                  </AnimatePresence>
                  {state.selectedFlowers.length === 0 && <p className="py-2 text-xs text-milk">还没有选花。从左侧挑选几枝吧。</p>}
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-col items-end gap-2">
              {totalStems === 0 && <span className="text-[11px] text-milk">至少选择一枝花材</span>}
              <button onClick={next} disabled={totalStems === 0}
                className="btn-primary w-full justify-center group">
                完成花材，去包装 <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
