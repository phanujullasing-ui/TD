// รายการผ้าทั้งหมดของร้าน TD
// อยากเพิ่มผ้าใหม่: คัดลอก 1 ก้อน { ... } ไปวางต่อท้าย แล้วแก้ข้อมูล
// อย่าลืมเครื่องหมาย , (จุลภาค) คั่นระหว่างก้อน
//
// ความหมายของแต่ละช่อง
//   name  = ชื่อผ้า
//   code  = รหัสผ้า
//   thumb = สเปกสั้น ๆ (ใช้ <br> ขึ้นบรรทัดใหม่ได้)
//   note  = จุดเด่น / เหมาะกับงานอะไร
//   group = กลุ่มสำหรับปุ่มกรอง ใช้ได้ 3 ค่า:
//           "comfort"  = เสื้อยืดและชุดลำลอง
//           "workwear" = เชิ้ต ยูนิฟอร์ม กระเป๋า
//           "fashion"  = เดรสและแฟชั่น
//   look  = ลายตัวอย่างผ้าบนการ์ด (ดูชื่อที่ใช้ได้ใน style.css ส่วน swatch-xxx)
//           เช่น cotton, twill, linen, satin, canvas, oxford, gauze, velvet, jersey, denim

const fabrics = [
  {
    name: "คอตตอนพรีเมียม",
    code: "TD-C32-01",
    thumb: "Cotton 100% Combed<br>32",
    note: "เหมาะสำหรับเสื้อยืด",
    group: "comfort",
    look: "cotton"
  },
  {
    name: "ผ้าทีซีลายสอง",
    code: "TD-TC21-02",
    thumb: "TC Twill 210 Lines",
    note: "เนื้อหนา ทนทาน",
    group: "workwear",
    look: "twill"
  },
  {
    name: "ผ้าโพลีลายลินิน",
    code: "TD-LP55-03",
    thumb: "Linen Looking<br>Polyester",
    note: "มินิมอล ไม่ยับง่าย",
    group: "fashion",
    look: "linen"
  },
  {
    name: "ผ้าซาตินเงาพิเศษ",
    code: "TD-SS99-04",
    thumb: "Silk Satin<br>High Gloss",
    note: "งานเดรส งานหรู",
    group: "fashion",
    look: "satin"
  },
  {
    name: "ผ้าแคนวาส 12 ออนซ์",
    code: "TD-CV12-05",
    thumb: "Canvas 12oz<br>Natural White",
    note: "สำหรับกระเป๋า-หมวก",
    group: "workwear",
    look: "canvas"
  },
  {
    name: "ผ้าอ็อกฟอร์ด",
    code: "TD-OX10-06",
    thumb: "Oxford Cotton<br>Soft Touch",
    note: "ตัดเสื้อเชิ้ตสวย",
    group: "workwear",
    look: "oxford"
  },
  {
    name: "ผ้าสาลู 2 ชั้น",
    code: "TD-DG07-07",
    thumb: "Double Gauze<br>Baby Grade",
    note: "นุ่มพิเศษ ผิวแพ้ง่าย",
    group: "comfort",
    look: "gauze"
  },
  {
    name: "ผ้ากำมะหยี่ยืด",
    code: "TD-VV22-08",
    thumb: "Velvet Stretch<br>Premium Grade",
    note: "เนื้อนุ่ม เงางาม",
    group: "fashion",
    look: "velvet"
  },
  {
    name: "ผ้าสแปนเด็กซ์",
    code: "TD-SP44-09",
    thumb: "Spandex Jersey<br>4-Way Stretch",
    note: "ยืดหยุ่นสูง คืนตัวดี",
    group: "comfort",
    look: "jersey"
  },
  {
    name: "ผ้ายีนส์ 10 ออนซ์",
    code: "TD-DM10-10",
    thumb: "Denim 10oz<br>Deep Blue",
    note: "ยีนส์เนื้อนิ่มใส่สบาย",
    group: "workwear",
    look: "denim"
  }
];
