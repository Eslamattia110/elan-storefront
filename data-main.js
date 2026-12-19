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
      (اكتبه بكود الدولة من غير + ، مثال: 201234567890)
   ============================================================ */

window.CONFIG = {
  brand: "Eslam & Ahmed",
  brandAr: "Eslam & Ahmed",
  currency: "EGP",
  whatsapp: "",
  previewNote: "This is a preview store: orders are not being taken yet, and the products and prices here are samples.",
  previewButton: "Preview store — orders not open yet",
  setDiscountPct: 15,
  freeDeliveryFrom: 1000,
  announcement: "Preview store · products and prices are samples · Complete a look and save 15%"
};

/* ---------- القطع / Pieces ---------- */
window.ITEMS = {
  /* --- menswear --- */
  "cashmere-turtleneck": { name: "Cashmere Turtleneck", ar: "بلوفر كشمير", color: "Oatmeal", material: "Cashmere", price: 1450, img: "piece-cashmere-turtleneck.webp", sizes: ["S", "M", "L", "XL"] },
  "wool-trousers":       { name: "Wide-Leg Wool Trousers", ar: "بنطلون صوف واسع", color: "Ivory", material: "Wool", price: 1750, img: "piece-wool-trousers.webp", sizes: ["30", "32", "34", "36"] },
  "leather-loafers":     { name: "Leather Loafers", ar: "لوفر جلد", color: "Camel", material: "Leather", price: 2100, img: "piece-leather-loafers.webp", sizes: ["40", "41", "42", "43", "44"] },
  "wool-blazer":         { name: "Oversized Wool Blazer", ar: "بليزر صوف واسع", color: "Black", material: "Wool", price: 2900, img: "piece-wool-blazer.webp", sizes: ["S", "M", "L", "XL"] },
  "cropped-zip-hoodie":  { name: "Cropped Zip Hoodie", ar: "هودي بسحاب", color: "Sage", material: "Cotton", price: 1250, img: "piece-cropped-zip-hoodie.webp", sizes: ["S", "M", "L", "XL"] },
  "cargo-pants":         { name: "Parachute Cargo Pants", ar: "بنطلون كارغو", color: "Stone", material: "Nylon", price: 1450, img: "piece-parachute-cargo-pants.webp", sizes: ["30", "32", "34", "36"] },
  "chunky-sneakers":     { name: "Chunky Leather Sneakers", ar: "سنيكرز جلد", color: "White", material: "Leather", price: 2250, img: "piece-chunky-sneakers.webp", sizes: ["39", "40", "41", "42", "43", "44"] },
  "linen-shirt":         { name: "Oversized Linen Shirt", ar: "قميص كتان واسع", color: "White", material: "Linen", price: 950, img: "piece-linen-shirt.webp", sizes: ["S", "M", "L", "XL"] },
  "linen-trousers":      { name: "Wide-Leg Linen Trousers", ar: "بنطلون كتان واسع", color: "Sand", material: "Linen", price: 1150, img: "piece-linen-trousers.webp", sizes: ["30", "32", "34", "36"] },
  "slide-sandals":       { name: "Leather Slide Sandals", ar: "شبشب جلد", color: "Tan", material: "Leather", price: 850, img: "piece-slide-sandals.webp", sizes: ["39", "40", "41", "42", "43"] },
  "suede-ankle-boots":   { name: "Suede Ankle Boots", ar: "بوت شامواه", color: "Taupe", material: "Suede", price: 2550, img: "piece-suede-ankle-boots.webp", sizes: ["39", "40", "41", "42", "43"] },
  "wool-overcoat":       { name: "Wool Overcoat", ar: "بالطو صوف", color: "Camel", material: "Wool", price: 4200, img: "piece-wool-overcoat.webp", sizes: ["S", "M", "L", "XL"] },
  "ribbed-polo":         { name: "Ribbed Knit Polo", ar: "بولو تريكو", color: "Cream", material: "Cotton", price: 1150, img: "piece-ribbed-polo.webp", sizes: ["S", "M", "L", "XL"] },
  "derby-shoes":         { name: "Leather Derby Shoes", ar: "حذاء ديربي", color: "Black", material: "Leather", price: 2450, img: "piece-derby-shoes.webp", sizes: ["40", "41", "42", "43", "44", "45"] },
  "suede-bomber":        { name: "Suede Bomber Jacket", ar: "جاكيت شامواه", color: "Tan", material: "Suede", price: 3400, img: "piece-suede-bomber.webp", sizes: ["S", "M", "L", "XL"] },
  "tapered-denim":       { name: "Tapered Denim Jeans", ar: "جينز مستقيم", color: "Indigo", material: "Denim", price: 1350, img: "piece-tapered-denim.webp", sizes: ["30", "32", "34", "36"] },
  "runner-sneakers":     { name: "Runner Sneakers", ar: "سنيكرز رنر", color: "White", material: "Mesh", price: 1950, img: "piece-runner-sneakers.webp", sizes: ["39", "40", "41", "42", "43", "44"] },
  "cream-overcoat":      { name: "Long Wool Overcoat", ar: "بالطو صوف طويل", color: "Cream", material: "Wool", price: 4450, img: "piece-cream-overcoat.webp", sizes: ["S", "M", "L", "XL"] },
  "black-wide-trousers": { name: "Wide-Leg Black Trousers", ar: "بنطلون أسود واسع", color: "Black", material: "Wool", price: 1750, img: "piece-black-wide-trousers.webp", sizes: ["30", "32", "34", "36"] },
  "cream-ribbed-knit":   { name: "Ribbed Crew Knit", ar: "بلوفر تريكو", color: "Cream", material: "Wool blend", price: 1350, img: "piece-cream-ribbed-knit.webp", sizes: ["S", "M", "L", "XL"] },
  "stone-pleated-trousers": { name: "Pleated Wool Trousers", ar: "بنطلون صوف مطوي", color: "Stone", material: "Wool", price: 1850, img: "piece-stone-pleated-trousers.webp", sizes: ["30", "32", "34", "36"] },
  "linen-camp-shirt":    { name: "Linen Camp Shirt", ar: "قميص كتان", color: "Sand", material: "Linen", price: 1050, img: "piece-linen-camp-shirt.webp", sizes: ["S", "M", "L", "XL"] },
  "pleated-linen-trousers": { name: "Pleated Linen Trousers", ar: "بنطلون كتان مطوي", color: "Off-white", material: "Linen", price: 1250, img: "piece-pleated-linen-trousers.webp", sizes: ["30", "32", "34", "36"] },
  "black-overshirt":     { name: "Cotton Overshirt", ar: "قميص خارجي قطن", color: "Black", material: "Cotton", price: 1450, img: "piece-black-overshirt.webp", sizes: ["S", "M", "L", "XL"] },

  /* --- womenswear --- */
  "satin-midi-skirt":    { name: "Satin Midi Slip Skirt", ar: "جيبة ساتان", color: "Black", material: "Satin", price: 1350, img: "piece-satin-midi-skirt.webp", sizes: ["XS", "S", "M", "L"] },
  "pointed-ankle-boots": { name: "Pointed Ankle Boots", ar: "بوت جلدي مدبب", color: "Black", material: "Leather", price: 2400, img: "piece-pointed-ankle-boots.webp", sizes: ["36", "37", "38", "39", "40"] },
  "tiered-maxi-dress":   { name: "Tiered Maxi Dress", ar: "فستان طويل بطبقات", color: "Sand", material: "Cotton", price: 1850, img: "piece-tiered-maxi-dress.webp", sizes: ["XS", "S", "M", "L"] },
  "woven-belt":          { name: "Woven Leather Belt", ar: "حزام جلد مضفور", color: "Tan", material: "Leather", price: 650, img: "piece-woven-belt.webp", sizes: ["S", "M", "L"] },
  "satin-slip-dress":    { name: "Satin Slip Dress", ar: "فستان ساتان", color: "Champagne", material: "Satin", price: 1650, img: "piece-satin-slip-dress.webp", sizes: ["XS", "S", "M", "L"] },
  "structured-clutch":   { name: "Structured Clutch", ar: "كلاتش", color: "Black", material: "Leather", price: 900, img: "piece-structured-clutch.webp", sizes: ["One size"] },
  "strappy-heels":       { name: "Strappy Heeled Sandals", ar: "صندل بكعب رفيع", color: "Nude", material: "Leather", price: 1900, img: "piece-strappy-heels.webp", sizes: ["36", "37", "38", "39", "40"] },
  "belted-wool-coat":    { name: "Belted Wool Coat", ar: "بالطو صوف بحزام", color: "Camel", material: "Wool", price: 3950, img: "piece-belted-wool-coat.webp", sizes: ["XS", "S", "M", "L"] },
  "ribbed-knit-dress":   { name: "Ribbed Knit Midi Dress", ar: "فستان تريكو", color: "Oatmeal", material: "Wool blend", price: 1750, img: "piece-ribbed-knit-dress.webp", sizes: ["XS", "S", "M", "L"] },
  "leather-tote":        { name: "Leather Tote", ar: "شنطة جلد", color: "Tan", material: "Leather", price: 2200, img: "piece-leather-tote.webp", sizes: ["One size"] },
  "ballet-flats":        { name: "Leather Ballet Flats", ar: "باليرينا جلد", color: "Beige", material: "Leather", price: 1450, img: "piece-ballet-flats.webp", sizes: ["36", "37", "38", "39", "40", "41"] },
  "leather-mules":       { name: "Leather Mules", ar: "مول جلد", color: "Cream", material: "Leather", price: 1650, img: "piece-leather-mules.webp", sizes: ["36", "37", "38", "39", "40", "41"] },
  "chunky-cable-knit":   { name: "Cable-Knit Sweater", ar: "بلوفر تريكو مضفور", color: "Oatmeal", material: "Wool", price: 1650, img: "piece-chunky-cable-knit.webp", sizes: ["XS", "S", "M", "L"] },
  "straight-leg-jeans":  { name: "Straight-Leg Jeans", ar: "جينز مستقيم", color: "Mid blue", material: "Denim", price: 1350, img: "piece-straight-leg-jeans.webp", sizes: ["XS", "S", "M", "L"] },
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
    gate: "men-a.webp",
    kind: "clothing",
    blurb: "Tailoring, linen and street — six looks deep.",
    looks: [
      {
        id: "quiet-luxe", name: "Quiet Luxe", ar: "هدوء فاخر", model: "men-a.webp",
        note: "Soft neutrals, cashmere and clean lines.",
        pins: [
          { item: "cashmere-turtleneck", x: 50, y: 27 },
          { item: "wool-trousers", x: 49, y: 60 },
          { item: "leather-loafers", x: 50, y: 90 }
        ]
      },
      {
        id: "street-luxe", name: "Street Luxe", ar: "ستريت", model: "men-b.webp",
        note: "A zip hoodie, parachute cargo and chunky soles.",
        pins: [
          { item: "cropped-zip-hoodie", x: 50, y: 27 },
          { item: "cargo-pants", x: 50, y: 60 },
          { item: "chunky-sneakers", x: 50, y: 91 }
        ]
      },
      {
        id: "riviera", name: "Riviera Linen", ar: "كتان الصيف", model: "men-c.webp",
        note: "Washed linen, head to toe, for the hot months.",
        pins: [
          { item: "linen-shirt", x: 50, y: 27 },
          { item: "linen-trousers", x: 50, y: 60 },
          { item: "slide-sandals", x: 50, y: 91 }
        ]
      },
      {
        id: "tailoring", name: "Soft Tailoring", ar: "تايلورنج", model: "men-d.webp",
        note: "One strong shoulder, everything else quiet.",
        pins: [
          { item: "wool-blazer", x: 50, y: 29 },
          { item: "wool-trousers", x: 49, y: 60 },
          { item: "suede-ankle-boots", x: 50, y: 91 }
        ]
      },
      {
        id: "overcoat", name: "City Overcoat", ar: "بالطو المدينة", model: "men-e.webp",
        note: "Camel wool over a ribbed polo, down to the derby.",
        pins: [
          { item: "wool-overcoat", x: 50, y: 30 },
          { item: "ribbed-polo", x: 50, y: 33 },
          { item: "derby-shoes", x: 50, y: 91 }
        ]
      },
      {
        id: "denim", name: "Denim Days", ar: "أيام الجينز", model: "men-f.webp",
        note: "Suede bomber, indigo denim, white soles.",
        pins: [
          { item: "suede-bomber", x: 50, y: 27 },
          { item: "tapered-denim", x: 50, y: 62 },
          { item: "chunky-sneakers", x: 50, y: 91 }
        ]
      },
      {
        id: "winter-coat", name: "Winter Overcoat", ar: "بالطو الشتا", model: "men-g.webp",
        note: "A long cream overcoat over black, down to the derby.",
        pins: [
          { item: "cream-overcoat", x: 50, y: 34 },
          { item: "black-wide-trousers", x: 50, y: 66 },
          { item: "derby-shoes", x: 50, y: 93 }
        ]
      },
      {
        id: "suede-season", name: "Suede Season", ar: "الشامواه", model: "men-h.webp",
        note: "Tan suede over a cream knit, stone wool, boots.",
        pins: [
          { item: "suede-bomber", x: 50, y: 28 },
          { item: "cream-ribbed-knit", x: 50, y: 36 },
          { item: "stone-pleated-trousers", x: 50, y: 66 },
          { item: "suede-ankle-boots", x: 50, y: 93 }
        ]
      },
      {
        id: "linen-camp", name: "Linen Camp", ar: "كتان الصيف", model: "men-i.webp",
        note: "An open camp shirt, off-white linen, leather slides.",
        pins: [
          { item: "linen-camp-shirt", x: 50, y: 30 },
          { item: "pleated-linen-trousers", x: 50, y: 66 },
          { item: "slide-sandals", x: 50, y: 93 }
        ]
      },
      {
        id: "black-on-black", name: "Black on Black", ar: "أسود على أسود", model: "men-j.webp",
        note: "An overshirt, wide trousers, white runners to break it.",
        pins: [
          { item: "black-overshirt", x: 50, y: 30 },
          { item: "black-wide-trousers", x: 50, y: 66 },
          { item: "runner-sneakers", x: 50, y: 93 }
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
      },
      {
        id: "city-layers", name: "City Layers", ar: "طبقات المدينة", model: "women-g.webp",
        note: "A belted camel coat over a ribbed knit dress.",
        pins: [
          { item: "belted-wool-coat", x: 50, y: 30 },
          { item: "ribbed-knit-dress", x: 50, y: 52 },
          { item: "leather-tote", x: 68, y: 58 }
        ]
      },
      {
        id: "linen-set", name: "Linen Set", ar: "طقم كتان", model: "women-h.webp",
        note: "Linen shirt, wide linen, soft flats.",
        pins: [
          { item: "linen-shirt", x: 50, y: 28 },
          { item: "linen-trousers", x: 50, y: 62 },
          { item: "ballet-flats", x: 50, y: 91 }
        ]
      },
      {
        id: "cable-knit", name: "Cable Knit", ar: "تريكو مضفور", model: "women-i.webp",
        note: "Oatmeal cable knit, straight denim, white sneakers.",
        pins: [
          { item: "chunky-cable-knit", x: 50, y: 30 },
          { item: "straight-leg-jeans", x: 50, y: 66 },
          { item: "chunky-sneakers", x: 50, y: 93 }
        ]
      }
    ]
  },
  {
    id: "men-shoes",
    title: "Men's Shoes",
    ar: "أحذية رجالي",
    arShort: "أحذية رجالي",
    gate: "piece-leather-loafers.webp",
    kind: "shoes",
    blurb: "Six pairs that carry a whole wardrobe. Pick a size and add it to the bag.",
    looks: [
      { id: "loafer", name: "The Loafer", ar: "اللوفر", model: "piece-leather-loafers.webp", note: "Camel leather, unlined, walks all day.", pins: [{ item: "leather-loafers", x: 50, y: 50 }] },
      { id: "sneaker", name: "The Sneaker", ar: "السنيكرز", model: "piece-chunky-sneakers.webp", note: "Chunky sole, clean white upper.", pins: [{ item: "chunky-sneakers", x: 50, y: 50 }] },
      { id: "sandal", name: "The Sandal", ar: "الشبشب", model: "piece-slide-sandals.webp", note: "One strap, tan leather, Cairo summer.", pins: [{ item: "slide-sandals", x: 50, y: 50 }] },
      { id: "boot", name: "The Boot", ar: "البوت", model: "piece-suede-ankle-boots.webp", note: "Suede, ankle height, for the cold weeks.", pins: [{ item: "suede-ankle-boots", x: 50, y: 50 }] },
      { id: "derby", name: "The Derby", ar: "الديربي", model: "piece-derby-shoes.webp", note: "Black leather, laced, for the long days.", pins: [{ item: "derby-shoes", x: 50, y: 50 }] },
      { id: "runner", name: "The Runner", ar: "الرنر", model: "piece-runner-sneakers.webp", note: "Mesh and light foam, made to walk the city.", pins: [{ item: "runner-sneakers", x: 50, y: 50 }] }
    ]
  },
  {
    id: "women-shoes",
    title: "Women's Shoes",
    ar: "أحذية حريمي",
    arShort: "أحذية حريمي",
    gate: "piece-strappy-heels.webp",
    kind: "shoes",
    blurb: "Heels, boots and everyday flats — the last step of every look.",
    looks: [
      { id: "heel", name: "The Heel", ar: "الكعب", model: "piece-strappy-heels.webp", note: "Strappy, nude, holds the whole night.", pins: [{ item: "strappy-heels", x: 50, y: 50 }] },
      { id: "ankle-boot", name: "The Ankle Boot", ar: "أنكل بوت", model: "piece-pointed-ankle-boots.webp", note: "Pointed, black leather, under a slip skirt.", pins: [{ item: "pointed-ankle-boots", x: 50, y: 50 }] },
      { id: "suede", name: "The Suede Boot", ar: "بوت شامواه", model: "piece-suede-ankle-boots.webp", note: "Taupe suede, low heel, for the desert evenings.", pins: [{ item: "suede-ankle-boots", x: 50, y: 50 }] },
      { id: "sneaker-w", name: "The Sneaker", ar: "سنيكرز", model: "piece-chunky-sneakers.webp", note: "Chunky, white, goes with everything.", pins: [{ item: "chunky-sneakers", x: 50, y: 50 }] },
      { id: "ballet", name: "The Ballet Flat", ar: "الباليرينا", model: "piece-ballet-flats.webp", note: "Beige leather, soft, for the everyday.", pins: [{ item: "ballet-flats", x: 50, y: 50 }] },
      { id: "mule", name: "The Mule", ar: "المول", model: "piece-leather-mules.webp", note: "Cream leather, backless, easy on the feet.", pins: [{ item: "leather-mules", x: 50, y: 50 }] }
    ]
  }
];
