import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Image as ImageIcon, Save, Pencil, RotateCcw, Check, X, Trash2 } from 'lucide-react'
import { useExperience } from '../context/ExperienceContext'
import { getDrink } from '../data/drinks'
import { getSeat, getPaper, getRibbonMaterial, getRibbonColor, getCardStyle } from '../data/studio'
import { COLOR_LABELS, getFlowerDef } from '../data/flowers'
import { BouquetCanvas } from '../components/BouquetCanvas'
import { buildShareCard, downloadDataUrl, svgToPng } from '../utils/export'

export function FinalCreation() {
  const { state, goTo, reset, saveCreation, savedCreations, loadCreation, deleteCreation, regenerateName } = useExperience()
  const svgRef = useRef<SVGSVGElement>(null)
  const [toast, setToast] = useState('')
  const [busy, setBusy] = useState('')
  const [confirmNew, setConfirmNew] = useState(false)
  const [justSaved, setJustSaved] = useState(false)

  const drink = getDrink(state.selectedDrink)
  const seat = getSeat(state.selectedSeat)
  const paper = getPaper(state.selectedPaper)
  const ribbon = getRibbonMaterial(state.selectedRibbonMaterial)
  const ribbonColor = getRibbonColor(state.selectedRibbonColor)
  const cardStyle = getCardStyle(state.selectedCardStyle)
  const dateLabel = state.createdAt ? new Date(state.createdAt).toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' }) : ''

  const notify = (msg: string) => { setToast(msg); window.setTimeout(() => setToast(''), 2600) }

  const handleDownloadBouquet = async () => {
    if (!svgRef.current) return
    setBusy('bouquet')
    try {
      const url = await svgToPng(svgRef.current, 600, 800, 2)
      downloadDataUrl(url, `FULLBLOOM-${state.bouquetName.replace(/\s+/g, '-')}.png`)
      notify('作品图片已下载')
    } catch { notify('下载失败，请重试') }
    setBusy('')
  }

  const handleShareCard = async () => {
    if (!svgRef.current) return
    setBusy('share')
    try {
      const url = await buildShareCard(svgRef.current, state.bouquetName, dateLabel)
      downloadDataUrl(url, `FULLBLOOM-ShareCard-${state.bouquetName.replace(/\s+/g, '-')}.png`)
      notify('分享卡片已生成并下载')
    } catch { notify('生成失败，请重试') }
    setBusy('')
  }

  const handleSave = () => {
    saveCreation()
    setJustSaved(true)
    notify('作品已保存到本地，刷新后仍可找回')
    window.setTimeout(() => setJustSaved(false), 2600)
  }

  return (
    <div className="paper-bg grain min-h-screen">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        {/* 顶部品牌 */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between border-b border-coffee/15 pb-5">
          <span className="font-display text-xl tracking-[0.3em] text-coffee">FULLBLOOM</span>
          <span className="text-[10px] tracking-[0.24em] text-milk">{dateLabel}</span>
        </motion.div>

        {/* 杂志式主视觉 */}
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="eyebrow">YOUR BOUQUET IS BLOOMING!</p>
            <h1 className="font-display mt-4 text-6xl leading-[0.95] text-coffee sm:text-7xl">{state.bouquetName}</h1>
            <p className="font-display mt-5 text-xl italic text-milk">Every flower tells a little story.</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-coffee/70">Thank you for creating something beautiful with us.<br />谢谢你和我们一起，完成了一件温柔的小事。</p>
            <button onClick={regenerateName} className="mt-5 text-[11px] text-milk underline underline-offset-4 hover:text-coffee">换一个名字 / Another name</button>

            <div className="mt-9 flex flex-wrap gap-3">
              <button onClick={handleDownloadBouquet} disabled={!!busy} className="btn-primary">
                <Download size={15} /> {busy === 'bouquet' ? '生成中…' : 'SAVE MY BOUQUET'}
              </button>
              <button onClick={handleShareCard} disabled={!!busy} className="btn-ghost">
                <ImageIcon size={15} /> {busy === 'share' ? '生成中…' : 'CREATE SHARE CARD'}
              </button>
              <button onClick={handleSave} className="btn-ghost">
                {justSaved ? <Check size={15} /> : <Save size={15} />} {justSaved ? '已保存' : 'SAVE MY CREATION'}
              </button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.1 }}
            className="relative mx-auto w-full max-w-md">
            <div className="overflow-hidden rounded-[20px] border border-coffee/10 bg-[#FBF7F0] shadow-soft">
              <div className="h-[520px] w-full">
                <BouquetCanvas ref={svgRef} flowers={state.selectedFlowers} paperId={state.selectedPaper}
                  ribbonMaterial={state.selectedRibbonMaterial} ribbonColor={state.selectedRibbonColor}
                  cardText={state.addCard ? state.cardMessage : ''} cardStyleId={state.selectedCardStyle ?? 'minimal'} wrapped />
              </div>
            </div>
            <div className="pointer-events-none absolute -bottom-4 left-1/2 h-10 w-3/4 -translate-x-1/2 rounded-[100%] bg-coffee/10 blur-xl" />
          </motion.div>
        </div>

        {/* 创作清单 */}
        <section className="mt-16 rounded-2xl border border-coffee/10 bg-[#FBF7F0] p-6 shadow-card sm:p-9">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">THE LITTLE DETAILS</p>
              <h2 className="font-display mt-2 text-3xl text-coffee">My Creation</h2>
            </div>
            <span className="text-[11px] tracking-[0.16em] text-milk">NO. {state.createdAt ? new Date(state.createdAt).getTime().toString().slice(-6) : '000000'}</span>
          </div>

          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="eyebrow mb-3">01 · 今日饮品 DRINK</p>
              <p className="font-display text-xl text-coffee">{drink?.nameEn ?? '—'}</p>
              <p className="mt-1 text-xs text-milk">{drink?.nameCn}</p>
            </div>
            <div>
              <p className="eyebrow mb-3">02 · 插花座位 SEAT</p>
              <p className="font-display text-xl text-coffee">{seat?.nameEn ?? '—'}</p>
              <p className="mt-1 text-xs text-milk">{seat?.nameCn}</p>
            </div>
            <div>
              <p className="eyebrow mb-3">03 · 包装 WRAPPING</p>
              <p className="font-display text-xl text-coffee">{paper.nameEn}</p>
              <p className="mt-1 text-xs text-milk">{paper.nameCn} · {ribbon ? `${ribbon.nameCn} / ${ribbonColor?.cn ?? ''}` : '不加丝带'}</p>
            </div>
          </div>

          <div className="mt-8 border-t border-coffee/10 pt-7">
            <p className="eyebrow mb-4">04 · 花材 FLOWERS · {state.selectedFlowers.reduce((s, f) => s + f.qty, 0)} STEMS</p>
            <div className="flex flex-wrap gap-2">
              {state.selectedFlowers.map((f) => {
                const def = getFlowerDef(f.id)
                if (!def) return null
                return (
                  <span key={`${f.id}-${f.color}`} className="flex items-center gap-2 rounded-full border border-coffee/10 bg-cream px-3 py-1.5 text-xs text-coffee">
                    <span className="h-2.5 w-2.5 rounded-full border border-black/5" style={{ background: COLOR_LABELS[f.color].dot }} />
                    {def.nameCn} · {COLOR_LABELS[f.color].cn} × {f.qty}
                  </span>
                )
              })}
            </div>
          </div>

          {state.addCard && (state.cardMessage || state.cardRecipient || state.cardSender) && (
            <div className="mt-8 border-t border-coffee/10 pt-7">
              <p className="eyebrow mb-3">05 · 贺卡 GREETING CARD · {cardStyle?.nameEn}</p>
              <div className="rounded-xl px-6 py-5" style={{ background: cardStyle?.base, color: cardStyle?.ink }}>
                <p className="font-display text-lg italic">To. {state.cardRecipient || '—'}</p>
                <p className="font-display my-2 text-base">{state.cardMessage || '—'}</p>
                <p className="text-[11px] tracking-[0.2em] opacity-70">From. {state.cardSender || '—'}</p>
              </div>
            </div>
          )}
        </section>

        {/* 已保存作品 */}
        {savedCreations.length > 0 && (
          <section className="mt-10 rounded-2xl border border-coffee/10 bg-[#FBF7F0] p-6 sm:p-8">
            <p className="eyebrow mb-4">MY SAVED CREATIONS · 已保存作品</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {savedCreations.map((c) => (
                <div key={c.id} className="flex items-center justify-between rounded-xl border border-coffee/10 bg-cream px-4 py-3">
                  <div className="min-w-0">
                    <p className="font-display truncate text-lg text-coffee">{c.state.bouquetName}</p>
                    <p className="text-[10px] text-milk">{new Date(c.savedAt).toLocaleDateString('zh-CN')}</p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button onClick={() => loadCreation(c.id)} className="text-[11px] text-coffee underline underline-offset-4">查看</button>
                    <button onClick={() => deleteCreation(c.id)} className="text-milk hover:text-rose" aria-label="删除"><Trash2 size={13} /></button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 底部操作 */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 border-t border-coffee/10 pt-8">
          <button onClick={() => goTo('flowers')} className="btn-ghost"><Pencil size={14} /> EDIT MY BOUQUET</button>
          <button onClick={() => setConfirmNew(true)} className="btn-ghost"><RotateCcw size={14} /> START A NEW EXPERIENCE</button>
        </div>

        <p className="mt-10 text-center font-display text-lg italic text-milk">A little space to bloom.</p>
      </div>

      {/* 重新开始确认 */}
      {confirmNew && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-coffee/40 px-5 backdrop-blur-sm">
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-sm rounded-2xl bg-cream p-7 shadow-soft">
            <div className="flex items-start justify-between">
              <h3 className="font-display text-2xl text-coffee">重新开始？</h3>
              <button onClick={() => setConfirmNew(false)} className="text-milk hover:text-coffee"><X size={18} /></button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-coffee/70">这会清空当前的花束与选择，回到欢迎页。已保存的作品不会丢失。</p>
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setConfirmNew(false)} className="btn-ghost">取消</button>
              <button onClick={() => { reset(); setConfirmNew(false) }} className="btn-primary">确认清空</button>
            </div>
          </motion.div>
        </div>
      )}

      {toast && <div className="fixed bottom-7 left-1/2 z-50 -translate-x-1/2 rounded-full bg-coffee px-6 py-3 text-xs tracking-[0.1em] text-cream shadow-soft">{toast}</div>}
    </div>
  )
}
