import type { Language } from '../i18n/translations'

// Each kcal value belongs to the stated example, including its recipe and portion.
// Keep links pointed at the actual table or recipe, not a generic search page.
export const foodSources = {
  nasi: { label: 'KKM', href: 'https://hq.moh.gov.my/nutrition/wp-content/uploads/2024/10/KKM-Panduan-Penyajian-Hidangan-Sihat-Semasa-Mesyuarat-2024.pdf#page=15' },
  chicken: { label: 'HealthXchange', href: 'https://www.healthxchange.sg/food-nutrition/food-tips/best-worst-singapore-hawker-chinese-food-duck-rice-fishball-noodle' },
  char: { label: 'HealthXchange', href: 'https://www.healthxchange.sg/food-nutrition/food-tips/best-worst-singapore-hawker-chinese-food-dim-sum-char-kway-teow' },
  satay: { label: 'KKM', href: 'https://jknselangor.moh.gov.my/documents/pdf/2016/info/bank_kalori.pdf#page=15' },
  rice: { label: 'KKM', href: 'https://jknselangor.moh.gov.my/documents/pdf/2016/info/bank_kalori.pdf#page=4' },
  prata: { label: 'HealthXchange', href: 'https://www.healthxchange.sg/food-nutrition/food-tips/best-worst-singapore-hawker-indian-breads-prata-mutton-murtabak' },
  laksa: { label: 'HealthXchange', href: 'https://www.healthxchange.sg/food-nutrition/food-tips/best-worst-singapore-hawker-chinese-food-hokkien-mee-lor-mee' },
  pho: { label: 'MITC', href: 'https://mitc.edu.vn/wp-content/uploads/2022/11/So-23.pdf#page=87' },
  pad: { label: 'กรมอนามัย', href: 'https://nutrition2.anamai.moph.go.th/web-upload/6x22caac0452648c8dd1f534819ba2f16c/m_document/32006/14552/file_download/b1e88d991fb8a07533dfcbe1467774a6.pdf#page=9' },
  rendang: { label: 'KKM', href: 'https://jknselangor.moh.gov.my/documents/pdf/2016/info/bank_kalori.pdf#page=16' },
  goreng: { label: 'KKM', href: 'https://jknselangor.moh.gov.my/documents/pdf/2016/info/bank_kalori.pdf#page=3' },
  tom: { label: 'กรมอนามัย', href: 'https://km.anamai.moph.go.th/web-upload/53x55a084987dc6d8919ac62a437d2bcf15/m_magazine/35259/3166/file_download/83548409cefa56e2feae8e4d73d8fc94.pdf#page=9' },
}

type Names = Record<Language, string>
type Food = {
  source: keyof typeof foodSources
  name: Names
  grams?: number
  serving?: Names
  kcal: number
  aliases: string
  guide?: string
}

export const foods: Food[] = [
  {
    source: 'nasi', kcal: 400, grams: 230, guide: 'nasi-lemak-calories',
    name: { en: 'Nasi lemak', ms: 'Nasi lemak', id: 'Nasi lemak', zh: '椰浆饭', th: 'นาซิเลอมัก', vi: 'Cơm dừa nasi lemak' },
    aliases: 'coconut rice 椰漿飯',
  },
  {
    source: 'chicken', kcal: 607, grams: 382, guide: 'chicken-rice-calories-portion-guide',
    name: { en: 'Roast chicken rice', ms: 'Nasi ayam panggang', id: 'Nasi ayam panggang', zh: '烧鸡饭', th: 'ข้าวไก่ย่าง', vi: 'Cơm gà quay' },
    aliases: 'roasted chicken with skin chilli 燒雞飯',
  },
  {
    source: 'char', kcal: 744, grams: 384, guide: 'char-kway-teow-calories-half-plate',
    name: { en: 'Char kway teow', ms: 'Kuetiau goreng', id: 'Kwetiau goreng', zh: '炒粿条', th: 'ชาร์ก๋วยเตี๋ยว', vi: 'Hủ tiếu xào char kway teow' },
    aliases: 'char koay teow char kuey teow kway tiaw 炒粿條 炒河粉',
  },
  {
    source: 'satay', kcal: 200, grams: 80, guide: 'chicken-satay-calories-peanut-sauce',
    name: { en: 'Chicken satay', ms: 'Sate ayam', id: 'Sate ayam', zh: '鸡肉沙爹', th: 'ไก่สะเต๊ะ', vi: 'Gà satay' },
    aliases: 'satay ayam chicken skewers 雞肉沙爹',
  },
  {
    source: 'rice', kcal: 200, grams: 150, guide: 'white-rice-calories-per-bowl',
    name: { en: 'Cooked white rice', ms: 'Nasi putih', id: 'Nasi putih', zh: '熟白饭', th: 'ข้าวสวย', vi: 'Cơm trắng' },
    aliases: 'plain rice 米饭 白飯 白米饭',
  },
  {
    source: 'prata', kcal: 209, grams: 70,
    name: { en: 'Plain roti prata', ms: 'Roti prata kosong', id: 'Roti prata polos', zh: '原味印度煎饼', th: 'โรตีปราตาธรรมดา', vi: 'Roti prata không nhân' },
    aliases: 'roti kosong roti canai prata kosong 印度煎餅',
  },
  {
    source: 'laksa', kcal: 591, grams: 540,
    name: { en: 'Laksa lemak', ms: 'Laksa lemak', id: 'Laksa santan', zh: '椰浆叻沙', th: 'ลักซากะทิ', vi: 'Laksa nước cốt dừa' },
    aliases: 'coconut laksa laksa lemak 喇沙',
  },
  {
    source: 'pho', kcal: 456,
    name: { en: 'Beef pho', ms: 'Pho daging lembu', id: 'Pho sapi', zh: '越南熟牛肉河粉', th: 'เฝอเนื้อสุก', vi: 'Phở bò chín' },
    serving: { en: 'medium bowl', ms: 'mangkuk sederhana', id: 'mangkuk sedang', zh: '中碗', th: 'ชามกลาง', vi: 'tô vừa' },
    aliases: 'pho bo pho noodles phở bò 牛肉粉',
  },
  {
    source: 'pad', kcal: 486, grams: 281,
    name: { en: 'Prawn pad Thai', ms: 'Pad Thai udang', id: 'Pad Thai udang', zh: '鲜虾泰式炒河粉', th: 'ผัดไทยกุ้งสด', vi: 'Pad Thái tôm' },
    aliases: 'shrimp pad thai ผัดไท 泰式炒粉',
  },
  {
    source: 'rendang', kcal: 216, grams: 85,
    name: { en: 'Beef rendang', ms: 'Rendang daging', id: 'Rendang sapi', zh: '仁当牛肉', th: 'เรินดังเนื้อ', vi: 'Bò rendang' },
    aliases: 'rendang daging lembu 仁當牛肉',
  },
  {
    source: 'goreng', kcal: 637, grams: 330,
    name: { en: 'Nasi goreng', ms: 'Nasi goreng', id: 'Nasi goreng', zh: '炒饭', th: 'ข้าวผัดนาซีโกเร็ง', vi: 'Cơm chiên nasi goreng' },
    aliases: 'fried rice 炒飯',
  },
  {
    source: 'tom', kcal: 57.1,
    name: { en: 'Mushroom & prawn tom yum', ms: 'Tom yam cendawan dan udang', id: 'Tom yum jamur dan udang', zh: '鲜虾蘑菇冬阴功清汤', th: 'ต้มยำเห็ดกุ้งสด', vi: 'Canh tom yum tôm nấm' },
    serving: { en: '⅓ of recipe', ms: '⅓ resipi', id: '⅓ resep', zh: '食谱的三分之一', th: '⅓ ของสูตร', vi: '⅓ công thức' },
    aliases: 'tom yam goong tom yum kung 冬蔭功 冬炎汤',
  },
]

function normalise(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim()
}

export function filterFoods(query: string) {
  const terms = normalise(query).split(/\s+/)
  return foods.filter(food => {
    const index = normalise([food.aliases, ...Object.values(food.name)].join(' '))
    return terms.every(term => index.includes(term))
  })
}
