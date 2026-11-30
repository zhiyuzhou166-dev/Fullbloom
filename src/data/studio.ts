import type { CardStyleDef, PaperDef, RibbonMaterialDef, SeatDef } from '../types'

/** 4 个插花座位 */
export const SEATS: SeatDef[] = [
  { id: 'window', nameEn: 'Window Seat', nameCn: '靠窗座位', desc: '阳光斜斜落在桌面，适合慢慢挑选花材。', scene: 'window' },
  { id: 'garden', nameEn: 'Garden Table', nameCn: '花园旁座位', desc: '被绿植与花香包围，呼吸都变得柔软。', scene: 'garden' },
  { id: 'center', nameEn: 'Center Table', nameCn: '中央长桌', desc: '工作室的心脏，和其他创作者并肩而坐。', scene: 'center' },
  { id: 'corner', nameEn: 'Cozy Corner', nameCn: '温馨角落', desc: '安静私密的一隅，只属于你和花。', scene: 'corner' },
]

export const getSeat = (id: string | null) => SEATS.find((s) => s.id === id)

/** 6 种包装纸 */
export const PAPERS: PaperDef[] = [
  { id: 'cream', nameCn: '奶油白', nameEn: 'Cream White', base: '#F3EADA', accent: '#E4D6C2', pattern: 'solid' },
  { id: 'rose', nameCn: '玫瑰粉', nameEn: 'Rose Pink', base: '#E9C4C6', accent: '#D8A7AA', pattern: 'solid' },
  { id: 'kraft', nameCn: '牛皮纸', nameEn: 'Kraft Paper', base: '#C9A884', accent: '#B08D68', pattern: 'solid' },
  { id: 'gingham', nameCn: '粉色格纹', nameEn: 'Pink Gingham', base: '#F6E3E2', accent: '#DDAFAF', pattern: 'gingham' },
  { id: 'dots', nameCn: '波点', nameEn: 'Polka Dot', base: '#EDE3D4', accent: '#B8957A', pattern: 'dots' },
  { id: 'sage', nameCn: '鼠尾草绿', nameEn: 'Sage Green', base: '#C7D0BE', accent: '#AAB5A0', pattern: 'solid' },
]

export const getPaper = (id: string) => PAPERS.find((p) => p.id === id) ?? PAPERS[0]

/** 4 种丝带材质 */
export const RIBBON_MATERIALS: RibbonMaterialDef[] = [
  { id: 'satin', nameCn: '缎面丝带', nameEn: 'Satin Ribbon', sheen: 0.85 },
  { id: 'cotton', nameCn: '棉质丝带', nameEn: 'Cotton Ribbon', sheen: 0.25 },
  { id: 'organza', nameCn: '纱质丝带', nameEn: 'Organza Ribbon', sheen: 0.55 },
  { id: 'twine', nameCn: '麻绳', nameEn: 'Twine', sheen: 0.1 },
]

export const getRibbonMaterial = (id: string | null) => RIBBON_MATERIALS.find((r) => r.id === id)

/** 4 种丝带颜色（独立于花材色系，含品牌色中的鼠尾草绿与咖啡棕） */
export interface RibbonColorDef {
  id: string
  cn: string
  en: string
  dot: string
  deep: string
  light: string
  /** 映射到花束引擎可用的主色，用于渲染丝带明暗 */
  canvasColor: 'pink' | 'white' | 'purple' | 'orange'
}
export const RIBBON_COLORS: RibbonColorDef[] = [
  { id: 'pink', cn: '玫瑰粉', en: 'Rose Pink', dot: '#DDAFAF', deep: '#C87B8B', light: '#F6D3D8', canvasColor: 'pink' },
  { id: 'cream', cn: '奶油白', en: 'Cream White', dot: '#F5EFE6', deep: '#DCC8B4', light: '#FFFDF7', canvasColor: 'white' },
  { id: 'sage', cn: '鼠尾草绿', en: 'Sage Green', dot: '#AAB5A0', deep: '#8E9C83', light: '#D3DACB', canvasColor: 'purple' },
  { id: 'coffee', cn: '咖啡棕', en: 'Coffee Brown', dot: '#735D4D', deep: '#5E4A3C', light: '#BCA48F', canvasColor: 'orange' },
]
export const getRibbonColor = (id: string | null) => RIBBON_COLORS.find((c) => c.id === id)

/** 3 种贺卡样式 */
export const CARD_STYLES: CardStyleDef[] = [
  { id: 'minimal', nameCn: '简约纯色', nameEn: 'Minimalist Card', base: '#FBF6EE', ink: '#735D4D' },
  { id: 'botanical', nameCn: '手绘植物', nameEn: 'Botanical Card', base: '#F3EFE3', ink: '#5E6E52' },
  { id: 'vintage', nameCn: '复古图鉴', nameEn: 'Vintage Card', base: '#EDE0C8', ink: '#6B5138' },
]

export const getCardStyle = (id: string | null) => CARD_STYLES.find((c) => c.id === id)

/** 快捷祝福语 */
export const QUICK_MESSAGES = [
  'Just for you.',
  'A little happiness for you.',
  'Hope your days bloom beautifully.',
  'Thinking of you.',
  'With love.',
]

/** 自动生成的英文花束名称库 */
export const BOUQUET_NAMES = [
  'Pink Sunday', 'Little Daydream', 'A Soft Morning', 'Sunday in Bloom',
  'Blush Memories', 'A Little Garden', 'Morning Light', 'Sweet Whisper',
  'Garden Poetry', 'Quiet Afternoon', 'Petal & Grace', 'The Gentle Hour',
  'Spring Note', 'Softly Blooming', 'A Tender Moment', 'Wildflower Dream',
]

export const randomBouquetName = () => BOUQUET_NAMES[Math.floor(Math.random() * BOUQUET_NAMES.length)]
