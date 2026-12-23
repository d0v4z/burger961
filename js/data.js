/* Burger961 menu. Same format the admin panel saves, so the owner can edit everything from /admin.
   Prices are in thousands of LBP: 420 = 420,000 LBP. null = "ask for the price". */
window.B961 = {
  cats: [
    { id: "burgers", en: "Burgers", ar: "برغر" },
    { id: "combo", en: "Combo", ar: "كومبو" },
    { id: "tawook", en: "Tawook", ar: "طاووق" },
    { id: "kafta", en: "Kafta", ar: "كفتة" },
    { id: "sandwiches", en: "Sandwiches", ar: "سندويش" },
    { id: "platters", en: "Platters", ar: "صحون" },
    { id: "diet", en: "Diet sandwiches", ar: "سندويش دايت" },
    { id: "fries", en: "Fries", ar: "بطاطا" },
    { id: "drinks", en: "Drinks", ar: "مشروبات" }
  ],
  menu: [
    { id: "leb", cat: "burgers", name: { en: "Lebanese Burger", ar: "برغر لبناني" }, desc: { en: "Thick grilled beef patty, crispy fries and coleslaw in a toasted brioche bun.", ar: "لحمة بقر سميكة مشوية، بطاطا مقرمشة وكولسلو بخبز بريوش محمّص." }, price: 420, best: true, img: "img/m/leb.webp" },
    { id: "cheese", cat: "burgers", name: { en: "Cheese Burger", ar: "تشيز برغر" }, desc: { en: "Thick grilled beef patty under melted cheese, in a toasted brioche bun.", ar: "لحمة بقر سميكة مشوية مع جبنة سايحة بخبز بريوش محمّص." }, price: 450, best: true, img: "img/m/cheese.webp" },
    { id: "leb-egg", cat: "burgers", name: { en: "Lebanese Egg Burger", ar: "برغر لبناني مع بيضة" }, desc: { en: "The Lebanese Burger with a fried egg on top.", ar: "البرغر اللبناني وفوقه بيضة مقلية." }, price: 450, best: true, img: "img/m/leb-egg.webp" },
    { id: "cheese-egg", cat: "burgers", name: { en: "Cheese Egg Burger", ar: "تشيز برغر مع بيضة" }, desc: { en: "Melted cheese and a fried egg in a toasted brioche bun.", ar: "جبنة سايحة وبيضة مقلية بخبز بريوش محمّص." }, opts: [{ en: "Beef", ar: "لحمة", price: 480 }, { en: "Chicken", ar: "دجاج", price: 480 }], img: "img/m/cheese-egg.webp" },
    { id: "escalope", cat: "burgers", name: { en: "Escalope Burger", ar: "سكالوب برغر" }, desc: { en: "Crispy breaded chicken escalope and golden fries in a toasted brioche bun.", ar: "سكالوب دجاج مقرمش وبطاطا بخبز بريوش محمّص." }, price: 520, best: true, img: "img/m/escalope.webp" },
    { id: "tawook-burger", cat: "burgers", name: { en: "Tawook Burger", ar: "طاووق برغر" }, desc: { en: "Grilled chicken tawook with crispy fries in a toasted brioche bun.", ar: "طاووق دجاج مشوي مع بطاطا مقرمشة بخبز بريوش محمّص." }, price: 430, best: true, img: "img/m/tawook-burger.webp" },
    { id: "chicken", cat: "burgers", name: { en: "Chicken Burger", ar: "تشيكن برغر" }, desc: { en: "Grilled seasoned chicken breast with crispy fries in a toasted brioche bun.", ar: "صدر دجاج متبّل ومشوي مع بطاطا مقرمشة بخبز بريوش محمّص." }, price: 360, img: "img/m/chicken.webp" },
    { id: "leb-82", cat: "burgers", name: { en: "Lebanese 82", ar: "لبناني 82" }, desc: { en: "", ar: "" }, price: 570, img: "img/m/leb-82.webp" },
    { id: "oat-wrap", cat: "burgers", name: { en: "Oat Wrap Burger", ar: "برغر بخبز الشوفان" }, desc: { en: "Burger patty, coleslaw and ketchup wrapped in soft oat bread.", ar: "لحمة برغر، كولسلو وكاتشب بخبز شوفان طري." }, price: 420, best: true, img: "img/m/oat-wrap.webp" },

    { id: "feast", cat: "combo", name: { en: "The Feast Combo", ar: "كومبو الوليمة" }, desc: { en: "1 Escalope Burger, 2 Lebanese Burgers and fries.", ar: "1 سكالوب برغر، 2 برغر لبناني وبطاطا." }, price: 1350, img: "img/combo.webp" },

    { id: "tawook-markouk", cat: "tawook", name: { en: "Tawook Markouk", ar: "طاووق مرقوق" }, desc: { en: "Grilled chicken tawook in thin, toasted markouk bread.", ar: "طاووق دجاج مشوي بخبز مرقوق رقيق ومحمّص." }, price: 320, img: "img/m/tawook-markouk.webp" },
    { id: "tawook-arabic", cat: "tawook", name: { en: "Tawook Arabic Bread", ar: "طاووق خبز عربي" }, desc: { en: "Marinated grilled chicken tawook in fresh Arabic bread.", ar: "طاووق دجاج متبّل ومشوي بخبز عربي طازة." }, price: 320, from: true, img: "img/m/tawook-arabic.webp" },
    { id: "tawook-baguette", cat: "tawook", name: { en: "Tawook Baguette", ar: "طاووق باغيت" }, desc: { en: "Marinated grilled chicken tawook in a soft baguette.", ar: "طاووق دجاج متبّل ومشوي بخبز باغيت طري." }, price: 320, img: "img/m/tawook-baguette.webp" },

    { id: "kafta", cat: "kafta", name: { en: "Kafta Sandwich", ar: "سندويش كفتة" }, desc: { en: "Juicy grilled kafta with fresh tomato and parsley in Arabic bread.", ar: "كفتة مشوية مع بندورة وبقدونس بخبز عربي." }, price: 370, img: "img/m/kafta.webp" },
    { id: "kafta-mayo", cat: "kafta", name: { en: "Kafta Mayo", ar: "كفتة مايو" }, desc: { en: "Grilled kafta, creamy coleslaw and crispy fries in Arabic bread.", ar: "كفتة مشوية، كولسلو وبطاطا مقرمشة بخبز عربي." }, price: 370, img: "img/m/kafta-mayo.webp" },
    { id: "kafta-batata", cat: "kafta", name: { en: "Kafta + Batata", ar: "كفتة + بطاطا" }, desc: { en: "Grilled kafta, golden fries and hummus in Arabic bread.", ar: "كفتة مشوية، بطاطا وحمّص بخبز عربي." }, price: 370, img: "img/m/kafta-batata.webp" },
    { id: "kafta-pro", cat: "kafta", name: { en: "Kafta Pro", ar: "كفتة برو" }, desc: { en: "Grilled kafta loaded with hummus bi tahini and biwaz.", ar: "كفتة مشوية مع حمّص بطحينة وبيواز." }, price: 370, img: "img/m/kafta-pro.webp" },
    { id: "kafta-harra", cat: "kafta", name: { en: "Kafta Harra", ar: "كفتة حرّة" }, desc: { en: "The hot one: grilled kafta, tomato and biwaz.", ar: "الحرّة: كفتة مشوية، بندورة وبيواز." }, price: 370, img: "img/m/kafta-harra.webp" },

    { id: "crispy", cat: "sandwiches", name: { en: "Crispy Sandwich", ar: "سندويش كرسبي" }, desc: { en: "Golden crispy chicken tenders and toum in soft Arabic bread.", ar: "تندر دجاج مقرمش وتوم بخبز عربي طري." }, price: 350, img: "img/m/crispy.webp" },
    { id: "crispy-mango", cat: "sandwiches", name: { en: "Crispy Mango Sandwich", ar: "سندويش كرسبي مانغو" }, desc: { en: "Crispy chicken tenders with sweet mango in soft Arabic bread.", ar: "تندر دجاج مقرمش مع مانغو حلو بخبز عربي طري." }, price: 400, img: "img/m/crispy-mango.webp" },
    { id: "sujuk", cat: "sandwiches", name: { en: "Sujuk Sandwich", ar: "سندويش سجق" }, desc: { en: "Grilled sujuk with pickles and fresh tomato in a crispy baguette.", ar: "سجق مشوي مع كبيس وبندورة بخبز باغيت مقرمش." }, price: 350, img: "img/m/sujuk.webp" },
    { id: "cheese-fries", cat: "sandwiches", name: { en: "Cheese Fries Sandwich", ar: "سندويش بطاطا وجبنة" }, desc: { en: "Golden fries smothered in melted cheese, in soft Arabic bread.", ar: "بطاطا غرقانة بالجبنة السايحة بخبز عربي طري." }, price: 250, img: "img/m/cheese-fries.webp" },
    { id: "fries-sand", cat: "sandwiches", name: { en: "Fries Sandwich", ar: "سندويش بطاطا" }, desc: { en: "Crispy golden fries and creamy coleslaw in soft Arabic bread.", ar: "بطاطا مقرمشة وكولسلو بخبز عربي طري." }, opts: [{ en: "Regular", ar: "عادي", price: 200 }, { en: "Large", ar: "كبير", price: 250 }], img: "img/m/fries-sand.webp" },
    { id: "hummus-fries", cat: "sandwiches", name: { en: "Hummus & Fries Sandwich", ar: "سندويش حمّص وبطاطا" }, desc: { en: "", ar: "" }, price: null, img: "img/m/hummus-fries.webp" },

    { id: "plate-tawook", cat: "platters", name: { en: "Tawook Platter, 3 skewers", ar: "صحن طاووق، 3 أسياخ" }, desc: { en: "Three skewers of grilled chicken tawook with crispy fries.", ar: "3 أسياخ طاووق دجاج مشوي مع بطاطا مقرمشة." }, price: 750, img: "img/m/plate-tawook.webp" },
    { id: "plate-crispy", cat: "platters", name: { en: "Crispy Chicken Strips", ar: "صحن كرسبي" }, desc: { en: "Golden breaded chicken strips with crispy fries and coleslaw.", ar: "ستربس دجاج مقرمش مع بطاطا وكولسلو." }, price: 720, img: "img/m/plate-crispy.webp" },
    { id: "plate-escalope", cat: "platters", name: { en: "Escalope Plate", ar: "صحن سكالوب" }, desc: { en: "2 escalopes with bun, fries, garlic, pickles and coleslaw.", ar: "قطعتين سكالوب مع خبز، بطاطا، توم، كبيس وكولسلو." }, price: 980, img: "img/m/plate-escalope.webp" },

    { id: "diet-tawook", cat: "diet", name: { en: "Tawook Sandwich, oat bread", ar: "سندويش طاووق بخبز الشوفان" }, desc: { en: "Grilled chicken tawook folded in soft oat bread.", ar: "طاووق دجاج مشوي بخبز شوفان طري." }, price: 350, img: "img/m/diet-tawook.webp" },
    { id: "diet-kafta", cat: "diet", name: { en: "Kafta Sandwich, oat bread", ar: "سندويش كفتة بخبز الشوفان" }, desc: { en: "Grilled kafta folded in soft oat bread.", ar: "كفتة مشوية بخبز شوفان طري." }, price: 400, img: "img/m/diet-kafta.webp" },

    { id: "fries-box", cat: "fries", name: { en: "Fries Box", ar: "علبة بطاطا" }, desc: { en: "A generous box of golden fries with the dip you pick.", ar: "علبة كبيرة بطاطا مقرمشة مع الصوص اللي بتختاره." }, price: 240, from: true, img: "img/m/fries-box.webp" },
    { id: "fries-cup", cat: "fries", name: { en: "Fries Cup", ar: "كاسة بطاطا" }, desc: { en: "A cup of golden fries with the dip you pick.", ar: "كاسة بطاطا مقرمشة مع الصوص اللي بتختاره." }, price: 150, img: "img/m/fries-cup.webp" },

    { id: "pepsi", cat: "drinks", name: { en: "Pepsi", ar: "بيبسي" }, desc: { en: "", ar: "" }, price: 90, img: "img/m/pepsi.webp" },
    { id: "7up", cat: "drinks", name: { en: "7up", ar: "سفن أب" }, desc: { en: "", ar: "" }, price: 90, img: "img/m/7up.webp" },
    { id: "mirinda", cat: "drinks", name: { en: "Mirinda", ar: "ميرندا" }, desc: { en: "", ar: "" }, price: 90, img: "img/m/mirinda.webp" },
    { id: "ayran", cat: "drinks", name: { en: "Ayran", ar: "عيران" }, desc: { en: "", ar: "" }, price: 90, img: "img/m/ayran.webp" },
    { id: "water", cat: "drinks", name: { en: "Water", ar: "مي" }, desc: { en: "", ar: "" }, price: null, img: "img/m/water.webp" }
  ],
  offers: [],
  info: {
    insta: "kaftawook", wa: "9613005090", phone: "03 005 090",
    addr: { en: "Borj Abi Haidar, near Al Ajina Al Zahabiya bakery", ar: "برج أبي حيدر، حد أفران العجينة الذهبية" }, map: "أفران العجينة الذهبية برج أبي حيدر بيروت",
    rate: 89500, // LBP per 1 USD
    hours: { open: 13, close: 23 },
    announce: { on: false, en: "", ar: "" },
    closed: { on: false, en: "We’re closed today. See you tomorrow!", ar: "مسكّرين اليوم. منشوفكن بكرا!" },
    delivery: { en: "", ar: "" }
  }
};
