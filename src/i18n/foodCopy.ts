import type { Language } from './translations'

type FoodCopy = {
  title: string
  subtitle: string
  search: string
  portion: string
  more: string
  empty: string
  all: string
  lookup: string
  blogTitle: string
  blogIntro: string
  updated: string
  sources: string
  guide: string
}
export const foodCopy: Record<Language, FoodCopy> = {
  en: {
    title: 'Southeast Asian food calories',
    subtitle: 'Find a dish and adjust the portion. Each estimate uses one published recipe or serving. Ingredients, sauces and cooking oil can change the total.',
    search: 'Search for nasi lemak, laksa, pho…',
    portion: 'Portion',
    more: 'More dishes',
    empty: 'No dishes found. Try a shorter name.',
    all: 'All food guides',
    lookup: 'Explore food calories',
    blogTitle: 'Calorie guides for Malaysian and Singaporean food',
    blogIntro: 'Compare hawker meals, check portions and learn how to log local dishes in a food diary.',
    updated: 'Updated',
    sources: 'Sources',
    guide: 'Serving guide',
  },
  zh: {
    title: '东南亚美食热量查询',
    subtitle: '输入菜名，选择吃了多少。每项按资料中的一份食物换算，实际热量会随配料、酱汁和用油量变化。',
    search: '搜索椰浆饭、叻沙、鸡饭…',
    portion: '分量',
    more: '更多菜品',
    empty: '没找到这道菜，试试更短的菜名。',
    all: '全部饮食指南',
    lookup: '查询本地美食热量',
    blogTitle: '马来西亚和新加坡美食热量指南',
    blogIntro: '从小贩中心到杂饭档，查常见食物的卡路里，学会估算分量和记录每一餐。',
    updated: '更新于',
    sources: '资料来源',
    guide: '分量指南',
  },
  ms: {
    title: 'Kalori makanan Asia Tenggara',
    subtitle: 'Cari hidangan dan pilih saiz sajian. Anggaran berdasarkan contoh yang diterbitkan. Bahan, kuah dan minyak boleh mengubah jumlah kalori.',
    search: 'Cari nasi lemak, laksa, pho…',
    portion: 'Saiz sajian',
    more: 'Lagi hidangan',
    empty: 'Tiada padanan. Cuba nama yang lebih ringkas.',
    all: 'Semua panduan makanan',
    lookup: 'Semak kalori makanan',
    blogTitle: 'Panduan kalori makanan Malaysia dan Singapura',
    blogIntro: 'Bandingkan makanan gerai, anggarkan saiz hidangan dan catat makanan tempatan dalam diari anda.',
    updated: 'Dikemas kini',
    sources: 'Sumber',
    guide: 'Panduan saiz sajian',
  },
  id: {
    title: 'Kalori makanan Asia Tenggara',
    subtitle: 'Cari makanan dan pilih porsinya. Angka dihitung dari contoh sajian yang diterbitkan. Bahan, saus dan minyak memengaruhi kalori.',
    search: 'Cari nasi lemak, laksa, pho…',
    portion: 'Porsi',
    more: 'Hidangan lainnya',
    empty: 'Hidangan tidak ditemukan. Coba nama yang lebih singkat.',
    all: 'Semua panduan makanan',
    lookup: 'Cek kalori makanan',
    blogTitle: 'Panduan kalori makanan Malaysia dan Singapura',
    blogIntro: 'Bandingkan makanan kaki lima, perkirakan porsi dan catat hidangan lokal dalam jurnal makan.',
    updated: 'Diperbarui',
    sources: 'Sumber',
    guide: 'Panduan porsi',
  },
  vi: {
    title: 'Tra cứu calo món ăn Đông Nam Á',
    subtitle: 'Tìm món và chọn khẩu phần. Ước tính dựa trên một khẩu phần đã công bố. Nguyên liệu, nước sốt và dầu ăn có thể làm thay đổi lượng calo.',
    search: 'Tìm nasi lemak, laksa, phở…',
    portion: 'Khẩu phần',
    more: 'Xem thêm món',
    empty: 'Không tìm thấy món. Hãy thử tên ngắn hơn.',
    all: 'Tất cả hướng dẫn',
    lookup: 'Tra cứu calo món ăn',
    blogTitle: 'Cẩm nang calo món ăn Malaysia và Singapore',
    blogIntro: 'So sánh các món ăn đường phố, ước lượng khẩu phần và ghi nhật ký bữa ăn.',
    updated: 'Cập nhật',
    sources: 'Nguồn',
    guide: 'Hướng dẫn khẩu phần',
  },
  th: {
    title: 'แคลอรีอาหารเอเชียตะวันออกเฉียงใต้',
    subtitle: 'ค้นหาเมนูแล้วเลือกปริมาณที่กิน ตัวเลขคำนวณจากตัวอย่างที่เผยแพร่ ส่วนผสม น้ำราดและน้ำมันทำให้พลังงานต่างกันได้',
    search: 'ค้นหา นาซิเลอมัก ลักซา เฝอ…',
    portion: 'ปริมาณ',
    more: 'ดูเมนูเพิ่มเติม',
    empty: 'ไม่พบเมนู ลองใช้ชื่อที่สั้นลง',
    all: 'ดูคู่มืออาหารทั้งหมด',
    lookup: 'ค้นหาแคลอรีอาหาร',
    blogTitle: 'คู่มือแคลอรีอาหารมาเลเซียและสิงคโปร์',
    blogIntro: 'เปรียบเทียบอาหารริมทาง กะปริมาณอาหาร และเรียนรู้วิธีบันทึกเมนูท้องถิ่นในแต่ละมื้อ',
    updated: 'อัปเดต',
    sources: 'แหล่งข้อมูล',
    guide: 'คู่มือปริมาณอาหาร',
  },
}
