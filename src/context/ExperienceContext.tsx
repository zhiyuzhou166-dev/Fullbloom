import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { ColorKey, ExperienceState, SavedCreation, Step } from '../types'
import { randomBouquetName } from '../data/studio'

const STATE_KEY = 'fullbloom_state_v1'
const CREATIONS_KEY = 'fullbloom_creations_v1'

export const STEP_ORDER: Step[] = ['welcome', 'store', 'coffee', 'seat', 'flowers', 'wrapping', 'card', 'creation']

export const STEP_LABELS: Record<Step, { cn: string; en: string }> = {
  welcome: { cn: '欢迎', en: 'Welcome' },
  store: { cn: '店铺', en: 'Store' },
  coffee: { cn: '饮品', en: 'Coffee' },
  seat: { cn: '座位', en: 'Seat' },
  flowers: { cn: '花材', en: 'Flowers' },
  wrapping: { cn: '包装', en: 'Wrapping' },
  card: { cn: '贺卡', en: 'Card' },
  creation: { cn: '作品', en: 'Creation' },
}

const initialState = (): ExperienceState => ({
  currentStep: 'welcome',
  selectedDrink: null,
  selectedSeat: null,
  selectedFlowers: [],
  selectedPaper: 'cream',
  selectedRibbonMaterial: null,
  selectedRibbonColor: null,
  selectedCardStyle: null,
  cardRecipient: '',
  cardMessage: '',
  cardSender: '',
  addCard: false,
  bouquetName: randomBouquetName(),
  createdAt: null,
})

interface ExperienceContextValue {
  state: ExperienceState
  goTo: (step: Step) => void
  next: () => void
  prev: () => void
  setDrink: (id: string) => void
  setSeat: (id: string) => void
  setFlowerQty: (flowerId: string, color: ColorKey, qty: number) => void
  clearFlowers: () => void
  setPaper: (id: string) => void
  setRibbon: (material: string | null, color: string | null) => void
  setCardStyle: (id: string | null) => void
  setCardText: (field: 'recipient' | 'message' | 'sender', value: string) => void
  setAddCard: (value: boolean) => void
  regenerateName: () => void
  reset: () => void
  saveCreation: () => SavedCreation | null
  loadCreation: (id: string) => void
  savedCreations: SavedCreation[]
  deleteCreation: (id: string) => void
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null)

function readState(): ExperienceState {
  try {
    const raw = localStorage.getItem(STATE_KEY)
    if (!raw) return initialState()
    const parsed = JSON.parse(raw) as Partial<ExperienceState>
    return { ...initialState(), ...parsed }
  } catch {
    return initialState()
  }
}

function readCreations(): SavedCreation[] {
  try {
    const raw = localStorage.getItem(CREATIONS_KEY)
    return raw ? (JSON.parse(raw) as SavedCreation[]) : []
  } catch {
    return []
  }
}

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ExperienceState>(readState)
  const [savedCreations, setSavedCreations] = useState<SavedCreation[]>(readCreations)

  // 每次状态变化都自动持久化，刷新后可恢复
  useEffect(() => {
    try { localStorage.setItem(STATE_KEY, JSON.stringify(state)) } catch { /* 存储不可用时静默 */ }
  }, [state])

  const update = useCallback((patch: Partial<ExperienceState>) => {
    setState((s) => ({ ...s, ...patch }))
  }, [])

  const goTo = useCallback((step: Step) => {
    setState((s) => ({ ...s, currentStep: step, createdAt: step === 'creation' && !s.createdAt ? new Date().toISOString() : s.createdAt }))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const next = useCallback(() => {
    setState((s) => {
      const idx = STEP_ORDER.indexOf(s.currentStep)
      const target = STEP_ORDER[Math.min(idx + 1, STEP_ORDER.length - 1)]
      return { ...s, currentStep: target, createdAt: target === 'creation' && !s.createdAt ? new Date().toISOString() : s.createdAt }
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const prev = useCallback(() => {
    setState((s) => {
      const idx = STEP_ORDER.indexOf(s.currentStep)
      return { ...s, currentStep: STEP_ORDER[Math.max(idx - 1, 0)] }
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const setDrink = useCallback((id: string) => update({ selectedDrink: id }), [update])
  const setSeat = useCallback((id: string) => update({ selectedSeat: id }), [update])

  const setFlowerQty = useCallback((flowerId: string, color: ColorKey, qty: number) => {
    setState((s) => {
      const safeQty = Math.max(0, Math.min(20, Math.round(qty)))
      const exists = s.selectedFlowers.find((f) => f.id === flowerId && f.color === color)
      let list = s.selectedFlowers
      if (exists) {
        list = safeQty === 0
          ? list.filter((f) => !(f.id === flowerId && f.color === color))
          : list.map((f) => (f.id === flowerId && f.color === color ? { ...f, qty: safeQty } : f))
      } else if (safeQty > 0) {
        list = [...list, { id: flowerId, color, qty: safeQty }]
      }
      return { ...s, selectedFlowers: list }
    })
  }, [])

  const clearFlowers = useCallback(() => update({ selectedFlowers: [] }), [update])
  const setPaper = useCallback((id: string) => update({ selectedPaper: id }), [update])
  const setRibbon = useCallback((material: string | null, color: string | null) => update({ selectedRibbonMaterial: material, selectedRibbonColor: material ? color : null }), [update])
  const setCardStyle = useCallback((id: string | null) => update({ selectedCardStyle: id }), [update])
  const setCardText = useCallback((field: 'recipient' | 'message' | 'sender', value: string) => {
    const key = field === 'recipient' ? 'cardRecipient' : field === 'message' ? 'cardMessage' : 'cardSender'
    update({ [key]: value })
  }, [update])
  const setAddCard = useCallback((value: boolean) => update({ addCard: value }), [update])
  const regenerateName = useCallback(() => update({ bouquetName: randomBouquetName() }), [update])

  const reset = useCallback(() => {
    const fresh = initialState()
    setState(fresh)
    try { localStorage.setItem(STATE_KEY, JSON.stringify(fresh)) } catch { /* noop */ }
  }, [])

  const saveCreation = useCallback(() => {
    const creation: SavedCreation = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      state: JSON.parse(JSON.stringify(state)) as ExperienceState,
      savedAt: new Date().toISOString(),
    }
    setSavedCreations((list) => {
      const nextList = [creation, ...list].slice(0, 20)
      try { localStorage.setItem(CREATIONS_KEY, JSON.stringify(nextList)) } catch { /* noop */ }
      return nextList
    })
    return creation
  }, [state])

  const loadCreation = useCallback((id: string) => {
    const found = savedCreations.find((c) => c.id === id)
    if (found) setState({ ...found.state, currentStep: 'creation' })
  }, [savedCreations])

  const deleteCreation = useCallback((id: string) => {
    setSavedCreations((list) => {
      const nextList = list.filter((c) => c.id !== id)
      try { localStorage.setItem(CREATIONS_KEY, JSON.stringify(nextList)) } catch { /* noop */ }
      return nextList
    })
  }, [])

  const value = useMemo<ExperienceContextValue>(() => ({
    state, goTo, next, prev, setDrink, setSeat, setFlowerQty, clearFlowers,
    setPaper, setRibbon, setCardStyle, setCardText, setAddCard, regenerateName,
    reset, saveCreation, loadCreation, savedCreations, deleteCreation,
  }), [state, goTo, next, prev, setDrink, setSeat, setFlowerQty, clearFlowers, setPaper,
      setRibbon, setCardStyle, setCardText, setAddCard, regenerateName, reset, saveCreation,
      loadCreation, savedCreations, deleteCreation])

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>
}

export function useExperience() {
  const ctx = useContext(ExperienceContext)
  if (!ctx) throw new Error('useExperience 必须在 ExperienceProvider 内使用')
  return ctx
}
