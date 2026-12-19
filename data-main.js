/* ============================================================
   Eslam & Ahmed — DATA FILE  /  ملف البيانات
   ------------------------------------------------------------
   كل حاجة في الموقع بتتعدل من هنا: الأسعار، الصور، الأسماء.
   مش محتاج تلمس أي ملف تاني.

   ١) تغيير صورة قطعة:
      حط صورتك في فولدر "products" بنفس الاسم
      (مثلاً products/leather-loafers.webp) وخلاص.
      أو غيّر قيمة img في القطعة نفسها.
      مقاس الصورة الأحسن: ٤٨٠×٦٠٠ بكسل (طول × عرض) وخلفية فاتحة.

   ٢) تغيير السعر:
      عدّل رقم price (بالجنيه المصري، من غير كلمة جنيه).

   ٣) صورة الموديل في الرول:
      حط صورتك في فولدر "models" وغيّر model في اللوك.
      الأفضل صورة PNG بخلفية شفافة، طولها ١١٣٨ وعرضها ٦٤٠.

   ٤) الأقسام الأربعة: في آخر الملف في SECTIONS.
      زوّد لوك جديد = انسخ أي لوك وعدّل.
      arShort = الاسم اللي يظهر على كارت القسم في الصفحة الرئيسية.
      gate = صورة الموديل اللي تظهر على كارت القسم في الرول.

   ٥) رقم الواتساب اللي الأوردرات تروح عليه: CONFIG.whatsapp
      (اكتبه بكود الدولة من غير + ، مثال: 201003383081)
   ============================================================ */

window.CONFIG = {
  brand: "Eslam & Ahmed",
  brandAr: "Eslam & Ahmed",
  currency: "EGP",
  whatsapp: "201003383081",
  setDiscountPct: 15,
  freeDeliveryFrom: 1000,
  announcement: "Free delivery from EGP 1,000 · 30-day returns · Complete a look and save 15%"
};

/* ---------- القطع / Pieces ---------- */
window.ITEMS = {
  "cashmere-turtleneck": { name: "Cashmere Turtleneck", ar: "بلوفر كشمير", color: "Oatmeal", material: "Cashmere", price: 1450, img: "piece-cashmere-turtleneck.webp", sizes: ["S", "M", "L", "XL"] },
  "wool-trousers":       { name: "Wide-Leg Wool Trousers", ar: "بنطلون صوف واسع", color: "Ivory", material: "Wool", price: 1750, img: "piece-wool-trousers.webp", sizes: ["30", "32", "34", "36"] },
  "leather-loafers":     { name: "Leather Loafers", ar: "لوفر جلد", color: "Camel", material: "Leather", price: 2100, img: "piece-leather-loafers.webp", sizes: ["40", "41", "42", "43", "44"] },
  "wool-blazer":         { name: "Oversized Wool Blazer", ar: "بليزر صوف واسع", color: "Black", material: "Wool", price: 2900, img: "piece-wool-blazer.webp", sizes: ["S", "M", "L", "XL"] },
  "satin-midi-skirt":    { name: "Satin Midi Slip Skirt", ar: "جيبة ساتان", color: "Black", material: "Satin", price: 1350, img: "piece-satin-midi-skirt.webp", sizes: ["XS", "S", "M", "L"] },
  "pointed-ankle-boots": { name: "Pointed Ankle Boots", ar: "بوت جلدي مدبب", color: "Black", material: "Leather", price: 2400, img: "piece-pointed-ankle-boots.webp", sizes: ["36", "37", "38", "39", "40"] },
  "tiered-maxi-dress":   { name: "Tiered Maxi Dress", ar: "فستان طويل بطبقات", color: "Sand", material: "Cotton", price: 1850, img: "piece-tiered-maxi-dress.webp", sizes: ["XS", "S", "M", "L"] },
  "woven-belt":          { name: "Woven Leather Belt", ar: "حزام جلد مضفور", color: "Tan", material: "Leather", price: 650, img: "piece-woven-belt.webp", sizes: ["S", "M", "L"] },
  "suede-ankle-boots":   { name: "Suede Ankle Boots", ar: "بوت شامواه", color: "Taupe", material: "Suede", price: 2550, img: "piece-suede-ankle-boots.webp", sizes: ["39", "40", "41", "42", "43"] },
  "cropped-zip-hoodie":  { name: "Cropped Zip Hoodie", ar: "هودي بسحاب", color: "Ash", material: "Cotton", price: 1250, img: "piece-cropped-zip-hoodie.webp", sizes: ["S", "M", "L", "XL"] },
  "cargo-pants":         { name: "Parachute Cargo Pants", ar: "بنطلون كارغو", color: "Stone", material: "Nylon", price: 1450, img: "piece-parachute-cargo-pants.webp", sizes: ["30", "32", "34", "36"] },
  "chunky-sneakers":     { name: "Chunky Leather Sneakers", ar: "سنيكرز جلد", color: "White", material: "Leather", price: 2250, img: "piece-chunky-sneakers.webp", sizes: ["39", "40", "41", "42", "43", "44"] },
  "linen-shirt":         { name: "Oversized Linen Shirt", ar: "قميص كتان واسع", color: "White", material: "Linen", price: 950, img: "piece-linen-shirt.webp", sizes: ["S", "M", "L", "XL"] },
  "linen-trousers":      { name: "Wide-Leg Linen Trousers", ar: "بنطلون كتان واسع", color: "Sand", material: "Linen", price: 1150, img: "piece-linen-trousers.webp", sizes: ["30", "32", "34", "36"] },
  "slide-sandals":       { name: "Leather Slide Sandals", ar: "شبشب جلد", color: "Tan", material: "Leather", price: 850, img: "piece-slide-sandals.webp", sizes: ["39", "40", "41", "42", "43"] },
  "satin-slip-dress":    { name: "Satin Slip Dress", ar: "فستان ساتان", color: "Champagne", material: "Satin", price: 1650, img: "piece-satin-slip-dress.webp", sizes: ["XS", "S", "M", "L"] },
  "structured-clutch":   { name: "Structured Clutch", ar: "كلاتش", color: "Black", material: "Leather", price: 900, img: "piece-structured-clutch.webp", sizes: ["One size"] },
  "strappy-heels":       { name: "Strappy Heeled Sandals", ar: "صندل بكعب رفيع", color: "Nude", material: "Leather", price: 1900, img: "piece-strappy-heels.webp", sizes: ["36", "37", "38", "39", "40"] }
};

/* ---------- الأقسام الأربعة / The four sections ----------
   kind: "clothing" = لوك من ٣ قطع،  "shoes" = رول أحذية
   pins: مكان الدبابيس المرقّمة على صورة الموديل
         x و y بالنسبة المئوية من الصورة (x من الشمال، y من فوق)
--------------------------------------------------------- */
window.SECTIONS = [
  {
    id: "men",
    title: "Men",
    ar: "ملابس رجالي",
    arShort: "رجالي",
    gate: "model-01.webp",
    kind: "clothing",
    blurb: "Tailoring, linen and street — six pieces deep on every look.",
    looks: [
      {
        id: "quiet-luxe", name: "Quiet Luxe", ar: "هدوء فاخر", model: "model-01.webp",
        note: "Soft neutrals, cashmere and clean lines.",
        pins: [
          { item: "cashmere-turtleneck", x: 51, y: 27 },
          { item: "wool-trousers", x: 48, y: 58 },
          { item: "leather-loafers", x: 50, y: 88 }
        ]
      },
      {
        id: "street-luxe", name: "Street Luxe", ar: "ستريت", model: "model-04.webp",
        note: "A zip hoodie, parachute cargo and chunky soles.",
        pins: [
          { item: "cropped-zip-hoodie", x: 50, y: 26 },
          { item: "cargo-pants", x: 49, y: 57 },
          { item: "chunky-sneakers", x: 51, y: 89 }
        ]
      },
      {
        id: "riviera", name: "Riviera Linen", ar: "كتان الصيف", model: "model-05.webp",
        note: "Washed linen, head to toe, for the hot months.",
        pins: [
          { item: "linen-shirt", x: 50, y: 26 },
          { item: "linen-trousers", x: 48, y: 60 },
          { item: "slide-sandals", x: 51, y: 89 }
        ]
      },
      {
        id: "tailoring", name: "Soft Tailoring", ar: "تايلورنج", model: "model-02.webp",
        note: "One strong shoulder, everything else quiet.",
        pins: [
          { item: "wool-blazer", x: 50, y: 30 },
          { item: "wool-trousers", x: 48, y: 58 },
          { item: "suede-ankle-boots", x: 51, y: 89 }
        ]
      }
    ]
  },
  {
    id: "women",
    title: "Women",
    ar: "حريمي",
    arShort: "حريمي",
    gate: "model-06.webp",
    kind: "clothing",
    blurb: "Satin, tailoring and sunset tones — styled from first layer to last step.",
    looks: [
      {
        id: "monochrome", name: "Monochrome Tailoring", ar: "أسود بالكامل", model: "model-02.webp",
        note: "An oversized blazer over a satin slip skirt.",
        pins: [
          { item: "wool-blazer", x: 50, y: 28 },
          { item: "satin-midi-skirt", x: 49, y: 62 },
          { item: "pointed-ankle-boots", x: 51, y: 90 }
        ]
      },
      {
        id: "evening", name: "Evening Edit", ar: "سهرة", model: "model-06.webp",
        note: "Slip dress, a hard clutch, a thin heel.",
        pins: [
          { item: "satin-slip-dress", x: 50, y: 34 },
          { item: "structured-clutch", x: 66, y: 58 },
          { item: "strappy-heels", x: 50, y: 90 }
        ]
      },
      {
        id: "boho", name: "Boho Sunset", ar: "بوهو", model: "model-03.webp",
        note: "Tiers, a woven belt, suede at the ankle.",
        pins: [
          { item: "tiered-maxi-dress", x: 50, y: 40 },
          { item: "woven-belt", x: 49, y: 52 },
          { item: "suede-ankle-boots", x: 51, y: 90 }
        ]
      },
      {
        id: "daylight", name: "Daylight Knits", ar: "نهار", model: "model-01.webp",
        note: "Cashmere, wide wool, a soft loafer.",
        pins: [
          { item: "cashmere-turtleneck", x: 51, y: 27 },
          { item: "wool-trousers", x: 48, y: 58 },
          { item: "leather-loafers", x: 50, y: 88 }
        ]
      }
    ]
  },
  {
    id: "men-shoes",
    title: "Men's Shoes",
    ar: "أحذية رجالي",
    arShort: "أحذية رجالي",
    gate: "model-04.webp",
    kind: "shoes",
    blurb: "Four pairs that carry a whole wardrobe. Tap one to see sizes.",
    looks: [
      { id: "loafer", name: "The Loafer", ar: "اللوفر", model: "model-01.webp", note: "Camel leather, unlined, walks all day.", pins: [{ item: "leather-loafers", x: 50, y: 88 }] },
      { id: "sneaker", name: "The Sneaker", ar: "السنيكرز", model: "model-04.webp", note: "Chunky sole, clean white upper.", pins: [{ item: "chunky-sneakers", x: 50, y: 89 }] },
      { id: "sandal", name: "The Sandal", ar: "الشبشب", model: "model-05.webp", note: "One strap, tan leather, Cairo summer.", pins: [{ item: "slide-sandals", x: 50, y: 89 }] },
      { id: "boot", name: "The Boot", ar: "البوت", model: "model-02.webp", note: "Suede, ankle height, for the cold weeks.", pins: [{ item: "suede-ankle-boots", x: 50, y: 89 }] }
    ]
  },
  {
    id: "women-shoes",
    title: "Women's Shoes",
    ar: "أحذية حريمي",
    arShort: "أحذية حريمي",
    gate: "model-03.webp",
    kind: "shoes",
    blurb: "Heels, boots and everyday flats — the last step of every look.",
    looks: [
      { id: "heel", name: "The Heel", ar: "الكعب", model: "model-06.webp", note: "Strappy, nude, holds the whole night.", pins: [{ item: "strappy-heels", x: 50, y: 90 }] },
      { id: "ankle-boot", name: "The Ankle Boot", ar: "أنكل بوت", model: "model-02.webp", note: "Pointed, black leather, under a slip skirt.", pins: [{ item: "pointed-ankle-boots", x: 51, y: 90 }] },
      { id: "suede", name: "The Suede Boot", ar: "بوت شامواه", model: "model-03.webp", note: "Taupe suede, low heel, for the desert evenings.", pins: [{ item: "suede-ankle-boots", x: 51, y: 90 }] },
      { id: "sneaker-w", name: "The Sneaker", ar: "سنيكرز", model: "model-04.webp", note: "Chunky, white, goes with everything.", pins: [{ item: "chunky-sneakers", x: 51, y: 89 }] }
    ]
  }
];
