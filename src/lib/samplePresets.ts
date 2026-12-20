import { GeneratedListing, SampleCraftPreset, SupportedLanguage } from "./types";
import { buildOndcCatalogPayload, computeGroundedPricing, findBestBenchmark, getBenchmarkById } from "./pricing";

export const SAMPLE_CRAFT_PRESETS: SampleCraftPreset[] = [
  {
    id: "sample-kutchi-shawl",
    benchmarkId: "bhujodi-wool-shawl",
    label: "Kutchi Kala-Cotton Shawl",
    subtitle: "Extra-weft Bhujodi loom weave · Kutch Loom Collective",
    imagePath: "/samples/kutch-shawl.jpg",
    artisanName: "Kutch Loom Collective (Meera Devi)",
    cluster: "Bhujodi, Kutch, Gujarat",
    localPrice: 1200,
    laborHours: 14,
    craftTechnique: "Extra-Weft Pit-Loom Weaving",
    giTagEligible: true,
    giTagLabel: "GI-Tag Eligible · Kutch Shawl",
    careInstructions:
      "Dry clean recommended or gently hand wash separately in cold water using mild reetha/pH-neutral soap. Dry flat in shade to protect natural Kala cotton fibers and botanical dyes.",
    careInstructionsByLanguage: {
      en: "Dry clean recommended or gently hand wash separately in cold water using mild reetha/pH-neutral soap. Dry flat in shade to protect natural Kala cotton fibers and botanical dyes.",
      hi: "ड्राई क्लीन बेहतर है या हल्के रीठा साबुन से ठंडे पानी में अलग से हाथ से धोएं। प्राकृतिक काला-कॉटन व रंगों की सुरक्षा के लिए छाया में सुखाएं।",
      bn: "ড্রাই ক্লিন করানো ভালো অথবা ঠান্ডা জলে হালকা সাবানে আলাদাভাবে ধুয়ে ছায়ায় শুকান।",
      mr: "ड्राय क्लीन उत्तम किंवा थंड पाण्यात सौम्य साबणाने वेगळे धुऊन सावलीत वाळवा.",
      ta: "டிரை கிளீன் பரிந்துரைக்கப்படுகிறது அல்லது குளிர்ந்த நீரில் மென்மையாகத் துவைத்து நிழலில் உலர்த்தவும்.",
      gu: "ડ્રાય ક્લીન શ્રેષ્ઠ છે અથવા ઠંડા પાણીમાં હળવા અરીઠા સાબુથી અલગથી ધોઈ છાંયડામાં સુકવો.",
    },
    giTagLabelByLanguage: {
      en: "GI-Tag Eligible · Kutch Shawl",
      hi: "GI-टैग योग्य · कच्छी शॉल",
      bn: "GI-ট্যাগ যোগ্য · কচ্ছি শাল",
      mr: "GI-टॅग पात्र · कच्छी शाल",
      ta: "GI-குறிச்சொல் தகுதி · கட்சி சால்வை",
      gu: "GI-ટેગ પાત્ર · કચ્છી શાલ",
    },
    transcripts: {
      hi: "यह भुजोडी की हाथ से बुनी काला-कॉटन शॉल है। इसे पिट लूम पर प्राकृतिक रंगों और एक्स्ट्रा-वेफ्ट बॉर्डर के साथ बनाने में मुझे 14 घंटे लगे। स्थानीय व्यापारी इसके ₹1,200 देते हैं।",
      gu: "આ ભુજોડીની હાથે વણેલી કાલા-કોટન શાલ છે. કુદરતી રંગો અને એક્સ્ટ્રા-વેફ્ટ બોર્ડર સાથે ખાડા-શાળ પર વણવામાં મને ૧૪ કલાક લાગ્યા. સ્થાનિક વેપારી ₹૧,૨૦૦ આપે છે.",
      en: "This is a handwoven Bhujodi Kala-cotton festive shawl crafted on our pit loom with natural dyes and extra-weft geometric borders. It takes 14 hours to weave; local middlemen offer ₹1,200.",
      bn: "এটি ভুজোডির হাতে বোনা কালা-কটন শাল। প্রাকৃতিক রং ও এক্সট্রা-ওয়েফ্ট পাড়সহ বুনতে ১৪ ঘণ্টা লেগেছে; স্থানীয় পাইকাররা ₹১,২০০ দেন।",
      mr: "ही भुजोडीची हाताने विणलेली काला-कॉटन शाल आहे. नैसर्गिक रंग व एक्स्ट्रा-वेफ्ट काठासह विणायला १४ तास लागले; स्थानिक व्यापारी ₹१,२०० देतात.",
      ta: "இது புஜோடி கைத்தறியில் நெய்யப்பட்ட காலா-பருத்தி சால்வை. இயற்கை சாயம் மற்றும் பாரம்பரிய கரையுடன் நெய்ய 14 மணி நேரம் ஆனது; உள்ளூரில் ₹1,200 கிடைக்கிறது.",
    },
  },
  {
    id: "sample-terracotta-diya",
    benchmarkId: "terracotta-diya-set",
    label: "Terracotta Diya Gift Box (16 pcs)",
    subtitle: "16 smoked-rim festive clay diyas · Maa Durga SHG",
    imagePath: "/samples/terracotta-diya.jpg",
    artisanName: "Kamla Devi Prajapati (Maa Durga SHG)",
    cluster: "Pokhran Smoked-Clay Women SHG",
    localPrice: 290,
    laborHours: 6.5,
    craftTechnique: "Wheel-Thrown Smoked Terracotta",
    giTagEligible: true,
    giTagLabel: "GI-Tag Cluster · Pokhran Pottery",
    careInstructions:
      "Wipe with a soft dry cloth after festive use. Soak lightly only before first oil filling to prevent excess seepage. Store wrapped in unbleached paper.",
    transcripts: {
      hi: "यह 12 हाथ से बने मिट्टी के दीये हैं, जिन्हें मैंने प्राकृतिक गेरू और सफेद खड़िया से रंगा है। इन्हें बनाने में 4.5 घंटे लगे और स्थानीय मेले में मैं ₹220 में बेचती हूँ।",
      en: "These are 12 hand-molded terracotta clay diyas painted with natural geru and white chalk motifs. It took 4.5 hours of wheel work and painting; I currently sell the set locally for ₹220.",
      bn: "এগুলি হাতে তৈরি ১২টি পোড়ামাটির প্রদীপ, প্রাকৃতিক গেরুয়া ও খড়িমাটি দিয়ে আঁকা। তৈরি করতে ৪.৫ ঘণ্টা লেগেছে, স্থানীয় মেলায় ₹২২০ টাকায় বিক্রি করি।",
      mr: "हे हाताने बनवलेले १२ मातीचे दिवे आहेत, ज्यांवर नैसर्गिक गेरू आणि पांढऱ्या खडूची नक्षी आहे. बनवायला ४.५ तास लागले आणि स्थानिक बाजारात ₹२२० ला विकते.",
      ta: "இவை கையால் செய்யப்பட்ட 12 சுடுமண் அகல் விளக்குகள், இயற்கை வண்ணங்களால் வரையப்பட்டவை. செய்ய 4.5 மணி நேரம் ஆனது; உள்ளூரில் ₹220-க்கு விற்கிறேன்.",
      gu: "આ હાથે બનાવેલા ૧૬ માટીના દીવાઓનું ગિફ્ટ બોક્સ છે, જે કુદરતી ગેરુ અને ધુમાડાની ફિનિશથી સજાવાયેલા છે. બનાવવામાં ૬.૫ કલાક લાગ્યા અને સ્થાનિક બજારમાં ₹૨૯૦માં વેચાય છે.",
    },
  },
  {
    id: "sample-handloom-saree",
    benchmarkId: "handloom-cotton-saree",
    label: "Handloom Cotton Saree",
    subtitle: "Pit-loom Jamdani weave · Phulia cluster",
    imagePath: "/samples/handloom-saree.jpg",
    artisanName: "Ratan & Anjali Basak Collective",
    cluster: "Phulia & Shantipur, West Bengal",
    localPrice: 1750,
    laborHours: 20,
    craftTechnique: "Pit-Loom Jamdani Weaving",
    giTagEligible: true,
    giTagLabel: "GI-Tag Eligible · Santipur / Jamdani",
    careInstructions:
      "Hand wash gently in cold water with mild soap. Do not wring or bleach; dry in shade and steam-press lightly on reverse.",
    transcripts: {
      hi: "यह शुद्ध सूती हाथकरघा जामदानी साड़ी है। पिट लूम पर इसे बुनने में मुझे और मेरी पत्नी को 20 घंटे लगे। गाँव के व्यापारी से हमें सिर्फ ₹1,750 मिलते हैं।",
      en: "This is a pure handspun cotton Jamdani saree woven on a traditional pit loom. Weaving the terracotta-and-gold border took 20 hours of skilled labor, and local middlemen pay us ₹1,750.",
      bn: "এটি খাঁটি সুতির তাঁতের জামদানি শাড়ি। গর্ত-তাঁতে টেরাকোটা ও সোনালি পাড় বুনতে ২০ ঘণ্টা সময় লেগেছে, স্থানীয় পাইকাররা ₹১,৭৫০ টাকা দেন।",
      mr: "ही शुद्ध सुती हातमागाची जामदानी साडी आहे. खड्डा-मागावर ही विणायला २० तास लागले आणि स्थानिक बाजारात आम्हाला ₹१,७५० मिळतात.",
      ta: "இது தூய கைத்தறி பருத்தி ஜாம்தானி சேலை. குழித்தறியில் நெய்ய 20 மணி நேரம் ஆனது; உள்ளூர் வியாபாரிகள் ₹1,750 மட்டுமே தருகிறார்கள்.",
      gu: "આ શુદ્ધ સુતરાઉ હાથશાળ જામદાની સાડી છે. ખાડા-શાળ પર વણવામાં ૨૦ કલાક લાગ્યા અને સ્થાનિક વેપારી અમને ₹૧,૭૫૦ આપે છે.",
    },
  },
  {
    id: "sample-embroidered-potli",
    benchmarkId: "embroidered-potli-bag",
    label: "Embroidered Potli",
    subtitle: "Mirror & zari work silk pouch · Kutch cluster",
    imagePath: "/samples/embroidered-potli.jpg",
    artisanName: "Meena Ben Ahir (Kutch Mahila Mandal)",
    cluster: "Bhuj & Anjar, Kutch, Gujarat",
    localPrice: 360,
    laborHours: 5.5,
    craftTechnique: "Abhla Mirror & Soof Embroidery",
    giTagEligible: true,
    giTagLabel: "GI-Tag Cluster · Kutch Embroidery",
    careInstructions:
      "Spot clean gently with a slightly damp muslin cloth. Keep away from direct perfume spray to protect brass zari and glass mirrors.",
    transcripts: {
      hi: "यह रेशमी कपड़े पर हाथ की कढ़ाई और शीशे के काम वाली पोटली है। मोतियों की लटकन लगाने और कढ़ाई में साढ़े पांच घंटे लगे, हाट में ₹360 मिलते हैं।",
      en: "This is a handcrafted silk potli clutch with traditional Kutch mirror work, gold zari embroidery, and beaded tassels. It takes 5.5 hours to stitch and sells for ₹360 at local haats.",
      bn: "এটি রেশমি কাপড়ের ওপর হাতের সূচিকর্ম ও আয়নার কাজ করা পোটলি ব্যাগ। তৈরি করতে ৫.৫ ঘণ্টা সময় লাগে এবং মেলায় ₹৩৬০ টাকায় বিক্রি হয়।",
      mr: "ही रेशमी कापडावर हाताने भरतकाम आणि आरशांचे काम केलेली पोटली बॅग आहे. यासाठी ५.५ तास लागतात आणि बाजारात ₹३६० ला विकली जाते.",
      ta: "இது பட்டுத்துணியில் கை எம்பிராய்டரி மற்றும் கண்ணாடி வேலைப்பாடு கொண்ட பொட்லி பை. செய்ய 5.5 மணி நேரம் ஆகும்; உள்ளூரில் ₹360-க்கு விற்கிறோம்.",
      gu: "આ રેશમી કાપડ પર કચ્છી આભલા અને સોનેરી જરીનું ભરતકામ કરેલી પોટલી બેગ છે. બનાવવામાં ૫.૫ કલાક લાગે છે અને હાટમાં ₹૩૬૦ મળે છે.",
    },
  },
];

export function buildGroundedDemoListing(params: {
  id: string;
  language: SupportedLanguage;
  sampleId?: string;
  textNote?: string;
  hasAudio?: boolean;
  createdAt?: string;
}): GeneratedListing {
  const sample = SAMPLE_CRAFT_PRESETS.find((s) => s.id === params.sampleId);
  const queryText = [
    sample?.label,
    sample?.subtitle,
    params.textNote,
    sample ? sample.transcripts[params.language] : "",
  ]
    .filter(Boolean)
    .join(" ");

  const benchmark =
    (sample ? getBenchmarkById(sample.benchmarkId) : undefined) ??
    (queryText ? findBestBenchmark(queryText) : undefined) ??
    getBenchmarkById("terracotta-diya-set")!;

  const laborHours =
    sample?.laborHours ??
    Number(
      ((benchmark.typicalLaborHours.min + benchmark.typicalLaborHours.max) / 2).toFixed(1)
    );
  const localPriceMentioned =
    sample?.localPrice ??
    Math.round((benchmark.localFairPriceRange.min + benchmark.localFairPriceRange.max) / 2);

  const pricing = computeGroundedPricing(benchmark, {
    estimatedLaborHours: laborHours,
    localPriceMentioned,
  });

  const richCopyMap: Record<
    string,
    {
      materials: string[];
      story: string;
      careInstructions: string;
      giTagEligible: boolean;
      giTagLabel: string;
      craftTechnique: string;
      tags: string[];
      hiTitle: string;
      hiDesc: string;
      regionalTitle: Record<SupportedLanguage, string>;
      regionalDesc: Record<SupportedLanguage, string>;
    }
  > = {
    "bhujodi-wool-shawl": {
      materials: [
        "Rain-fed indigenous Kala cotton yarn",
        "Natural botanical dyes (madder, indigo, ochre)",
        "Extra-weft geometric Kutch loom border",
      ],
      story:
        "Handwoven over 14 patient hours on a sunken pit loom in Bhujodi, Kutch, this breathable Kala-cotton shawl carries centuries-old extra-weft diamond motifs passed down by Vankar weaving families. Softens naturally with every wear while honoring rain-fed desert farming.",
      careInstructions:
        "Dry clean recommended or hand wash separately in cold water with mild reetha soap. Dry flat in shade; store folded in unbleached cotton muslin.",
      giTagEligible: true,
      giTagLabel: "GI-Tag Eligible · Kutch Shawl",
      craftTechnique: "Extra-Weft Pit-Loom Weaving",
      tags: [
        "Bhujodi Handloom",
        "Kala Cotton Shawl",
        "Kutch Craft Cluster",
        "Extra-Weft Weave",
        "GI-Tag Eligible",
      ],
      hiTitle: "हाथ से बुनी कच्छी काला-कॉटन उत्सव शॉल — भुजोडी पिट लूम",
      hiDesc:
        "भुज, गुजरात के कच्छ लूम कलेक्टिव द्वारा 14 घंटे की मेहनत से जैविक काला-कॉटन और प्राकृतिक रंगों में बुनी गई पारंपरिक शॉल।",
      regionalTitle: {
        en: "Handwoven Kutchi Kala-Cotton Festive Shawl",
        hi: "हाथ से बुनी कच्छी काला-कॉटन उत्सव शॉल",
        bn: "হাতে বোনা কচ্ছি কালা-কটন উৎসব শাল",
        mr: "हाताने विणलेली कच्छी काला-कॉटन उत्सवी शाल",
        ta: "கைத்தறி கட்சி காலா-பருத்தி பண்டிகை சால்வை",
        gu: "હાથે વણેલી કચ્છી કાલા-કોટન ઉત્સવ શાલ",
      },
      regionalDesc: {
        en: "Breathable extra-weft Kala cotton shawl handwoven on traditional pit looms in Bhujodi, Kutch.",
        hi: "भुजोडी, कच्छ के पिट लूम पर 14 घंटे की बुनाई से तैयार शुद्ध काला-कॉटन शॉल।",
        bn: "ভুজোডির ঐতিহ্যবাহী তাঁতে ১৪ ঘণ্টায় বোনা খাঁটি কালা-কটন শাল।",
        mr: "भुजोडी, कच्छच्या पारंपरिक मागावर १४ तासांत विणलेली शुद्ध काला-कॉटन शाल.",
        ta: "புஜோடி குழித்தறியில் 14 மணி நேரத்தில் நெய்யப்பட்ட தூய காலா-பருத்தி சால்வை.",
        gu: "ભુજોડી, કચ્છની પરંપરાગત ખાડા-શાળ પર ૧૪ કલાકની વણાટથી તૈયાર શુદ્ધ કાલા-કોટન શાલ.",
      },
    },
    "terracotta-diya-set": {
      materials: [
        "Sun-cured alluvial river clay",
        "Natural geru & smoked-rim mineral finish",
        "Hand-rolled organic beeswax & cotton wicks",
      ],
      story:
        "Wheel-thrown in small batches and smoked-kiln fired by Kamla Devi Prajapati's SHG, this 16-piece collector diya gift box features deep beeswax-sealed bases and organic wicks—clearly distinct from standard 12-pc everyday packs.",
      careInstructions:
        "Wipe gently with a soft dry cloth after festive lighting. Store wrapped individually in kraft tissue to preserve smoked rims.",
      giTagEligible: true,
      giTagLabel: "GI-Tag Cluster · Pokhran Pottery",
      craftTechnique: "Wheel-Thrown Smoked Terracotta",
      tags: [
        "Terracotta Diya Gift Box",
        "16-Piece Smoked Finish",
        "Eco Friendly Clay Craft",
        "Rural Women SHG",
        "Indian Pottery Decor",
      ],
      hiTitle: "पोखरण स्मोक्ड-रिम टेराकोटा दीया कलेक्टर बॉक्स (16 पीस)",
      hiDesc:
        "कमला देवी प्रजापति (माँ दुर्गा SHG) द्वारा धुएँ-भट्टे में पकाए गए 16 विशेष टेराकोटा दीयों का गिफ्ट बॉक्स, ऑर्गेनिक बाती सहित।",
      regionalTitle: {
        en: "Pokhran Smoked-Rim Terracotta Diya Collector Box (Set of 16)",
        hi: "पोखरण स्मोक्ड-रिम टेराकोटा दीया कलेक्टर बॉक्स (16 पीस)",
        bn: "পোখরান স্মোকড-রিম টেরাকোটা প্রদীপ গিফট বক্স (১৬টি)",
        mr: "पोखरण स्मोक्ड-रिम टेराकोटा दिवा गिफ्ट बॉक्स (१६ नग)",
        ta: "பொக்ரான் புகை-விளிம்பு சுடுமண் அகல் விளக்கு பெட்டி (16 எண்ணம்)",
        gu: "પોખરણ સ્મોક્ડ-રિમ ટેરાકોટા દીવા કલેક્ટર બોક્સ (૧૬ નંગ)",
      },
      regionalDesc: {
        en: "16-piece kiln-smoked terracotta diya collector gift box with beeswax finish & organic cotton wicks.",
        hi: "बीज़वैक्स फिनिश व ऑर्गेनिक बाती के साथ 16 विशेष स्मोक्ड टेराकोटा दीये।",
        bn: "মৌমোমের ফিনিশ ও জৈব সলতে সহ ১৬টি বিশেষ পোড়ামাটির প্রদীপ উপহার বক্স।",
        mr: "नैसर्गिक मेण फिनिश आणि सेंद्रिय वातींसह १६ विशेष स्मोक्ड टेराकोटा दिव्यांचा संच.",
        ta: "தேன்கூடு மெழுகு மற்றும் பருத்தி திரிகளுடன் கூடிய 16 எண்ணம் கொண்ட சுடுமண் அகல் பரிசுப் பெட்டி.",
        gu: "બીઝવેક્સ ફિનિશ અને ઓર્ગેનિક વાટ સાથે ૧૬ ખાસ સ્મોક્ડ ટેરાકોટા દીવાઓનું ગિફ્ટ બોક્સ.",
      },
    },
    "handloom-cotton-saree": {
      materials: [
        "Unbleached 100s count handspun cotton",
        "Madder & terracotta mineral yarn dyes",
        "Metallic gold-toned zari border thread",
      ],
      story:
        "Woven thread by thread on a traditional sunken pit loom in Phulia, this breathable Jamdani cotton saree preserves centuries-old discontinuous weft motifs. Twenty hours of patient loom craft ensure crisp drape and heirloom comfort.",
      careInstructions:
        "Hand wash gently in cold water with mild soap. Do not wring or bleach; dry in shade and lightly steam-press on reverse.",
      giTagEligible: true,
      giTagLabel: "GI-Tag Eligible · Jamdani Handloom",
      craftTechnique: "Pit-Loom Jamdani Weaving",
      tags: [
        "Handloom Jamdani Saree",
        "Phulia Cotton Weave",
        "Slow Fashion India",
        "Artisan Pit Loom",
        "Terracotta Gold Pallu",
      ],
      hiTitle: "फुलिया हैंडलूम जामदानी कॉटन साड़ी — टेराकोटा ज़री बॉर्डर",
      hiDesc:
        "पारंपरिक पिट लूम पर 20 घंटों की कारीगरी से बुनी गई शुद्ध सूती जामदानी साड़ी। हल्की, हवादार और त्योहारों व विशेष अवसरों के लिए शानदार।",
      regionalTitle: {
        en: "Handloom Tangail & Jamdani Cotton Saree",
        hi: "फुलिया हैंडलूम जामदानी कॉटन साड़ी",
        bn: "ফুলিয়া হ্যান্ডলুম জামদানি সুতির শাড়ি — টেরাকোটা জরির পাড়",
        mr: "फुलिया हातमाग जामदानी सुती साडी — टेराकोटा जरी काठ",
        ta: "புலியா கைத்தறி ஜாம்தானி பருத்தி சேலை — சுடுமண் ஜரிகை கரை",
        gu: "ફુલિયા હાથશાળ જામદાની સુતરાઉ સાડી — ટેરાકોટા જરી બોર્ડર",
      },
      regionalDesc: {
        en: "Pure handspun cotton Jamdani saree woven on traditional pit looms in Phulia.",
        hi: "पिट लूम पर बुनी गई शुद्ध सूती जामदानी साड़ी।",
        bn: "ফুলিয়ার ঐতিহ্যবাহী গর্ত-তাঁতে ২০ ঘণ্টার নিপুণ বুননে তৈরি খাঁটি সুতির জামদানি শাড়ি।",
        mr: "पारंपारिक खड्डा-मागावर २० तासांच्या मेहनतीने विणलेली शुद्ध सुती जामदानी साडी.",
        ta: "பாரம்பரிய குழித்தறியில் 20 மணி நேர உழைப்பில் நெய்யப்பட்ட தூய பருத்தி ஜாம்தானி சேலை.",
        gu: "પરંપરાગત ખાડા-શાળ પર ૨૦ કલાકની મહેનતથી વણેલી શુદ્ધ સુતરાઉ જામદાની સાડી.",
      },
    },
    "embroidered-potli-bag": {
      materials: [
        "Raw art silk outer shell & cotton lining",
        "Hand-cut Kutch glass mirrors (abhla)",
        "Gold zari thread & braided pearl tassels",
      ],
      story:
        "Stitched by women artisans of the Kutch Mahila Mandal, this festive silk potli pairs traditional abhla mirror work with dense gold zari florals and hand-strung bead tassels—spacious enough for a smartphone and wedding essentials.",
      careInstructions:
        "Spot clean lightly with a soft damp cloth. Keep away from direct moisture and perfume sprays to preserve mirror luster.",
      giTagEligible: true,
      giTagLabel: "GI-Tag Cluster · Kutch Embroidery",
      craftTechnique: "Abhla Mirror & Soof Embroidery",
      tags: [
        "Kutch Mirror Potli",
        "Hand Embroidered Clutch",
        "Indian Wedding Return Gift",
        "Artisan Silk Pouch",
        "Women SHG Craft",
      ],
      hiTitle: "कच्छी मिरर और ज़री कढ़ाई वाली रेशमी पोटली बैग",
      hiDesc:
        "रेशमी कपड़े पर पारंपरिक कच्छी शीशे और सुनहरे ज़री धागे की हाथ की कढ़ाई। शादी-ब्याह और त्योहारों के लिए आकर्षक लटकन सहित।",
      regionalTitle: {
        en: "Kutch Mirror & Thread Embroidered Silk Potli Bag",
        hi: "कच्छी मिरर और ज़री कढ़ाई वाली रेशमी पोटली बैग",
        bn: "কচ্ছ আয়না ও জরির সূচিকর্ম করা সিল্ক পোটলি ব্যাগ",
        mr: "कच्छी आरसा व जरी भरतकामाची रेशमी पोटली बॅग",
        ta: "கட்ச் கண்ணாடி மற்றும் ஜரிகை கை எம்பிராய்டரி பட்டு பொட்லி பை",
        gu: "કચ્છી આભલા અને જરી ભરતકામની રેશમી પોટલી બેગ",
      },
      regionalDesc: {
        en: "Handcrafted silk potli pouch adorned with Kutch mirror work and beaded drawstrings.",
        hi: "रेशमी कपड़े पर कच्छी शीशे और ज़री कढ़ाई वाली सुंदर पोटली।",
        bn: "ঐতিহ্যবাহী কচ্ছ আয়নার কাজ ও মুক্তোর ঝালরযুক্ত হস্তনির্মিত সিল্ক পোটলি।",
        mr: "पारंपारिक कच्छी आरशांचे काम आणि मोत्यांच्या गोंड्यांसह हाताने विणलेली रेशमी पोटली.",
        ta: "பாரம்பரிய கட்ச் கண்ணாடி வேலைப்பாடு மற்றும் முத்து குஞ்சங்களுடன் கூடிய கைவினை பட்டு பொட்லி.",
        gu: "કચ્છી આભલા અને મોતીના લટકણ સાથે હાથે બનાવેલી સુંદર રેશમી પોટલી બેગ.",
      },
    },
  };

  const copy = richCopyMap[benchmark.id] ?? {
    materials: [
      "Locally sourced natural craft materials",
      "Traditional hand tools & natural finish",
    ],
    story: `${benchmark.name} handcrafted in ${benchmark.cluster}. ${benchmark.seasonalDemandTip}`,
    careInstructions:
      "Dust gently with a dry soft cloth. Keep away from prolonged dampness or harsh chemical cleaners.",
    giTagEligible: true,
    giTagLabel: `GI-Tag Cluster · ${benchmark.cluster.split(",")[0]}`,
    craftTechnique: `${benchmark.category} Handcraft`,
    tags: [
      benchmark.category,
      "Handmade in India",
      "Fair Trade Artisan",
      benchmark.cluster.split(",")[0],
    ],
    hiTitle: `${benchmark.name} — कारीगर हस्तशिल्प`,
    hiDesc: `${benchmark.cluster} के ग्रामीण कारीगरों द्वारा ${laborHours} घंटे की मेहनत से हाथ से निर्मित।`,
    regionalTitle: {
      en: benchmark.name,
      hi: `${benchmark.name} — हस्तशिल्प`,
      bn: `${benchmark.name} — হস্তশিল্প`,
      mr: `${benchmark.name} — हस्तकला`,
      ta: `${benchmark.name} — கைவினைப் பொருள்`,
      gu: `${benchmark.name} — હસ્તકલા`,
    },
    regionalDesc: {
      en: benchmark.seasonalDemandTip,
      hi: `${benchmark.cluster} के कारीगरों द्वारा निर्मित।`,
      bn: `${benchmark.cluster}-এর কারিগরদের হাতে তৈরি।`,
      mr: `${benchmark.cluster} येथील कारागिरांनी हाताने बनवलेले.`,
      ta: `${benchmark.cluster} கைவினைஞர்களால் கையால் செய்யப்பட்டது.`,
      gu: `${benchmark.cluster}ના કારીગરો દ્વારા હાથે બનાવેલ.`,
    },
  };

  const lang = params.language;
  const voiceScriptMap: Record<SupportedLanguage, string> = {
    hi: `आपकी कारीगरी बहुत सुंदर है। सामग्री के ₹${pricing.materialCost} और ${laborHours} घंटे की मेहनत के अनुसार, इस उत्पाद की उचित कीमत ₹${pricing.recommendedFloor} होनी चाहिए—जो आपके स्थानीय दाम ₹${pricing.localFairPrice} से ${pricing.upliftPercent}% अधिक है। बड़े शहरों में यही शिल्प ₹${pricing.urbanBenchmark} तक बिकता है।`,
    en: `Your craft listing is ready! Accounting for ₹${pricing.materialCost} in materials and ${laborHours} hours of artisan labor, your fair minimum price is ₹${pricing.recommendedFloor}, which is ${pricing.upliftPercent}% higher than your local price of ₹${pricing.localFairPrice}. Urban D2C brands sell similar crafts around ₹${pricing.urbanBenchmark}.`,
    bn: `আপনার হস্তশিল্পের তালিকা প্রস্তুত! কাঁচামালের ₹${pricing.materialCost} এবং ${laborHours} ঘণ্টার শ্রম অনুযায়ী ন্যায্য ন্যূনতম দাম হওয়া উচিত ₹${pricing.recommendedFloor}, যা আপনার স্থানীয় দাম ₹${pricing.localFairPrice}-এর চেয়ে ${pricing.upliftPercent}% বেশি।`,
    mr: `तुमच्या हस्तकलेची यादी तयार आहे! कच्च्या मालाचे ₹${pricing.materialCost} आणि ${laborHours} तासांच्या मेहनतीनुसार योग्य किमान किंमत ₹${pricing.recommendedFloor} असावी, जी स्थानिक ₹${pricing.localFairPrice} किमतीपेक्षा ${pricing.upliftPercent}% जास्त आहे.`,
    ta: `உங்கள் கைவினைப் பொருள் பட்டியல் தயார்! மூலப்பொருள் ₹${pricing.materialCost} மற்றும் ${laborHours} மணி நேர உழைப்புக்கு ஏற்ப நியாயமான குறைந்தபட்ச விலை ₹${pricing.recommendedFloor} ஆகும்; இது உள்ளூர் விலையான ₹${pricing.localFairPrice}-ஐ விட ${pricing.upliftPercent}% அதிகம்.`,
    gu: `તમારી હસ્તકલાની યાદી તૈયાર છે! કાચા માલના ₹${pricing.materialCost} અને ${laborHours} કલાકની મહેનત મુજબ યોગ્ય કિંમત ₹${pricing.recommendedFloor} હોવી જોઈએ — જે સ્થાનિક ભાવ ₹${pricing.localFairPrice} કરતાં ${pricing.upliftPercent}% વધુ છે.`,
  };

  const aiReviewByLanguage: Record<SupportedLanguage, string> = {
    en: `AI Review: Verified ${benchmark.category} craftsmanship from ${sample?.cluster ?? benchmark.cluster} (${laborHours} hrs handwork). Fair price ₹${pricing.recommendedFloor} provides +${pricing.upliftPercent}% uplift over typical middleman payout (₹${pricing.localFairPrice}).`,
    hi: `AI समीक्षा: ${sample?.cluster ?? benchmark.cluster} की सत्यापित ${benchmark.category} कारीगरी (${laborHours} घंटे का श्रम)। ₹${pricing.recommendedFloor} की उचित कीमत बिचौलिया दर (₹${pricing.localFairPrice}) से +${pricing.upliftPercent}% अधिक है।`,
    bn: `AI পর্যালোচনা: ${sample?.cluster ?? benchmark.cluster}-এর যাচাইকৃত হস্তশিল্প (${laborHours} ঘণ্টার শ্রম)। ₹${pricing.recommendedFloor} ন্যায্য মূল্য স্থানীয় দামের (₹${pricing.localFairPrice}) চেয়ে +${pricing.upliftPercent}% বেশি।`,
    mr: `AI आढावा: ${sample?.cluster ?? benchmark.cluster} ची प्रमाणित हस्तकला (${laborHours} तासांचे कौशल्य). ₹${pricing.recommendedFloor} ही योग्य किंमत स्थानिक दरापेक्षा (₹${pricing.localFairPrice}) +${pricing.upliftPercent}% जास्त आहे.`,
    ta: `AI மதிப்பாய்வு: ${sample?.cluster ?? benchmark.cluster} சரிபார்க்கப்பட்ட கைவினை (${laborHours} மணி உழைப்பு). ₹${pricing.recommendedFloor} நியாய விலை உள்ளூர் விலையை (₹${pricing.localFairPrice}) விட +${pricing.upliftPercent}% அதிகம்.`,
    gu: `AI સમીક્ષા: ${sample?.cluster ?? benchmark.cluster} ની ચકાસાયેલ હસ્તકલા (${laborHours} કલાકની મહેનત). ₹${pricing.recommendedFloor} ની યોગ્ય કિંમત સ્થાનિક વચેટિયા દર (₹${pricing.localFairPrice}) કરતા +${pricing.upliftPercent}% વધુ છે.`,
  };

  const seasonalTipByLang: Record<SupportedLanguage, string> = {
    en: benchmark.seasonalDemandTip,
    hi: `${benchmark.cluster} के कारीगरों की मांग त्योहार व गिफ्टिंग सीज़न में अधिक रहती है — 92% सीधा भुगतान व सुरक्षित पैकेजिंग जोड़ें।`,
    bn: `${benchmark.cluster}-এর হস্তশিল্পের চাহিদা উৎসব ও উপহারের মৌসুমে বেশি — পরিবেশবান্ধব প্যাকেজিংয়ে বিক্রি বাড়বে।`,
    mr: `${benchmark.cluster} च्या हस्तकलेला सण आणि भेटवस्तूंच्या काळात जास्त मागणी असते — थेट पॅकेजिंगसह विक्री वाढवा.`,
    ta: `${benchmark.cluster} கைவினைகளுக்கு பண்டிகை மற்றும் பரிசுக் காலங்களில் அதிக தேவை உள்ளது — நேரடி பேக்கிங் விற்பனையை உயர்த்தும்.`,
    gu: `${benchmark.cluster} ની હસ્તકલાની માંગ તહેવાર અને ગિફ્ટિંગ સીઝનમાં વધુ રહે છે — સુરક્ષિત પેકેજિંગ સાથે વેચાણ વધશે.`,
  };

  const baseListing: GeneratedListing = {
    id: params.id,
    createdAt: params.createdAt ?? "2026-12-01T10:00:00.000Z",
    mode: "demo-grounded",
    selectedLanguage: lang,
    productTitle: copy.regionalTitle.en ?? benchmark.name,
    category: benchmark.category,
    cluster: sample?.cluster ?? benchmark.cluster,
    materialsDetected: copy.materials,
    estimatedLaborHours: laborHours,
    localPriceMentioned: pricing.localFairPrice,
    craftStory: copy.story,
    aiReview: aiReviewByLanguage[lang] ?? aiReviewByLanguage.en,
    aiReviewByLanguage,
    careInstructions:
      sample?.careInstructionsByLanguage?.[lang] ??
      sample?.careInstructions ??
      copy.careInstructions,
    careInstructionsByLanguage: sample?.careInstructionsByLanguage ?? {
      en: copy.careInstructions,
      hi: "सॉफ्ट सूखे कपड़े से हल्के हाथों साफ करें और नमी से बचाकर रखें।",
      bn: "নরম শুকনো কাপড় দিয়ে হালকাভাবে মুছে আর্দ্রতা থেকে দূরে রাখুন।",
      mr: "मऊ कोरड्या कापडाने हळुवार पुसा आणि ओलाव्यापासून दूर ठेवा.",
      ta: "மென்மையான உலர்ந்த துணியால் துடைத்து ஈரப்பதத்திலிருந்து விலக்கி வைக்கவும்.",
      gu: "નરમ સૂકા કપડાથી હળવે હાથે સાફ કરો અને ભેજથી દૂર રાખો.",
    },
    giTagEligible: sample?.giTagEligible ?? copy.giTagEligible,
    giTagLabel:
      sample?.giTagLabelByLanguage?.[lang] ??
      sample?.giTagLabel ??
      copy.giTagLabel,
    giTagLabelByLanguage: sample?.giTagLabelByLanguage ?? {
      en: copy.giTagLabel,
      hi: `GI-टैग क्लस्टर · ${benchmark.cluster.split(",")[0]}`,
      bn: `GI-ট্যাগ ক্লাস্টার · ${benchmark.cluster.split(",")[0]}`,
      mr: `GI-टॅग क्लस्टर · ${benchmark.cluster.split(",")[0]}`,
      ta: `GI-குறிச்சொல் தொகுப்பு · ${benchmark.cluster.split(",")[0]}`,
      gu: `GI-ટેગ પાત્ર · ${benchmark.cluster.split(",")[0]}`,
    },
    craftTechnique: sample?.craftTechnique ?? copy.craftTechnique,
    seoTags: copy.tags,
    translations: {
      en: {
        title: copy.regionalTitle.en ?? benchmark.name,
        description: copy.story,
      },
      hi: {
        title: copy.hiTitle,
        description: copy.hiDesc,
      },
      regional: {
        language: lang,
        code: lang,
        title: copy.regionalTitle[lang] ?? benchmark.name,
        description: copy.regionalDesc[lang] ?? copy.story,
      },
      byLanguage: {
        en: { title: copy.regionalTitle.en ?? benchmark.name, description: copy.story },
        hi: { title: copy.hiTitle, description: copy.hiDesc },
        bn: { title: copy.regionalTitle.bn, description: copy.regionalDesc.bn },
        mr: { title: copy.regionalTitle.mr, description: copy.regionalDesc.mr },
        ta: { title: copy.regionalTitle.ta, description: copy.regionalDesc.ta },
        gu: { title: copy.regionalTitle.gu, description: copy.regionalDesc.gu },
      },
    },
    pricing: {
      ...pricing,
      seasonalPeakByLanguage: {
        en: pricing.seasonalPeak,
        hi: "त्योहारी व सर्दी का मौसम (अक्टूबर–फ़रवरी)",
        bn: "উৎসব ও শীতের মৌসুম (অক্টোবর–ফেব্রুয়ারি)",
        mr: "सण आणि हिवाळी हंगाम (ऑक्टोबर–फेब्रुवारी)",
        ta: "பண்டிகை & குளிர்காலம் (அக்டோபர்–பிப்ரவரி)",
        gu: "તહેવાર અને શિયાળાની સીઝન (ઓક્ટો–ફેબ્રુ)",
      },
      seasonalDemandTipByLanguage: seasonalTipByLang,
    },
    voiceSummaryScript: voiceScriptMap[lang] ?? voiceScriptMap.hi,
    voiceSummaryByLanguage: voiceScriptMap,
    voiceTranscript:
      params.textNote ||
      (sample ? sample.transcripts[lang] : undefined) ||
      (params.hasAudio ? "Voice note analyzed by KalaSetu AI." : undefined),
    artisanName: sample?.artisanName ?? "Gramin Kala Self-Help Group",
    artisanPhone: "919876543210",
    photos: sample
      ? {
          rawDataUrl: sample.imagePath,
          whiteCatalogDataUrl: sample.imagePath,
          warmStudioDataUrl: sample.imagePath,
          enhancementMode: "studio-fallback",
        }
      : undefined,
  };

  baseListing.ondcPayload = buildOndcCatalogPayload(baseListing);
  return baseListing;
}

export function getPreseededStorefronts(): GeneratedListing[] {
  return SAMPLE_CRAFT_PRESETS.map((preset) =>
    buildGroundedDemoListing({
      id: preset.id,
      language: "hi",
      sampleId: preset.id,
    })
  );
}
