import type { ColorKey, ColorPalette, FlowerDef } from '../types'

/** 五种主色系的标准配色，供所有花材共享，保证插画风格统一 */
export const COLOR_PALETTES: Record<ColorKey, ColorPalette> = {
  pink: { main: '#E3A7B0', light: '#F6D3D8', deep: '#C87B8B', center: '#C9A05F' },
  white: { main: '#F6EFE3', light: '#FFFDF7', deep: '#DACBB8', center: '#C8A45C' },
  yellow: { main: '#EBC97F', light: '#F8E7B4', deep: '#CCA550', center: '#B4863C' },
  purple: { main: '#BCA9CB', light: '#DCCFE5', deep: '#9079A4', center: '#C2A267' },
  orange: { main: '#E3A579', light: '#F5CFAC', deep: '#C57B4D', center: '#B07C43' },
}

export const COLOR_LABELS: Record<ColorKey, { cn: string; en: string; dot: string }> = {
  pink: { cn: '粉色系', en: 'Pink', dot: '#E3A7B0' },
  white: { cn: '白色系', en: 'White', dot: '#F6EFE3' },
  yellow: { cn: '黄色系', en: 'Yellow', dot: '#EBC97F' },
  purple: { cn: '紫色系', en: 'Purple', dot: '#BCA9CB' },
  orange: { cn: '橙色系', en: 'Orange', dot: '#E3A579' },
}

export const ALL_COLORS: ColorKey[] = ['pink', 'white', 'yellow', 'purple', 'orange']

/** 13 种基础花材配置。新增花材只需在此添加一条记录。 */
export const FLOWERS: FlowerDef[] = [
  // ── A. 主花 FOCAL FLOWERS ──
  { id: 'rose', nameCn: '玫瑰', nameEn: 'Rose', category: 'focal', colors: ['pink', 'white', 'yellow', 'purple', 'orange'], shape: 'rose' },
  { id: 'tulip', nameCn: '郁金香', nameEn: 'Tulip', category: 'focal', colors: ['pink', 'white', 'yellow', 'purple', 'orange'], shape: 'tulip' },
  { id: 'peony', nameCn: '芍药', nameEn: 'Peony', category: 'focal', colors: ['pink', 'white', 'yellow'], shape: 'peony' },
  { id: 'lily', nameCn: '百合', nameEn: 'Lily', category: 'focal', colors: ['pink', 'white', 'orange'], shape: 'lily' },
  { id: 'gerbera', nameCn: '非洲菊', nameEn: 'Gerbera', category: 'focal', colors: ['pink', 'white', 'yellow', 'orange'], shape: 'gerbera' },
  { id: 'hydrangea', nameCn: '绣球', nameEn: 'Hydrangea', category: 'focal', colors: ['pink', 'white', 'purple'], shape: 'hydrangea' },

  // ── B. 配花 FILLER FLOWERS ──
  { id: 'baby-breath', nameCn: '满天星', nameEn: "Baby's Breath", category: 'filler', colors: ['pink', 'white'], shape: 'spray' },
  { id: 'chamomile', nameCn: '洋甘菊', nameEn: 'Chamomile', category: 'filler', colors: ['white', 'yellow'], shape: 'daisy' },
  { id: 'waxflower', nameCn: '蜡花', nameEn: 'Waxflower', category: 'filler', colors: ['pink', 'white', 'purple'], shape: 'wax' },
  { id: 'statice', nameCn: '补血草', nameEn: 'Statice', category: 'filler', colors: ['pink', 'white', 'yellow', 'purple'], shape: 'statice' },

  // ── C. 叶材 GREENERY ──
  { id: 'eucalyptus', nameCn: '尤加利叶', nameEn: 'Eucalyptus', category: 'greenery', colors: ['white'], shape: 'eucalyptus' },
  { id: 'eucalyptus-berry', nameCn: '尤加利果', nameEn: 'Eucalyptus Berry', category: 'greenery', colors: ['white'], shape: 'berry' },
  { id: 'fern', nameCn: '蕨叶', nameEn: 'Fern', category: 'greenery', colors: ['white'], shape: 'fern' },
]

export const FLOWER_CATEGORIES = [
  { id: 'focal', cn: '主花', en: 'FOCAL FLOWERS' },
  { id: 'filler', cn: '配花', en: 'FILLER FLOWERS' },
  { id: 'greenery', cn: '叶材', en: 'GREENERY' },
] as const

export const getFlowerDef = (id: string) => FLOWERS.find((f) => f.id === id)
