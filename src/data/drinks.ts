import type { DrinkDef } from '../types'

/** 8 款精品饮品配置，可在此自由修改菜单 */
export const DRINKS: DrinkDef[] = [
  { id: 'americano', nameCn: '美式', nameEn: 'Americano', group: 'COFFEE', desc: '清爽纯粹，唤醒感官。', liquid: '#6E4B36', foam: '#8A6248', topping: 'ice' },
  { id: 'latte', nameCn: '拿铁', nameEn: 'Caffè Latte', group: 'COFFEE', desc: '温柔奶香，经典之选。', liquid: '#A87B57', foam: '#F0E2CE', topping: 'foam' },
  { id: 'vanilla-latte', nameCn: '香草拿铁', nameEn: 'Vanilla Latte', group: 'COFFEE', desc: '香草的甜，轻轻落下。', liquid: '#B48A63', foam: '#F5E8D2', topping: 'foam' },
  { id: 'cappuccino', nameCn: '卡布奇诺', nameEn: 'Cappuccino', group: 'COFFEE', desc: '绵密奶泡，午后时光。', liquid: '#9A6E4C', foam: '#F7EADA', topping: 'foam' },
  { id: 'brown-sugar', nameCn: '黑糖珍珠奶茶', nameEn: 'Brown Sugar Milk Tea', group: 'MILK TEA', desc: '黑糖挂壁，Q弹珍珠。', liquid: '#C9A07C', foam: '#EAD5BC', topping: 'pearl' },
  { id: 'earl-grey', nameCn: '伯爵奶茶', nameEn: 'Earl Grey Milk Tea', group: 'MILK TEA', desc: '佛手柑香气，优雅回味。', liquid: '#C4A184', foam: '#EEDDCB', topping: 'foam' },
  { id: 'strawberry-matcha', nameCn: '草莓抹茶拿铁', nameEn: 'Strawberry Matcha Latte', group: 'SIGNATURE', desc: '草莓与抹茶的分层浪漫。', liquid: '#A9BE8D', foam: '#F3C9C9', topping: 'ice' },
  { id: 'rose-latte', nameCn: '玫瑰拿铁', nameEn: 'Rose Latte', group: 'SIGNATURE', desc: '玫瑰入杯，一口花开。', liquid: '#BA8A75', foam: '#F0D5D3', topping: 'rose' },
]

export const getDrink = (id: string | null) => DRINKS.find((d) => d.id === id)
