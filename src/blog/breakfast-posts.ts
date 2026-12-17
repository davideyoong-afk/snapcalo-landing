import type { Post } from './posts'
import type { Language } from '../i18n/translations'

type Copy = Pick<Post, 'title' | 'excerpt' | 'blocks'>

const roti: Record<Language, Copy> = {
  "en": {
    "title": "Roti Canai and Prata Calories: Remember the Curry",
    "excerpt": "One plain prata, an egg-filled roti and a plate with extra curry are different breakfasts. Learn what a published calorie figure covers and how to record the meal you actually eat.",
    "blocks": [
      {
        "type": "p",
        "text": "At a mamak breakfast in Malaysia, roti arrives with little bowls of curry or dhal. At a Singapore prata stall, you might order a plain piece and an egg prata, then add a drink. A food diary entry simply labelled “roti” can leave out much of that order."
      },
      {
        "type": "p",
        "text": "The practical question is not just how many calories are in roti canai or prata. It is what the selected food entry includes, and how much of the complete meal you ate."
      },
      {
        "type": "h2",
        "text": "Start with a portion, not a universal number"
      },
      {
        "type": "p",
        "text": "HealthXchange, in collaboration with dietitians at KK Women's and Children's Hospital, lists **209 kcal for a 70g plain roti prata reference serving**. Its description specifies a wheat-flour dough fried with ghee. The accompanying curry needs attention too. [HealthXchange and KKH Indian-breads guide](https://www.healthxchange.sg/food-nutrition/food-tips/best-worst-singapore-hawker-indian-breads-prata-mutton-murtabak)"
      },
      {
        "type": "p",
        "text": "That is a useful reference, not a fixed calorie count for every piece of roti canai sold in Malaysia or every prata in Singapore. A larger piece or a different recipe may not match it. Keep the food description and reference weight attached to the figure when comparing it with your order."
      },
      {
        "type": "p",
        "text": "If you cannot weigh a stall-made roti, do not invent an exact weight. Record the number and type you ate, and recognise that the resulting calorie figure remains an estimate."
      },
      {
        "type": "h2",
        "text": "Choose the right bread entry"
      },
      {
        "type": "p",
        "text": "Before accepting a result, distinguish plain roti or prata from egg, cheese, banana or another filled version. Also check whether an entry means one piece or a whole set."
      },
      {
        "type": "p",
        "text": "For an order of one plain piece and one egg piece, record those two different items rather than treating both as plain. If the filled-bread entry already includes its filling, adding that same egg or cheese separately would count it twice. Add a separate item only when it represents something extra you actually ate."
      },
      {
        "type": "p",
        "text": "NIDDK distinguishes the amount you choose to eat from a labelled serving size. That helps explain why a reference quantity and your breakfast need not be identical. [NIDDK food portions guide](https://www.niddk.nih.gov/health-information/weight-management/just-enough-food-portions)"
      },
      {
        "type": "h2",
        "text": "Check what happened to the curry"
      },
      {
        "type": "p",
        "text": "A small dip, a bowl finished with a spoon and a plate covered in gravy should not automatically receive the same entry. Note which accompaniment you had, roughly how much you used and whether you left most of it behind."
      },
      {
        "type": "p",
        "text": "Read the bread entry before adding curry. A “prata with curry” set may already cover it; a plain-bread entry may not. The aim is to include what was eaten once, without leaving the accompaniment out or adding it twice."
      },
      {
        "type": "p",
        "text": "Do not assume all curries share one recipe, or that a photograph can measure their cooking fat. If the ingredients or quantity are uncertain, keep that uncertainty in your estimate instead of assigning a precise amount from appearance alone."
      },
      {
        "type": "h2",
        "text": "Count toppings and the drink"
      },
      {
        "type": "p",
        "text": "Check the rest of the table: sugar sprinkled over the bread, condensed milk, a separate egg, a side of meat or a second order. These belong in the meal record if you ate them and they are not already included in the selected entry."
      },
      {
        "type": "p",
        "text": "Then remember the drink. Teh tarik, kopi and water are different orders; specify what you actually had, including additions where known. Photographing only the bread makes it easy to forget the cup beside it."
      },
      {
        "type": "h2",
        "text": "Take a useful photo, then review the result"
      },
      {
        "type": "p",
        "text": "Before eating, capture the bread, curry bowls and other food clearly. If the plate contains several pieces, keep them distinguishable where possible. This gives you a visual reminder of the order rather than proof of its exact nutritional content."
      },
      {
        "type": "p",
        "text": "SnapCalo estimates calories, protein, carbohydrates and fat from food photos and supports a meal diary. Review the recognised items and portions against the order before saving. A photo estimate cannot reveal the stall's complete recipe or exactly how much oil went into the bread."
      },
      {
        "type": "h2",
        "text": "Finish with what you ate"
      },
      {
        "type": "p",
        "text": "If you share a piece or leave some behind, record your own amount. Include a later extra order too. You do not need to reconstruct each mouthful: a consistent description of the bread, accompaniments and drink is a more useful starting point than an unexplained total."
      },
      {
        "type": "p",
        "text": "At your next roti breakfast, check four things before saving: **bread type, amount eaten, curry and extras**. Serving size and preparation affect the estimate. [Explore SnapCalo and its download options](https://www.snapcalo.me/#download)."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "list",
        "items": [
          "[HealthXchange and KKH Indian-breads guide](https://www.healthxchange.sg/food-nutrition/food-tips/best-worst-singapore-hawker-indian-breads-prata-mutton-murtabak): the specific plain-prata reference serving and the relevance of its accompanying curry.",
          "[NIDDK: Food Portions](https://www.niddk.nih.gov/health-information/weight-management/just-enough-food-portions): portion versus serving size, and keeping a record of the amount eaten."
        ]
      }
    ]
  },
  "zh": {
    "title": "印度煎饼卡路里：Roti Canai、Prata 和咖喱怎么记录",
    "excerpt": "一片原味煎饼、加蛋煎饼和多淋咖喱的一盘，并不是同样的早餐。先看公开热量数据包含什么，再记录自己实际吃下的整餐。",
    "blocks": [
      {
        "type": "p",
        "text": "在马来西亚 mamak 吃早餐，roti canai 往往配着几小碗咖喱或 dhal 豆咖喱。在新加坡 prata 档口，你可能点一片原味、一片加蛋，再配一杯饮料。饮食日记如果只写“roti”，就容易漏掉这一餐的其他部分。"
      },
      {
        "type": "p",
        "text": "实用的问题不只是“一片印度煎饼有多少卡路里”，还包括：所选食物条目已经算了什么？自己究竟吃了多少？"
      },
      {
        "type": "h2",
        "text": "先看参考份量，不要套用统一数字"
      },
      {
        "type": "p",
        "text": "HealthXchange 与新加坡竹脚妇幼医院营养师合作提供的指南，列出 **70克原味 roti prata 的参考热量为209大卡**，描述的是用酥油煎制的面饼。搭配的咖喱也需要另外留意。[HealthXchange 与 KKH 印度面饼指南](https://www.healthxchange.sg/food-nutrition/food-tips/best-worst-singapore-hawker-indian-breads-prata-mutton-murtabak)"
      },
      {
        "type": "p",
        "text": "这个数值可以参考，但不代表马来西亚每家档口的 roti canai，或新加坡每片 prata 都一样。较大的一片、不同配方和不同做法，都可能与参考条目不符。比较时，要把食物描述和参考重量一起看。"
      },
      {
        "type": "p",
        "text": "无法称重时，不用硬编一个精确克数。先记录吃了几片、是哪一种，并保留热量估算的不确定性。"
      },
      {
        "type": "h2",
        "text": "选对原味或加料条目"
      },
      {
        "type": "p",
        "text": "接受识别结果前，先分清原味、加蛋、芝士、香蕉或其他加料版本，也看看条目代表一片还是整套。"
      },
      {
        "type": "p",
        "text": "如果点了一片原味和一片加蛋，就分别记录，不要把两片都当作原味。若加料条目已包括里面的蛋或芝士，再单独加入相同配料，就会重复计算。只有真正额外加上并吃下的食物，才需要另外记录。"
      },
      {
        "type": "p",
        "text": "NIDDK 将自己选择吃下的量，与标签所列的一份作出区分。这也说明，参考份量不一定等于你的早餐份量。[NIDDK 食物份量指南](https://www.niddk.nih.gov/health-information/weight-management/just-enough-food-portions)"
      },
      {
        "type": "h2",
        "text": "看看咖喱实际吃了多少"
      },
      {
        "type": "p",
        "text": "轻轻蘸一点、把一碗喝完，或整盘淋满咖喱，不宜直接套用相同条目。留意配的是哪一种，大概用了多少，以及是否剩下大部分。"
      },
      {
        "type": "p",
        "text": "加入咖喱前，先读煎饼条目的描述：“prata with curry” 套餐可能已经包括咖喱，单独原味煎饼的条目则可能没有。目标是把吃下的部分各记录一次，避免遗漏或重复。"
      },
      {
        "type": "p",
        "text": "不同咖喱不能默认使用相同配方，照片也量不出其中的烹调用油。若不知道成分或用量，就保留估算性质，不要仅凭外观编出精确数字。"
      },
      {
        "type": "h2",
        "text": "配料和饮料也要检查"
      },
      {
        "type": "p",
        "text": "再看一下桌上有没有撒糖、炼奶、另外加的蛋、肉类配菜，或后来追加的一片。若实际吃了，而且所选条目尚未包含，就应加入记录。"
      },
      {
        "type": "p",
        "text": "饮料也别忘记。Teh tarik、kopi 和白水是不同订单；按实际喝的内容记录，知道的添加物也一起算。只拍面饼，很容易忘记旁边的杯子。"
      },
      {
        "type": "h2",
        "text": "拍清楚，再检查识别结果"
      },
      {
        "type": "p",
        "text": "开动前，把面饼、咖喱碗和其他食物拍清楚。有多片煎饼时，尽可能让它们看得出来。照片可以帮助回想订单，但不能证明整餐的精确营养含量。"
      },
      {
        "type": "p",
        "text": "SnapCalo 可以从食物照片估算热量、蛋白质、碳水化合物和脂肪，并记录饮食日记。保存前，把识别到的食物和份量与实际订单对照一次。照片估算无法还原档口的完整配方，也不能精确测出煎饼用了多少油。"
      },
      {
        "type": "h2",
        "text": "最后按自己吃下的内容记录"
      },
      {
        "type": "p",
        "text": "和别人分食，或没有吃完时，记录自己的那部分；后来追加的食物也别漏掉。不需要回想每一口，先把面饼、配菜和饮料描述清楚，会比一个没有说明的总数更方便日后回顾。"
      },
      {
        "type": "p",
        "text": "下次吃印度煎饼，保存前检查四项：**煎饼种类、实际吃的量、咖喱和加料**。份量与做法都会影响估算。[了解 SnapCalo 和下载方式](https://www.snapcalo.me/#download)。"
      },
      {
        "type": "h2",
        "text": "参考来源"
      },
      {
        "type": "list",
        "items": [
          "[HealthXchange 与 KKH 印度面饼指南](https://www.healthxchange.sg/food-nutrition/food-tips/best-worst-singapore-hawker-indian-breads-prata-mutton-murtabak)：特定原味 prata 参考份量，以及搭配咖喱需要留意的说明。",
          "[NIDDK 食物份量指南](https://www.niddk.nih.gov/health-information/weight-management/just-enough-food-portions)：实际进食量与标签份量的区别，以及记录进食量的方法。"
        ]
      }
    ]
  },
  "ms": {
    "title": "Berapa kalori roti canai dengan kuah kari?",
    "excerpt": "Sepinggan roti kosong dan roti telur dengan kuah banjir berbeza daripada dua keping roti kosong. Semak apa yang termasuk dalam kiraan sarapan anda.",
    "blocks": [
      {
        "type": "h2",
        "text": "Berapa besar sekeping roti?"
      },
      {
        "type": "p",
        "text": "Di kedai mamak, roti boleh sampai bersama kuah dhal dan kari ikan. Panduan HealthXchange dan KKH menyenaraikan **209 kcal bagi sekeping prata kosong 70 g** yang digoreng dengan minyak sapi. Gunakan angka itu sebagai rujukan untuk roti tersebut sahaja."
      },
      {
        "type": "p",
        "text": "Jika saiz roti di gerai anda berbeza, catat bilangan dan jenis yang dimakan. Tak perlu meneka berat tepat daripada gambar."
      },
      {
        "type": "h2",
        "text": "Roti telur dan kuah banjir"
      },
      {
        "type": "p",
        "text": "Jika anda memesan sekeping roti kosong dan sekeping roti telur, buat dua catatan berasingan. Telur yang sudah termasuk dalam roti telur tak perlu dikira lagi. Cara yang sama sesuai untuk inti keju atau pisang."
      },
      {
        "type": "p",
        "text": "Bezakan antara mencicah sedikit dengan menghabiskan semangkuk kuah. Semak sama ada catatan hidangan sudah termasuk kari sebelum menambahnya. Sukar untuk melihat jumlah minyak dalam kuah daripada foto."
      },
      {
        "type": "h2",
        "text": "Semak meja sebelum makan"
      },
      {
        "type": "p",
        "text": "Ambil gambar roti, mangkuk kuah dan minuman bersama dalam SnapCalo. Selepas makan, semak berapa banyak roti yang dikongsi, baki kuah, gula tambahan dan teh tarik yang diminum. Saiz hidangan dan cara memasak mempengaruhi anggaran."
      },
      {
        "type": "h2",
        "text": "Sumber"
      },
      {
        "type": "list",
        "items": [
          "[HealthXchange · KKH](https://www.healthxchange.sg/food-nutrition/food-tips/best-worst-singapore-hawker-indian-breads-prata-mutton-murtabak)",
          "[NIDDK](https://www.niddk.nih.gov/health-information/weight-management/just-enough-food-portions)"
        ]
      }
    ]
  },
  "id": {
    "title": "Kalori roti canai dan prata dengan kuah kari",
    "excerpt": "Satu roti polos dan satu roti telur perlu dicatat secara terpisah. Periksa juga seberapa banyak kuah kari yang Anda makan.",
    "blocks": [
      {
        "type": "h2",
        "text": "Cek ukuran roti di warung"
      },
      {
        "type": "p",
        "text": "Di kedai mamak Malaysia, roti sering disajikan bersama kari dan dhal. Di Singapura, Anda bisa memesan prata polos dan prata telur sekaligus. Panduan HealthXchange dan KKH mencantumkan **209 kkal untuk 70 g prata polos** yang digoreng dengan minyak samin."
      },
      {
        "type": "p",
        "text": "Jika tidak ada timbangan, catat jenis dan jumlah potong yang Anda makan. Ukuran dan resep di warung bisa berbeda dari contoh tersebut."
      },
      {
        "type": "h2",
        "text": "Apakah kuahnya sudah dihitung?"
      },
      {
        "type": "p",
        "text": "Jika Anda memilih entri prata telur, periksa apakah telur sudah termasuk sebelum menambahkannya lagi. Begitu pula untuk keju atau pisang. Cek juga apakah satu porsi berarti satu buah atau satu paket."
      },
      {
        "type": "p",
        "text": "Mencelupkan ujung roti tentu berbeda dengan menghabiskan semangkuk kari. Catat jenis kuah dan perkiraan jumlah yang dimakan. Tambahkan hanya jika entri roti belum mencakup kuah. Foto sulit menunjukkan banyaknya minyak dalam kari."
      },
      {
        "type": "h2",
        "text": "Ingat minuman dan tambahan"
      },
      {
        "type": "p",
        "text": "Foto seluruh pesanan di SnapCalo sebelum makan. Setelah selesai, cek sisa roti, kuah, tambahan gula atau susu kental manis, serta teh tarik. Sesuaikan dengan bagian Anda jika berbagi. Perkiraan kalori bergantung pada porsi dan cara memasak."
      },
      {
        "type": "h2",
        "text": "Sumber"
      },
      {
        "type": "list",
        "items": [
          "[HealthXchange · KKH](https://www.healthxchange.sg/food-nutrition/food-tips/best-worst-singapore-hawker-indian-breads-prata-mutton-murtabak)",
          "[NIDDK](https://www.niddk.nih.gov/health-information/weight-management/just-enough-food-portions)"
        ]
      }
    ]
  },
  "vi": {
    "title": "Roti canai và prata bao nhiêu calo khi ăn kèm cà ri?",
    "excerpt": "Một chiếc bánh thường và một chiếc nhân trứng cần hai mục riêng trong nhật ký. Phần cà ri bạn dùng cũng ảnh hưởng đến tổng năng lượng.",
    "blocks": [
      {
        "type": "h2",
        "text": "Xem khối lượng của chiếc bánh"
      },
      {
        "type": "p",
        "text": "Ở quán mamak tại Malaysia, roti thường đi kèm cà ri và đậu hầm dhal. Tại Singapore, bạn có thể gọi cả prata thường lẫn prata trứng. Tài liệu của HealthXchange và KKH ghi **209 kcal cho 70 g prata thường** chiên bằng bơ ghee."
      },
      {
        "type": "p",
        "text": "Bánh ở mỗi quán có thể khác nhau về kích thước và cách làm. Nếu không cân được, hãy ghi loại bánh và số chiếc đã ăn thay vì đoán số gam từ ảnh."
      },
      {
        "type": "h2",
        "text": "Kiểm tra nhân bánh và cà ri"
      },
      {
        "type": "p",
        "text": "Nếu mục prata trứng đã tính phần nhân, bạn chỉ cần thêm trứng khi gọi riêng một quả nữa. Cách này cũng áp dụng cho nhân phô mai hoặc chuối. Xem kỹ mục đã chọn tính cho một chiếc hay cả suất."
      },
      {
        "type": "p",
        "text": "Chấm vài miếng bánh khác với dùng hết một bát cà ri. Ghi loại sốt và lượng đã dùng. Nếu suất bánh đã tính cả cà ri, tránh cộng thêm lần nữa. Khó biết lượng dầu trong sốt qua ảnh."
      },
      {
        "type": "h2",
        "text": "Nhớ cả đồ uống"
      },
      {
        "type": "p",
        "text": "Chụp bánh cùng các bát sốt và đồ uống bằng SnapCalo. Sau bữa ăn, kiểm tra phần bánh đã chia, sốt còn lại, đường hoặc sữa đặc thêm vào và ly trà sữa teh tarik. Khẩu phần và cách chế biến đều ảnh hưởng đến ước tính."
      },
      {
        "type": "h2",
        "text": "Nguồn tham khảo"
      },
      {
        "type": "list",
        "items": [
          "[HealthXchange · KKH](https://www.healthxchange.sg/food-nutrition/food-tips/best-worst-singapore-hawker-indian-breads-prata-mutton-murtabak)",
          "[NIDDK](https://www.niddk.nih.gov/health-information/weight-management/just-enough-food-portions)"
        ]
      }
    ]
  },
  "th": {
    "title": "โรตีจาไนและปราตากินกับแกงกี่แคลอรี",
    "excerpt": "โรตีธรรมดาหนึ่งแผ่นกับโรตีใส่ไข่หนึ่งแผ่นควรบันทึกแยกกัน แล้วลองดูด้วยว่ากินน้ำแกงไปเท่าไร",
    "blocks": [
      {
        "type": "h2",
        "text": "เริ่มจากขนาดของแผ่นโรตี"
      },
      {
        "type": "p",
        "text": "ร้านมามักในมาเลเซียมักเสิร์ฟโรตีพร้อมแกงและดาลถั่ว ส่วนที่สิงคโปร์อาจสั่งปราตาธรรมดากับปราตาใส่ไข่มาพร้อมกัน ข้อมูลจาก HealthXchange และ KKH ระบุว่าปราตาธรรมดาทอดด้วยเนยกี **70 กรัม ให้พลังงาน 209 กิโลแคลอรี**"
      },
      {
        "type": "p",
        "text": "ขนาดและสูตรของแต่ละร้านต่างกัน ถ้าชั่งไม่ได้ ให้จดชนิดและจำนวนแผ่นที่กินโดยไม่ต้องเดาน้ำหนักจากรูป"
      },
      {
        "type": "h2",
        "text": "นับไส้กับน้ำแกงอย่างไร"
      },
      {
        "type": "p",
        "text": "ถ้ารายการโรตีใส่ไข่รวมไข่ไว้แล้ว ให้เพิ่มไข่อีกเฉพาะเมื่อสั่งแยกมากินเพิ่ม ใช้หลักเดียวกันกับชีสและกล้วย เช็กด้วยว่ารายการนั้นคิดต่อแผ่นหรือต่อชุด"
      },
      {
        "type": "p",
        "text": "การจิ้มแกงเล็กน้อยต่างจากการกินหมดถ้วย ลองจดชนิดแกงและปริมาณที่กิน ถ้าเลือกชุดที่รวมแกงแล้วก็ไม่ต้องบวกซ้ำ ภาพถ่ายบอกปริมาณน้ำมันในแกงได้ยาก"
      },
      {
        "type": "h2",
        "text": "อย่าลืมเครื่องดื่ม"
      },
      {
        "type": "p",
        "text": "ถ่ายรูปโรตี ถ้วยแกง และเครื่องดื่มด้วย SnapCalo ก่อนกิน แล้วทบทวนว่าแบ่งโรตีให้เพื่อนไปเท่าไร มีแกงเหลือไหม เติมน้ำตาลหรือนมข้นหวานหรือเปล่า และดื่มชาชักไปเท่าไร ค่าประมาณขึ้นอยู่กับปริมาณและวิธีทำ"
      },
      {
        "type": "h2",
        "text": "แหล่งข้อมูล"
      },
      {
        "type": "list",
        "items": [
          "[HealthXchange · KKH](https://www.healthxchange.sg/food-nutrition/food-tips/best-worst-singapore-hawker-indian-breads-prata-mutton-murtabak)",
          "[NIDDK](https://www.niddk.nih.gov/health-information/weight-management/just-enough-food-portions)"
        ]
      }
    ]
  }
}

const kaya: Record<Language, Copy> = {
  "en": {
    "title": "How many calories are in kaya toast with butter?",
    "excerpt": "Two slices of white bread with kaya and 10 g of butter come to about 258 kcal in this worked example. Here’s how to adjust it for the toast on your plate.",
    "blocks": [
      {
        "type": "p",
        "text": "Your kopitiam order arrives in four crisp fingers. You take a photo from above. The camera catches the golden edges beautifully, but the biggest clue to the butter portion is hiding between the slices."
      },
      {
        "type": "p",
        "text": "Pick up one finger and turn the cut edge towards you. Is there a thin smear or a cold slab running the length of the toast? That’s worth checking before you choose an entry in your food diary."
      },
      {
        "type": "h2",
        "text": "Start with the bread and kaya"
      },
      {
        "type": "p",
        "text": "Malaysia’s Ministry of Health lists a kaya sandwich at **185 kcal** for two slices of white bread weighing 60 g together and a tablespoon of kaya weighing 15 g. The entry covers bread and kaya only. We’ll use those ingredients as the starting point for toast made with the same amounts."
      },
      {
        "type": "p",
        "text": "If you make it at home, weigh the bread before toasting. At a stall, look at the original slices. One sandwich cut into four fingers still contains two slices. A thick single slice of roti bakar may need a different bread weight even if it also comes in four pieces."
      },
      {
        "type": "h2",
        "text": "How much does the butter add?"
      },
      {
        "type": "p",
        "text": "Anchor’s salted butter label gives 725 kcal per 100 g. Multiply the grams of butter by 7.25, then add 185 for the bread and kaya. These are example amounts for the whole sandwich, rounded to the nearest calorie."
      },
      {
        "type": "table",
        "head": [
          "Butter across both slices",
          "Butter alone",
          "Kaya toast"
        ],
        "rows": [
          [
            "5 g",
            "36 kcal",
            "221 kcal"
          ],
          [
            "10 g",
            "73 kcal",
            "258 kcal"
          ],
          [
            "15 g",
            "109 kcal",
            "294 kcal"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Moving from 5 g to 15 g adds about **73 kcal**. To get a feel for the difference, weigh a small pat once at home and spread it over your usual bread. Melted butter can soak in, so even a good photo can leave you guessing. If the stall uses margarine, use the label for that spread."
      },
      {
        "type": "h2",
        "text": "What if you shared the toast but kept the eggs?"
      },
      {
        "type": "p",
        "text": "Say you ate two of four evenly filled fingers from the 10 g example. Log about **129 kcal for your toast**. If you finished both soft-boiled eggs and your kopi, count both eggs and the full drink. Halving a breakfast set in your diary would halve those too."
      },
      {
        "type": "p",
        "text": "For a quick record, try “half a kaya butter sandwich, two soft-boiled eggs, one kopi C kosong”. Check whether your toast entry already includes butter before adding a separate pat. For the drink, see our [kopitiam drinks guide](https://www.snapcalo.me/blog/kopitiam-drinks-calories)."
      },
      {
        "type": "p",
        "text": "You can [download SnapCalo](https://www.snapcalo.me/#download) to estimate a meal from a photo and keep a food diary. Take the photo while the filling is still visible. Bread size, the amount of kaya and how the toast is prepared all affect the estimate."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "list",
        "items": [
          "[Ministry of Health Malaysia, food table, item 125, Sandwic kaya](https://www2.moh.gov.my/moh/resources/Penerbitan/Rujukan/NCD/NCD_Laporan/Final_GP_Lrgn_Mknn_Minuman_PBT_2021_compressed.pdf#page=42)",
          "[Anchor Salted Butter, nutrition information per 100 g](https://www.anchordairy.com/pacific/en/products/butter-and-spreads/anchor-salted-butter.html)"
        ]
      }
    ]
  },
  "zh": {
    "title": "咖椰牛油吐司多少大卡？先看两片面包中间",
    "excerpt": "用两片白面包、一汤匙咖椰和 10 克牛油来算，这份吐司约 258 大卡。如果你和朋友分着吃，鸡蛋和咖啡该怎么算？",
    "blocks": [
      {
        "type": "p",
        "text": "周末在咖啡店点一份咖椰牛油吐司，端上来四小条。由上往下拍，面包烤得多金黄一清二楚，夹了多少牛油却看不见。"
      },
      {
        "type": "p",
        "text": "趁牛油还没融化，拿起一条看看切面。里面是薄薄抹了一层，还是夹着一整片冰牛油？记早餐时，这个细节比盘子里有几块面包更有用。"
      },
      {
        "type": "h2",
        "text": "先算面包和咖椰"
      },
      {
        "type": "p",
        "text": "马来西亚卫生部的食物表里，一份咖椰三明治有两片共 60 克的白面包，加一汤匙约 15 克的咖椰，合计 **185 大卡**。这项只列了面包和咖椰。做吐司时，如果用料相同，就可以拿它来打底，再加牛油。"
      },
      {
        "type": "p",
        "text": "在家做，可以烤之前先称面包。在外面吃，先看原本用了几片。一份两片面包夹起来的吐司，切成四条，面包还是两片。换成厚切的单片烤面包，即使也切成四块，重量可能差很多。"
      },
      {
        "type": "h2",
        "text": "多夹一片牛油，差多少热量？"
      },
      {
        "type": "p",
        "text": "以 Anchor 有盐牛油包装上的营养资料为例，每 100 克有 725 大卡。把牛油克数乘以 7.25，再加上面包和咖椰的 185 大卡，就能算出以下三种分量。表里用的是整份吐司的牛油总量，结果四舍五入到整数。"
      },
      {
        "type": "table",
        "head": [
          "整份牛油用量",
          "牛油热量",
          "咖椰牛油吐司合计"
        ],
        "rows": [
          [
            "5 克",
            "36 大卡",
            "221 大卡"
          ],
          [
            "10 克",
            "73 大卡",
            "258 大卡"
          ],
          [
            "15 克",
            "109 大卡",
            "294 大卡"
          ]
        ]
      },
      {
        "type": "p",
        "text": "从 5 克加到 15 克，整份就多了约 **73 大卡**。想知道 5 克有多少，可以在家称一次，抹在平时吃的面包上看看。牛油融进面包后，很难单靠照片看出用量。如果店家用的是人造牛油，就要参考对应产品的营养标签。"
      },
      {
        "type": "h2",
        "text": "吐司一人一半，半生熟蛋自己吃完呢？"
      },
      {
        "type": "p",
        "text": "假设整份用了 10 克牛油，四条的馅料也分得均匀。你吃了其中两条，吐司这项就记约 **129 大卡**。如果两颗半生熟蛋都是你吃的，咖啡也喝完了，就另外记两颗蛋和一整杯咖啡。直接把套餐分量调成一半，连蛋和饮料也会少算一半。"
      },
      {
        "type": "p",
        "text": "早餐赶时间，可以先这样记下餐点——半份咖椰牛油吐司、两颗半生熟蛋、一杯 Kopi C Kosong。选食物条目时，看看里面是否已经包括牛油，免得算两次。饮料的区别可以参考[咖啡店饮料指南](https://www.snapcalo.me/zh/blog/kopitiam-drinks-calories)。"
      },
      {
        "type": "p",
        "text": "你可以[下载 SnapCalo](https://www.snapcalo.me/#download)，拍照估算餐点热量，记录每天吃过的食物。拍照时尽量让夹馅露出来。面包大小、咖椰用量和烤制做法都会影响估算结果。"
      },
      {
        "type": "h2",
        "text": "资料来源"
      },
      {
        "type": "list",
        "items": [
          "[马来西亚卫生部食物表第 125 项，咖椰三明治](https://www2.moh.gov.my/moh/resources/Penerbitan/Rujukan/NCD/NCD_Laporan/Final_GP_Lrgn_Mknn_Minuman_PBT_2021_compressed.pdf#page=42)",
          "[Anchor 有盐牛油每 100 克营养资料](https://www.anchordairy.com/pacific/en/products/butter-and-spreads/anchor-salted-butter.html)"
        ]
      }
    ]
  },
  "ms": {
    "title": "Berapa kalori roti bakar kaya dengan mentega?",
    "excerpt": "Dua keping roti putih dengan kaya dan 10 g mentega dianggarkan sekitar 258 kcal. Bagaimana jika anda berkongsi roti tetapi makan kedua-dua biji telur?",
    "blocks": [
      {
        "type": "h2",
        "text": "Lihat bahagian tepi roti"
      },
      {
        "type": "p",
        "text": "Empat potong di atas pinggan mungkin berasal daripada dua keping roti sahaja. Angkat satu potong sebelum mentega cair. Adakah mentega disapu nipis atau diselit dalam kepingan tebal?"
      },
      {
        "type": "p",
        "text": "Kementerian Kesihatan Malaysia menyenaraikan sandwic kaya dengan 60 g roti putih dan satu sudu makan kaya (15 g) pada **185 kcal**. Gunakan asas ini jika jumlah bahan sama. Di rumah, timbang roti sebelum dibakar."
      },
      {
        "type": "h2",
        "text": "Berapa banyak mentega?"
      },
      {
        "type": "p",
        "text": "Label mentega masin Anchor menyatakan 725 kcal setiap 100 g. Darab berat mentega dalam gram dengan 7.25 dan tambah 185. Jadual menggunakan jumlah mentega untuk seluruh sandwic, dibundarkan kepada kcal terdekat."
      },
      {
        "type": "table",
        "head": [
          "Jumlah mentega",
          "Mentega sahaja",
          "Roti bakar kaya"
        ],
        "rows": [
          [
            "5 g",
            "36 kcal",
            "221 kcal"
          ],
          [
            "10 g",
            "73 kcal",
            "258 kcal"
          ],
          [
            "15 g",
            "109 kcal",
            "294 kcal"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Perbezaan antara 5 g dengan 15 g ialah kira-kira 73 kcal. Jika kedai menggunakan marjerin, rujuk label marjerin itu. Mentega cair yang meresap ke dalam roti sukar diukur melalui gambar."
      },
      {
        "type": "h2",
        "text": "Kongsi roti sahaja"
      },
      {
        "type": "p",
        "text": "Jika inti sekata dan anda makan dua daripada empat potong dengan jumlah mentega asal 10 g, catat kira-kira **129 kcal** untuk roti. Jika anda habiskan dua biji telur separuh masak dan segelas kopi C kosong, rekod kedua-duanya sepenuhnya."
      },
      {
        "type": "p",
        "text": "Ambil foto bahagian inti dalam SnapCalo. Semak sama ada mentega sudah dikira. Saiz roti, jumlah kaya dan cara penyediaan mempengaruhi anggaran."
      },
      {
        "type": "h2",
        "text": "Sumber"
      },
      {
        "type": "list",
        "items": [
          "[KKM · Sandwic kaya](https://www2.moh.gov.my/moh/resources/Penerbitan/Rujukan/NCD/NCD_Laporan/Final_GP_Lrgn_Mknn_Minuman_PBT_2021_compressed.pdf#page=42)",
          "[Anchor · Salted Butter](https://www.anchordairy.com/pacific/en/products/butter-and-spreads/anchor-salted-butter.html)"
        ]
      }
    ]
  },
  "id": {
    "title": "Berapa kalori roti bakar srikaya dengan mentega?",
    "excerpt": "Dua lembar roti tawar dengan selai srikaya dan 10 g mentega menghasilkan sekitar 258 kkal dalam contoh ini. Begini cara menghitung porsi Anda.",
    "blocks": [
      {
        "type": "h2",
        "text": "Periksa lapisan di tengah roti"
      },
      {
        "type": "p",
        "text": "Empat potong kecil di piring bisa berasal dari dua lembar roti. Lihat sisi potongannya sebelum mentega mencair. Apakah hanya ada olesan tipis atau sepotong mentega tebal?"
      },
      {
        "type": "p",
        "text": "Kementerian Kesehatan Malaysia mencatat **185 kkal** untuk dua lembar roti tawar seberat total 60 g dan satu sendok makan selai srikaya (15 g). Gunakan angka ini jika bahannya sama. Timbang roti sebelum dipanggang bila membuatnya sendiri."
      },
      {
        "type": "h2",
        "text": "Tambahkan mentega untuk seluruh porsi"
      },
      {
        "type": "p",
        "text": "Label mentega asin Anchor mencantumkan 725 kkal per 100 g. Kalikan berat mentega dalam gram dengan 7,25 lalu tambahkan 185. Hasil di tabel dibulatkan ke kkal terdekat."
      },
      {
        "type": "table",
        "head": [
          "Total mentega",
          "Mentega saja",
          "Roti bakar srikaya"
        ],
        "rows": [
          [
            "5 g",
            "36 kcal",
            "221 kcal"
          ],
          [
            "10 g",
            "73 kcal",
            "258 kcal"
          ],
          [
            "15 g",
            "109 kcal",
            "294 kcal"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Selisih antara 5 g dan 15 g sekitar 73 kkal. Mentega yang meresap sulit diukur dari foto. Jika kedai memakai margarin, gunakan label produk tersebut."
      },
      {
        "type": "h2",
        "text": "Berbagi roti, makan telur sendiri"
      },
      {
        "type": "p",
        "text": "Jika isi merata dan Anda makan dua dari empat potong pada contoh 10 g mentega, catat sekitar **129 kkal** untuk roti. Tetap catat dua telur setengah matang dan segelas kopi C kosong jika Anda menghabiskan semuanya."
      },
      {
        "type": "p",
        "text": "Foto bagian tengah roti dengan SnapCalo dan cek apakah mentega sudah termasuk agar tidak dihitung dua kali. Ukuran roti, banyaknya selai dan cara memasak memengaruhi perkiraan."
      },
      {
        "type": "h2",
        "text": "Sumber"
      },
      {
        "type": "list",
        "items": [
          "[KKM · Sandwic kaya](https://www2.moh.gov.my/moh/resources/Penerbitan/Rujukan/NCD/NCD_Laporan/Final_GP_Lrgn_Mknn_Minuman_PBT_2021_compressed.pdf#page=42)",
          "[Anchor · Salted Butter](https://www.anchordairy.com/pacific/en/products/butter-and-spreads/anchor-salted-butter.html)"
        ]
      }
    ]
  },
  "vi": {
    "title": "Bánh mì nướng bơ kaya bao nhiêu calo?",
    "excerpt": "Hai lát bánh mì trắng kẹp mứt kaya và 10 g bơ có khoảng 258 kcal theo ví dụ dưới đây. Nếu chỉ ăn nửa phần bánh thì tính thế nào?",
    "blocks": [
      {
        "type": "h2",
        "text": "Nhìn vào mặt cắt của bánh"
      },
      {
        "type": "p",
        "text": "Bốn miếng bánh nhỏ trên đĩa có thể được cắt từ hai lát bánh mì. Trước khi bơ tan, hãy nhìn xem bên trong là một lớp bơ phết mỏng hay một miếng bơ dày."
      },
      {
        "type": "p",
        "text": "Bộ Y tế Malaysia ghi **185 kcal** cho hai lát bánh mì trắng tổng cộng 60 g và một thìa canh mứt kaya (15 g). Có thể dùng mốc này nếu nguyên liệu tương đương. Ở nhà, hãy cân bánh trước khi nướng."
      },
      {
        "type": "h2",
        "text": "Tính lượng bơ cho cả chiếc bánh"
      },
      {
        "type": "p",
        "text": "Nhãn bơ mặn Anchor ghi 725 kcal trên 100 g. Nhân số gam bơ với 7,25 rồi cộng 185. Bảng dưới đây làm tròn đến đơn vị kcal."
      },
      {
        "type": "table",
        "head": [
          "Tổng lượng bơ",
          "Riêng bơ",
          "Bánh mì nướng bơ kaya"
        ],
        "rows": [
          [
            "5 g",
            "36 kcal",
            "221 kcal"
          ],
          [
            "10 g",
            "73 kcal",
            "258 kcal"
          ],
          [
            "15 g",
            "109 kcal",
            "294 kcal"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Dùng 15 g thay vì 5 g bơ làm tăng khoảng 73 kcal. Bơ tan ngấm vào bánh nên khó ước lượng qua ảnh. Nếu quán dùng bơ thực vật, hãy tham khảo nhãn của sản phẩm đó."
      },
      {
        "type": "h2",
        "text": "Chỉ chia phần bánh"
      },
      {
        "type": "p",
        "text": "Với ví dụ 10 g bơ, nếu nhân dàn đều và bạn ăn hai trong bốn miếng, hãy ghi khoảng **129 kcal** cho bánh. Nếu ăn hết hai quả trứng lòng đào và uống hết một ly kopi C kosong, hãy ghi đủ cả hai món."
      },
      {
        "type": "p",
        "text": "Chụp phần nhân bằng SnapCalo và kiểm tra xem mục bánh đã bao gồm bơ chưa. Kích thước lát bánh, lượng mứt và cách chế biến đều ảnh hưởng đến ước tính."
      },
      {
        "type": "h2",
        "text": "Nguồn tham khảo"
      },
      {
        "type": "list",
        "items": [
          "[KKM · Sandwic kaya](https://www2.moh.gov.my/moh/resources/Penerbitan/Rujukan/NCD/NCD_Laporan/Final_GP_Lrgn_Mknn_Minuman_PBT_2021_compressed.pdf#page=42)",
          "[Anchor · Salted Butter](https://www.anchordairy.com/pacific/en/products/butter-and-spreads/anchor-salted-butter.html)"
        ]
      }
    ]
  },
  "th": {
    "title": "ขนมปังปิ้งไส้กายากับเนยกี่แคลอรี",
    "excerpt": "ขนมปังขาวสองแผ่นใส่สังขยากายาและเนย 10 กรัม ให้พลังงานประมาณ 258 กิโลแคลอรีในตัวอย่างนี้ มาดูวิธีคิดเมื่อแบ่งกันกิน",
    "blocks": [
      {
        "type": "h2",
        "text": "ดูไส้ตรงรอยตัด"
      },
      {
        "type": "p",
        "text": "ขนมปังสี่ชิ้นบนจานอาจมาจากขนมปังเพียงสองแผ่น ลองดูรอยตัดก่อนเนยละลายว่าด้านในทาเนยบาง ๆ หรือสอดเนยไว้เป็นชิ้นหนา"
      },
      {
        "type": "p",
        "text": "กระทรวงสาธารณสุขมาเลเซียระบุว่าขนมปังขาวสองแผ่นหนักรวม 60 กรัม กับสังขยากายาหนึ่งช้อนโต๊ะ (15 กรัม) ให้พลังงาน **185 กิโลแคลอรี** ใช้ตัวเลขนี้ได้เมื่อปริมาณใกล้เคียงกัน ถ้าทำที่บ้านให้ชั่งขนมปังก่อนปิ้ง"
      },
      {
        "type": "h2",
        "text": "คิดเนยทั้งคู่รวมกัน"
      },
      {
        "type": "p",
        "text": "ฉลากเนยเค็ม Anchor ระบุ 725 กิโลแคลอรีต่อ 100 กรัม นำน้ำหนักเนยเป็นกรัมคูณ 7.25 แล้วบวก 185 ตารางนี้ปัดค่าเป็นจำนวนเต็ม"
      },
      {
        "type": "table",
        "head": [
          "เนยทั้งหมด",
          "เฉพาะเนย",
          "ขนมปังกายาใส่เนย"
        ],
        "rows": [
          [
            "5 g",
            "36 kcal",
            "221 kcal"
          ],
          [
            "10 g",
            "73 kcal",
            "258 kcal"
          ],
          [
            "15 g",
            "109 kcal",
            "294 kcal"
          ]
        ]
      },
      {
        "type": "p",
        "text": "เนย 15 กรัมกับ 5 กรัมต่างกันประมาณ 73 กิโลแคลอรี เมื่อเนยละลายซึมลงขนมปังแล้วจะกะปริมาณจากภาพได้ยาก ถ้าร้านใช้มาการีนให้ดูฉลากของผลิตภัณฑ์นั้น"
      },
      {
        "type": "h2",
        "text": "แบ่งเฉพาะขนมปัง"
      },
      {
        "type": "p",
        "text": "ในตัวอย่างที่ใช้เนย 10 กรัม ถ้าไส้กระจายเท่ากันและคุณกินสองจากสี่ชิ้น ให้บันทึกขนมปังประมาณ **129 กิโลแคลอรี** แต่ถ้ากินไข่ลวกสองฟองและดื่มกาแฟโกปีซีโกซงหมดแก้ว ให้บันทึกทั้งสองรายการเต็มจำนวน"
      },
      {
        "type": "p",
        "text": "ถ่ายรูปให้เห็นไส้ด้วย SnapCalo แล้วเช็กว่ารายการขนมปังรวมเนยแล้วหรือยัง ขนาดขนมปัง ปริมาณกายา และวิธีทำมีผลต่อค่าประมาณ"
      },
      {
        "type": "h2",
        "text": "แหล่งข้อมูล"
      },
      {
        "type": "list",
        "items": [
          "[KKM · Sandwic kaya](https://www2.moh.gov.my/moh/resources/Penerbitan/Rujukan/NCD/NCD_Laporan/Final_GP_Lrgn_Mknn_Minuman_PBT_2021_compressed.pdf#page=42)",
          "[Anchor · Salted Butter](https://www.anchordairy.com/pacific/en/products/butter-and-spreads/anchor-salted-butter.html)"
        ]
      }
    ]
  }
}

const tags: Record<Language, string> = {
  "en": "Food guide",
  "zh": "美食指南",
  "ms": "Panduan makanan",
  "id": "Panduan makanan",
  "vi": "Cẩm nang ẩm thực",
  "th": "คู่มืออาหาร"
}

export function breakfastPosts(lang: Language): Post[] {
  return [
    { ...kaya[lang], slug: 'kaya-toast-calories-with-butter', image: '/blog/photo-kaya-toast.jpg',
      date: '2026-12-17', tag: tags[lang], readMinutes: 3, emoji: '🍞' },
    { ...roti[lang], slug: 'roti-canai-prata-calories-curry', image: '/blog/photo-roti-canai.jpg',
      date: '2026-12-17', tag: tags[lang], readMinutes: 4, emoji: '🫓' },
  ]
}
