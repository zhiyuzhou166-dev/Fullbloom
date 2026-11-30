// ===== 全局类型定义 =====

export type Step = 'welcome' | 'store' | 'coffee' | 'seat' | 'flowers' | 'wrapping' | 'card' | 'creation'

export type FlowerCategory = 'focal' | 'filler' | 'greenery'
export type ColorKey = 'pink' | 'white' | 'yellow' | 'purple' | 'orange'

export interface ColorPalette {
  main: string
  light: string
  deep: string
  center: string
}

export interface FlowerDef {
  id: string
  nameCn: string
  nameEn: string
  category: FlowerCategory
  colors: ColorKey[]
  /** 花瓣形态，供 SVG 渲染器选择绘制方式 */
  shape: 'rose' | 'tulip' | 'peony' | 'lily' | 'gerbera' | 'hydrangea' | 'spray' | 'daisy' | 'wax' | 'statice' | 'eucalyptus' | 'berry' | 'fern'
}

/** 用户选中的一枝花 */
export interface SelectedFlower {
  id: string
  color: ColorKey
  qty: number
}

export interface DrinkDef {
  id: string
  nameCn: string
  nameEn: string
  group: 'COFFEE' | 'MILK TEA' | 'SIGNATURE'
  desc: string
  liquid: string
  foam: string
  topping?: 'ice' | 'pearl' | 'foam' | 'rose'
}

export interface SeatDef {
  id: string
  nameEn: string
  nameCn: string
  desc: string
  scene: 'window' | 'garden' | 'center' | 'corner'
}

export interface PaperDef {
  id: string
  nameCn: string
  nameEn: string
  base: string
  accent: string
  pattern: 'solid' | 'gingham' | 'dots'
}

export interface RibbonMaterialDef {
  id: string
  nameCn: string
  nameEn: string
  sheen: number
}

export interface CardStyleDef {
  id: string
  nameCn: string
  nameEn: string
  base: string
  ink: string
}

/** 统一的体验状态 */
export interface ExperienceState {
  currentStep: Step
  selectedDrink: string | null
  selectedSeat: string | null
  selectedFlowers: SelectedFlower[]
  selectedPaper: string
  selectedRibbonMaterial: string | null
  selectedRibbonColor: string | null
  selectedCardStyle: string | null
  cardRecipient: string
  cardMessage: string
  cardSender: string
  addCard: boolean
  bouquetName: string
  createdAt: string | null
}

export interface SavedCreation {
  id: string
  state: ExperienceState
  savedAt: string
}
