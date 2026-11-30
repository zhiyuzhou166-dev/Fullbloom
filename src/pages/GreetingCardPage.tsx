import { motion } from 'framer-motion'
import { Check, ArrowRight, Sparkles } from 'lucide-react'
import { useExperience } from '../context/ExperienceContext'
import { CARD_STYLES, QUICK_MESSAGES, getCardStyle } from '../data/studio'
import { BouquetCanvas } from '../components/BouquetCanvas'
import { BackButton, PageHeading } from '../components/UI'

function CardPreview({ styleId, recipient, message, sender }: { styleId: string; recipient: string; message: string; sender: string }) {
  const style = getCardStyle(styleId) ?? CARD_STYLES[0]
  return (
    <div className="relative aspect-[3/2] w-full max-w-sm overflow-hidden rounded-xl border shadow-card"
      style={{ background: style.base, borderColor: style.ink, color: style.ink }}>
      <div className="absolute inset-3 rounded-md border opacity-30" style={{ borderColor: style.ink }} />
      {styleId === 'botanical' && (
        <svg className="absolute bottom-2 left-2 h-20 w-20 opacity-60" viewBox="0 0 80 80">
          <path d="M 10 74 Q 30 50 40 18 M 30 60 Q 60 46 70 20" stroke="#7E8E71" strokeWidth={1.6} fill="none" />
          {[[20, 52], [34, 38], [48, 48], [62, 30], [40, 20]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx={9} ry={4} fill={i % 2 ? '#AAB5A0' : '#C3CCB6'} transform={`rotate(${i % 2 ? 35 : -35} ${x} ${y})`} />
          ))}
        </svg>
      )}
      {styleId === 'vintage' && (
        <svg className="absolute right-3 top-3 h-16 w-16 opacity-50" viewBox="0 0 60 60">
          <circle cx="30" cy="30" r="24" fill="none" stroke="#B8957A" strokeWidth={1} />
          <path d="M 30 12 Q 42 28 30 48 Q 18 28 30 12 Z" fill="#DDAFAF" opacity={0.5} />
          <line x1="30" y1="8" x2="30" y2="52" stroke="#B8957A" strokeWidth={0.8} />
        </svg>
      )}
      <div className="relative flex h-full flex-col items-center justify-center px-8 text-center">
        <p className="font-display text-lg italic">To. {recipient || '—'}</p>
        <p className="font-display my-3 text-base leading-relaxed">{message || '写下一句想说的话'}</p>
        <p className="text-[11px] tracking-[0.2em] opacity-70">From. {sender || '—'}</p>
      </div>
    </div>
  )
}

export function GreetingCardPage() {
  const { state, prev, next, setCardStyle, setCardText, setAddCard } = useExperience()
  const styleId = state.selectedCardStyle ?? 'minimal'

  const chooseStyle = (id: string) => { setCardStyle(id); setAddCard(true) }
  const changeText = (field: 'recipient' | 'message' | 'sender', value: string) => { setCardText(field, value); if (value) setAddCard(true) }
  const clear = () => { setCardText('recipient', ''); setCardText('message', ''); setCardText('sender', '') }
  const skip = () => { setAddCard(false); next() }
  const finish = () => { setAddCard(true); next() }

  return (
    <div className="paper-bg grain min-h-screen pt-16">
      <div className="mx-auto max-w-7xl px-5 py-9 sm:px-8">
        <PageHeading eyebrow="STEP 06 · GREETING CARD" title="Greeting Card" titleCn="贺卡制作"
          desc="写一张小卡片，把心意放进花里。这一步可以跳过。"
          right={<BackButton onClick={prev} />} />

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
          <div className="min-w-0 space-y-7">
            <section>
              <div className="mb-4 flex items-center gap-4"><h3 className="eyebrow whitespace-nowrap">01 · 贺卡样式 STYLE</h3><div className="h-px w-full bg-coffee/10" /></div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {CARD_STYLES.map((style, i) => (
                  <motion.button key={style.id} onClick={() => chooseStyle(style.id)} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                    className={`relative overflow-hidden rounded-xl border p-3 text-left transition-all ${styleId === style.id && state.addCard ? 'border-rose shadow-card' : 'border-coffee/10 bg-[#FBF7F0] hover:border-coffee/40'}`}>
                    <div className="mb-3 aspect-[3/2] overflow-hidden rounded-md" style={{ background: style.base }}>
                      <CardPreview styleId={style.id} recipient="To You" message="A little space to bloom." sender="FULLBLOOM" />
                    </div>
                    <p className="font-display text-sm text-coffee">{style.nameEn}</p>
                    <p className="text-[11px] text-milk">{style.nameCn}</p>
                    {styleId === style.id && state.addCard && <span className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-rose text-white"><Check size={10} /></span>}
                  </motion.button>
                ))}
              </div>
            </section>

            <section>
              <div className="mb-4 flex items-center gap-4"><h3 className="eyebrow whitespace-nowrap">02 · 写下祝福 YOUR WORDS</h3><div className="h-px w-full bg-coffee/10" /></div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-xs tracking-[0.14em] text-milk">TO · 收件人</span>
                  <input value={state.cardRecipient} onChange={(e) => changeText('recipient', e.target.value)} placeholder="例如：亲爱的你"
                    className="w-full rounded-lg border border-coffee/15 bg-[#FBF7F0] px-4 py-3 text-sm text-coffee placeholder:text-milk/50 focus:border-rose" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs tracking-[0.14em] text-milk">FROM · 落款</span>
                  <input value={state.cardSender} onChange={(e) => changeText('sender', e.target.value)} placeholder="例如：我"
                    className="w-full rounded-lg border border-coffee/15 bg-[#FBF7F0] px-4 py-3 text-sm text-coffee placeholder:text-milk/50 focus:border-rose" />
                </label>
              </div>
              <label className="mt-4 block">
                <span className="mb-1.5 block text-xs tracking-[0.14em] text-milk">MESSAGE · 祝福语</span>
                <textarea value={state.cardMessage} onChange={(e) => changeText('message', e.target.value)} rows={3} placeholder="写下一句温柔的话…"
                  className="w-full resize-none rounded-lg border border-coffee/15 bg-[#FBF7F0] px-4 py-3 text-sm leading-relaxed text-coffee placeholder:text-milk/50 focus:border-rose" />
              </label>
              <div className="mt-4">
                <p className="mb-2 flex items-center gap-1.5 text-[11px] text-milk"><Sparkles size={12} /> 快捷祝福语 / QUICK MESSAGES</p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_MESSAGES.map((q) => (
                    <button key={q} onClick={() => changeText('message', q)}
                      className="rounded-full border border-coffee/15 bg-cream px-3 py-1.5 text-[11px] text-coffee transition-colors hover:border-rose hover:bg-[#FDF6F4]">{q}</button>
                  ))}
                </div>
              </div>
              <button onClick={clear} className="mt-4 text-[11px] text-milk underline underline-offset-4 hover:text-coffee">清空内容</button>
            </section>
          </div>

          <div className="lg:sticky lg:top-20 lg:self-start">
            <div className="overflow-hidden rounded-2xl border border-coffee/10 bg-[#FBF7F0] shadow-card">
              <div className="border-b border-coffee/10 px-5 py-4">
                <p className="eyebrow">LIVE PREVIEW</p>
                <h3 className="font-display mt-1 text-2xl text-coffee">Your Card</h3>
              </div>
              <div className="p-6"><CardPreview styleId={styleId} recipient={state.cardRecipient} message={state.cardMessage} sender={state.cardSender} /></div>
              <div className="h-[280px] border-t border-coffee/10">
                <BouquetCanvas flowers={state.selectedFlowers} paperId={state.selectedPaper}
                  ribbonMaterial={state.selectedRibbonMaterial} ribbonColor={state.selectedRibbonColor}
                  cardText={state.addCard ? state.cardMessage : ''} cardStyleId={styleId} wrapped />
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-3">
              <button onClick={finish} className="btn-primary w-full justify-center group">
                完成贺卡，查看作品 <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </button>
              <button onClick={skip} className="text-center text-[11px] tracking-[0.14em] text-milk underline underline-offset-4 hover:text-coffee">跳过贺卡 SKIP</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
