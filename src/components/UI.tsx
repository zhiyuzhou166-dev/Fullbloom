import type { ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export function PageHeading({ eyebrow, title, titleCn, desc, right }: { eyebrow: string; title: string; titleCn?: string; desc?: string; right?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div>
        <p className="eyebrow mb-3">{eyebrow}</p>
        <h2 className="font-display text-4xl leading-none text-coffee sm:text-5xl">{title}</h2>
        {titleCn && <p className="mt-2 text-sm tracking-[0.3em] text-milk">{titleCn}</p>}
        {desc && <p className="mt-4 max-w-xl text-sm leading-relaxed text-coffee/70">{desc}</p>}
      </div>
      {right}
    </div>
  )
}

export function BackButton({ onClick, label = '返回上一步' }: { onClick: () => void; label?: string }) {
  return (
    <button onClick={onClick} className="btn-ghost group">
      <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
      {label}
    </button>
  )
}

export function NextButton({ onClick, disabled = false, label, hint }: { onClick: () => void; disabled?: boolean; label: string; hint?: string }) {
  return (
    <div className="flex flex-col items-end gap-2">
      {hint && <span className="text-[11px] text-milk">{hint}</span>}
      <button onClick={onClick} disabled={disabled} className="btn-primary group">
        {label}
        <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
      </button>
    </div>
  )
}

export function SectionCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-coffee/10 bg-[#FBF7F0] shadow-card ${className}`}>{children}</div>
}
