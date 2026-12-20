import {
  buildOndcCatalogPayload,
  computeGroundedPricing,
  getBenchmarkById,
} from "@/lib/pricing";
import {
  SeededShopStore,
  ShopCategory,
  ShopListing,
  SupportedLanguage,
} from "@/lib/types";

interface LocalizedArtCopy {
  title: string;
  description: string;
  seasonalTip: string;
}

interface ArtworkSeed {
  id: string;
  benchmarkId: string;
  imagePath: string;
  shopCategoryOverride?: Exclude<ShopCategory, "all">;
  categories?: Exclude<ShopCategory, "all">[];
  laborHours: number;
  localPrice: number;
  priceOverride?: number;
  materials: string[];
  seoTags: string[];
  localized: Record<SupportedLanguage, LocalizedArtCopy>;
}

interface StoreSeedConfig {
  id: string;
  shopCategory: Exclude<ShopCategory, "all">;
  shopThumbnail: string;
  workplacePhoto: string;
  email: string;
  password: string;
  phone: string;
  upiId: string;
  aadhaarLast4: string;
  localizedShop: Partial<
    Record<
      SupportedLanguage,
      {
        shopName: string;
        artisanName: string;
        villageState: string;
        materialSpecialty: string;
      }
    >
  > & {
    en: {
      shopName: string;
      artisanName: string;
      villageState: string;
      materialSpecialty: string;
    };
    hi: {
      shopName: string;
      artisanName: string;
      villageState: string;
      materialSpecialty: string;
    };
    bn: {
      shopName: string;
      artisanName: string;
      villageState: string;
      materialSpecialty: string;
    };
    mr: {
      shopName: string;
      artisanName: string;
      villageState: string;
      materialSpecialty: string;
    };
    ta: {
      shopName: string;
      artisanName: string;
      villageState: string;
      materialSpecialty: string;
    };
  };
  artworks: ArtworkSeed[];
}

function makeLocalizedArt(
  enTitle: string,
  enDesc: string,
  enTip: string,
  hiTitle: string,
  hiDesc: string,
  bnTitle: string,
  mrTitle: string,
  taTitle: string,
  guTitle?: string
): Record<SupportedLanguage, LocalizedArtCopy> {
  return {
    en: { title: enTitle, description: enDesc, seasonalTip: enTip },
    hi: { title: hiTitle, description: hiDesc, seasonalTip: enTip },
    bn: { title: bnTitle, description: enDesc, seasonalTip: enTip },
    mr: { title: mrTitle, description: enDesc, seasonalTip: enTip },
    ta: { title: taTitle, description: enDesc, seasonalTip: enTip },
    gu: { title: guTitle || enTitle, description: enDesc, seasonalTip: enTip },
  };
}

const RAW_STORES: StoreSeedConfig[] = [
  {
    id: "store-kutch-loom",
    shopCategory: "handloom",
    shopThumbnail: "/samples/kutch-shawl.jpg",
    workplacePhoto: "/samples/kutch-tangaliya-stole.jpg",
    email: "meera@kalasetu.in",
    password: "craft123",
    phone: "919825114401",
    upiId: "meerakutch@upi",
    aadhaarLast4: "3214",
    localizedShop: {
      en: {
        shopName: "Kutch Loom Collective",
        artisanName: "Meera Devi",
        villageState: "Bhuj, Gujarat",
        materialSpecialty: "Handwoven Kutchi shawls & embroidered pouches",
      },
      hi: {
        shopName: "कच्छ लूम कलेक्टिव",
        artisanName: "मीरा देवी",
        villageState: "भुज, गुजरात",
        materialSpecialty: "हाथ से बुनी कच्छी शॉल व कढ़ाईदार पोटली",
      },
      bn: {
        shopName: "কচ্ছ লুম কালেক্টিভ",
        artisanName: "মীরা দেবী",
        villageState: "ভুজ, গুজরাট",
        materialSpecialty: "হাতে বোনা কচ্ছি শাল ও এমব্রয়ডারি পাউচ",
      },
      mr: {
        shopName: "कच्छ लूम कलेक्टिव्ह",
        artisanName: "मीरा देवी",
        villageState: "भुज, गुजरात",
        materialSpecialty: "हातमागावरील कच्छी शाल व भरतकामाचे पाऊच",
      },
      ta: {
        shopName: "கட்ச் தறி கூட்டுறவு",
        artisanName: "மீரா தேவி",
        villageState: "புஜ், குஜராத்",
        materialSpecialty: "கைத்தறி கட்சி சால்வை & எம்பிராய்டரி பைகள்",
      },
      gu: {
        shopName: "કચ્છ લૂમ કલેક્ટિવ",
        artisanName: "મીરા દેવી",
        villageState: "ભુજ, ગુજરાત",
        materialSpecialty: "હાથે વણેલી કચ્છી શાલ અને આભલા ભરતકામના પાઉચ",
      },
    },
    artworks: [
      {
        id: "art-kutch-shawl",
        benchmarkId: "bhujodi-extra-weft-shawl",
        imagePath: "/samples/kutch-shawl.jpg",
        categories: ["handloom", "embroidery"],
        laborHours: 14,
        localPrice: 1200,
        priceOverride: 2650,
        materials: [
          "Indigenous rain-fed Kala cotton yarn",
          "Extra-weft geometric Kutch loom motifs",
        ],
        seoTags: ["Kutch Loom", "Handwoven Shawl", "Bhuj Gujarat"],
        localized: makeLocalizedArt(
          "Handwoven Kutchi Kala-Cotton Festive Shawl",
          "Handloom-woven shawl from Bhuj crafted with organic rain-fed Kala cotton and signature extra-weft Kutch borders.",
          "Promote heirloom breathable Kala cotton weave for winter & gifting.",
          "हाथ से बुनी कच्छी काला-कॉटन उत्सव शॉल",
          "भुज की कारीगरों द्वारा जैविक काला-कॉटन और पारंपरिक कच्छी बुनाई से तैयार की गई शॉल।",
          "হাতে বোনা কচ্ছি কালা-কটন উৎসব শাল",
          "हाताने विणलेली कच्छी काला-कॉटन उत्सवी शाल",
          "கைத்தறி கட்சி காலா-பருத்தி பண்டிகை சால்வை",
          "હાથે વણેલી કચ્છી કાલા-કોટન ઉત્સવ શાલ"
        ),
      },
      {
        id: "art-kutch-pouch",
        benchmarkId: "kutchi-mirror-potli",
        imagePath: "/samples/kutch-pouch.jpg",
        shopCategoryOverride: "embroidery",
        categories: ["embroidery", "handloom"],
        laborHours: 5.5,
        localPrice: 450,
        priceOverride: 1180,
        materials: [
          "Pure raw silk fabric",
          "Hand-stitched Soof embroidery & shisha mirrors",
        ],
        seoTags: ["Kutchi Embroidery", "Festive Pouch", "Mirror Work"],
        localized: makeLocalizedArt(
          "Kutchi Soof & Shisha Mirror Embroidered Pouch",
          "Vibrant raw-silk drawstring pouch adorned with counted-thread Soof needlework and hand-tacked shisha mirrors from Bhuj.",
          "Bundle as wedding & Diwali return-gift pouches with braided tassels.",
          "कच्छी सूफ और शीशा कढ़ाईदार पोटली पाउच",
          "भुज की बारीक सूफ कढ़ाई और असली शीशा जड़ाई से सजी हस्तनिर्मित रेशमी पोटली।",
          "কচ্ছি সুফ ও আয়না কারুকাজ করা পাউচ",
          "कच्छी सूफ व आरसा भरतकामाचा पाऊच",
          "கட்சி கண்ணாடி & பட்டு எம்பிராய்டரி பை",
          "કચ્છી સૂફ અને આભલા ભરતકામ પોટલી પાઉચ"
        ),
      },
      {
        id: "art-kutch-stole",
        benchmarkId: "tangaliya-weave-stole",
        imagePath: "/samples/kutch-tangaliya-stole.jpg",
        categories: ["handloom", "embroidery"],
        laborHours: 9,
        localPrice: 920,
        priceOverride: 2190,
        materials: [
          "Hand-spun cotton-silk blend",
          "Beaded Tangaliya dot-resist weave",
        ],
        seoTags: ["Tangaliya Weave", "Gujarat Stole", "Artisan Textile"],
        localized: makeLocalizedArt(
          "Bhujodi Tangaliya Dotted Extra-Weft Loom Stole",
          "Reversible handwoven stole featuring raised Tangaliya beaded dot geometry in warm ochre and terracotta wool-cotton accents.",
          "Pair with linen kurtas for breathable heritage layering.",
          "भुजोडी टांगलिया डबल-वीव हैंडलूम स्टोल",
          "भुज में हस्तनिर्मित टांगलिया बिंदू डिज़ाइन वाला कोमल कॉटन-सिल्क स्टोल।",
          "ভুজোডি তাঙ্গালিয়া হ্যান্ডলুম স্টোল",
          "भुजोडी टांगलिया हातमाग स्टोल",
          "புஜோடி தாங்கலியா கைத்தறி தோல் துண்டு",
          "ભુજોડી ટાંગલિયા હેન્ડલૂમ સ્ટોલ"
        ),
      },
    ],
  },
  {
    id: "store-bankura-terracotta",
    shopCategory: "terracotta",
    shopThumbnail: "/samples/bankura-horse.jpg",
    workplacePhoto: "/samples/bankura-diya-cluster.jpg",
    email: "ramesh@kalasetu.in",
    password: "craft123",
    phone: "919832011890",
    upiId: "rameshprajapati@upi",
    aadhaarLast4: "6492",
    localizedShop: {
      en: {
        shopName: "Bankura Terracotta Studio",
        artisanName: "Ramesh Prajapati",
        villageState: "Bankura, West Bengal",
        materialSpecialty: "Terracotta horses, clay diyas & hand-painted vases",
      },
      hi: {
        shopName: "बांकुड़ा टेराकोटा स्टूडियो",
        artisanName: "रमेश प्रजापति",
        villageState: "बांकुड़ा, पश्चिम बंगाल",
        materialSpecialty: "टेराकोटा घोड़े, मिट्टी के दीये व हाथ से पेंट किए फूलदान",
      },
      bn: {
        shopName: "বাঁকুড়া টেরাকোটা স্টুডিও",
        artisanName: "রমেশ প্রজাপতি",
        villageState: "বাঁকুড়া, পশ্চিমবঙ্গ",
        materialSpecialty: "বাঁকুড়ার ঘোড়া, মাটির প্রদীপ ও হাতে আঁকা ফুলদানি",
      },
      mr: {
        shopName: "बांकुरा टेराकोटा स्टुडिओ",
        artisanName: "रमेश प्रजापती",
        villageState: "बांकुरा, पश्चिम बंगाल",
        materialSpecialty: "टेराकोटा घोडे, मातीचे दिवे व हाताने रंगवलेली फुलदाणी",
      },
      ta: {
        shopName: "பாங்குரா டெரகோட்டா ஸ்டுடியோ",
        artisanName: "ரமேஷ் பிரஜாபதி",
        villageState: "பாங்குரா, மேற்கு வங்காளம்",
        materialSpecialty: "சுடுமண் குதிரைகள், அகல் விளக்குகள் & ஜாடிகள்",
      },
      gu: {
        shopName: "બાંકુડા ટેરાકોટા સ્ટુડિયો",
        artisanName: "રમેશ પ્રજાપતિ",
        villageState: "બાંકુડા, પશ્ચિમ બંગાળ",
        materialSpecialty: "ટેરાકોટા ઘોડા, માટીના દીવા અને હાથે રંગેલા ફૂલદાની",
      },
    },
    artworks: [
      {
        id: "art-bankura-horse",
        benchmarkId: "bankura-terracotta-horse",
        imagePath: "/samples/bankura-horse.jpg",
        categories: ["terracotta"],
        laborHours: 8,
        localPrice: 680,
        priceOverride: 1680,
        materials: [
          "Alluvial Panchmura river clay",
          "Smoked terracotta leaf-ear detailing",
        ],
        seoTags: ["Bankura Horse", "West Bengal Craft", "GI Terracotta"],
        localized: makeLocalizedArt(
          "Panchmura Hand-Coiled Bankura Terracotta Horse",
          "Iconic long-necked Panchmura terracotta sculpture assembled in hollow wheel-thrown segments and wood-fired to rich crimson-ochre.",
          "Include GI-cluster story card inside protective kraft foam box.",
          "पंचमुरा हाथ से बना बांकुड़ा टेराकोटा घोड़ा",
          "पश्चिम बंगाल की प्रसिद्ध पंचमुरा शैली में चाक और हाथ से गढ़ी गई लाल मिट्टी की कलाकृति।",
          "পাঁচমুড়ার হাতে গড়া বাঁকুড়ার টেরাকোটা ঘোড়া",
          "पंचमुरा हाताने घडवलेला बांकुरा टेराकोटा घोडा",
          "பாஞ்ச்முரா கைவண்ண பாங்குரா சுடுமண் குதிரை",
          "પંચમુરા હાથે ઘડેલો બાંકુડા ટેરાકોટા ઘોડો"
        ),
      },
      {
        id: "art-bankura-diya",
        benchmarkId: "terracotta-diya-set",
        imagePath: "/samples/bankura-diya-cluster.jpg",
        categories: ["terracotta"],
        laborHours: 5,
        localPrice: 280,
        priceOverride: 740,
        materials: [
          "Fine river-silt Bengal clay",
          "Natural mineral ochre slip",
        ],
        seoTags: ["Clay Diyas", "Bankura Pottery", "Festive Lights"],
        localized: makeLocalizedArt(
          "Bankura Burnished Festive Clay Diya Set (12 pcs)",
          "Fluted lotus-edge clay diyas wheel-thrown in Bankura and kiln-fired for smokeless long-burning festive radiance.",
          "Offer combo gift packs with pure beeswax & cotton wicks.",
          "बांकुड़ा नक्काशीदार मिट्टी के दीयों का सेट (12 पीस)",
          "बांकुड़ा के कारीगरों द्वारा तैयार कमल-किनारी वाले 12 टिकाऊ टेराकोटा दीये।",
          "বাঁকুড়ার কারুকাজ করা উৎসবের মাটির প্রদীপ সেট (১২টি)",
          "बांकुरा कोरीव मातीच्या दिव्यांचा संच (१२ नग)",
          "பாங்குரா கைவண்ண சுடுமண் அகல் விளக்கு தொகுப்பு (12)",
          "બાંકુડા નક્શીદાર માટીના દીવા સેટ (12 નંગ)"
        ),
      },
      {
        id: "art-bankura-vase",
        benchmarkId: "molela-terracotta-plaque",
        imagePath: "/samples/bankura-vase.jpg",
        categories: ["terracotta", "ceramics"],
        laborHours: 7,
        localPrice: 540,
        priceOverride: 1450,
        materials: [
          "Kiln-baked clay amphora body",
          "Hand-brushed folk botanical mineral pigments",
        ],
        seoTags: ["Painted Vase", "Terracotta Decor", "Bengal Studio"],
        localized: makeLocalizedArt(
          "Bankura Hand-Painted Terracotta Folk Amphora Vase",
          "Slender clay table vase hand-painted by Ramesh Prajapati's studio with stylized creepers and kiln-sealed for indoor pampas & dried botanicals.",
          "Ideal living-room accent pair for boho & heritage interiors.",
          "बांकुड़ा हाथ से पेंट किया टेराकोटा फूलदान",
          "रमेश प्रजापति के स्टूडियो में हाथ से चित्रित लोक-शैली का सुंदर टेराकोटा फूलदान।",
          "বাঁকুড়ার হাতে আঁকা টেরাকোটা ফুলদানি",
          "बांकुरा हाताने रंगवलेली टेराकोटा फुलदाणी",
          "பாங்குரா கையால் வரையப்பட்ட சுடுமண் பூ ஜாடி",
          "બાંકુડા હાથે રંગેલો ટેરાકોટા ફૂલદાની"
        ),
      },
    ],
  },
  {
    id: "store-swamimalai-brass",
    shopCategory: "brass",
    shopThumbnail: "/samples/swamimalai-kuthuvilakku.jpg",
    workplacePhoto: "/samples/swamimalai-kalash.jpg",
    email: "lakshmi@kalasetu.in",
    password: "craft123",
    phone: "919843055102",
    upiId: "lakshmibrass@upi",
    aadhaarLast4: "8907",
    localizedShop: {
      en: {
        shopName: "Swamimalai Brass Works",
        artisanName: "Lakshmi Ammal",
        villageState: "Thanjavur, Tamil Nadu",
        materialSpecialty: "Traditional bronze lamps & brass kalash",
      },
      hi: {
        shopName: "स्वामीमलई ब्रास वर्क्स",
        artisanName: "लक्ष्मी अम्मल",
        villageState: "तंजावुर, तमिलनाडु",
        materialSpecialty: "पारंपरिक कांस्य दीपक व पीतल कलश",
      },
      bn: {
        shopName: "স্বামীমালাই ব্রাস ওয়ার্কস",
        artisanName: "লক্ষ্মী আম্মাল",
        villageState: "তাঞ্জাভুর, তামিলনাড়ু",
        materialSpecialty: "ঐতিহ্যবাহী কাঁসার প্রদীপ ও পিতলের কলস",
      },
      mr: {
        shopName: "स्वामीमलई ब्रास वर्क्स",
        artisanName: "लक्ष्मी अम्मल",
        villageState: "तंजावूर, तामिळनाडू",
        materialSpecialty: "पारंपरिक कांस्य दिवे व पितळेचा कलश",
      },
      ta: {
        shopName: "சுவாமிமலை வெண்கலக் கலைக்கூடம்",
        artisanName: "லக்ஷ்மி அம்மாள்",
        villageState: "தஞ்சாவூர், தமிழ்நாடு",
        materialSpecialty: "பாரம்பரிய வெண்கல விளக்குகள் & பித்தளை கலசம்",
      },
      gu: {
        shopName: "સ્વામીમલાઈ બ્રાસ વર્ક્સ",
        artisanName: "લક્ષ્મી અમ્મલ",
        villageState: "તંજાવુર, તમિલનાડુ",
        materialSpecialty: "પરંપરાગત કાંસાના દીવા અને પિત્તળ કળશ",
      },
    },
    artworks: [
      {
        id: "art-swamimalai-lamp",
        benchmarkId: "dhokra-brass-figurine",
        imagePath: "/samples/swamimalai-kuthuvilakku.jpg",
        categories: ["brass"],
        laborHours: 14,
        localPrice: 1550,
        priceOverride: 3450,
        materials: [
          "Bell-metal Chola bronze alloy (Panchaloha finish)",
          "Beeswax lost-wax casting in Cauvery clay molds",
        ],
        seoTags: ["Swamimalai Bronze", "Kuthuvilakku Lamp", "Thanjavur Craft"],
        localized: makeLocalizedArt(
          "Swamimalai Chola-Style Bronze Kuthuvilakku Lamp",
          "Heirloom five-wick oil lamp cast via the ancient Madhuchista Vidhana lost-wax method using sacred Kaveri alluvial clay.",
          "Market as GI-certified Chola bronze heirloom for griha-pravesh gifting.",
          "स्वामीमलई चोल-शैली कांस्य कुथुविलक्कू दीपक",
          "कावेरी मिट्टी के सांचों में पारंपरिक चोल मोम-ढलाई तकनीक से बना पाँच बातियों वाला कांस्य दीप।",
          "স্বামীমালাই চোল-শৈলীর কাঁসার কুথুভিলাক্কু প্রদীপ",
          "स्वामीमलई चोल-शैलीतील कांस्य समई",
          "சுவாமிமலை சோழர் பாணி வெண்கலக் குத்துவிளக்கு",
          "સ્વામીમલાઈ ચોલ-શૈલી કાંસાનો કુથુવિલક્કુ દીવો"
        ),
      },
      {
        id: "art-swamimalai-kalash",
        benchmarkId: "dhokra-brass-figurine",
        imagePath: "/samples/swamimalai-kalash.jpg",
        categories: ["brass"],
        laborHours: 8.5,
        localPrice: 820,
        priceOverride: 1890,
        materials: [
          "Heavy-gauge hand-spun temple brass",
          "Hand-chased lotus neck engravings",
        ],
        seoTags: ["Brass Kalash", "Puja Vessel", "Tamil Nadu Metalcraft"],
        localized: makeLocalizedArt(
          "Thanjavur Hand-Chased Brass Ceremonial Puja Kalash",
          "Balanced heavy-gauge solid brass kalash with hand-engraved lotus petal bands, crafted for daily altar rituals and housewarming decor.",
          "Add simple tamarind-and-salt brass care card inside shipment.",
          "तंजावुर हाथ से नक्काशीदार पीतल पूजा कलश",
          "कमल की पंखुड़ियों की बारीक नक्काशी वाला ठोस पीतल का पारंपरिक पूजा कलश।",
          "তাঞ্জাভুর হাতে খোদাই করা পিতলের পূজা কলস",
          "तंजावूर हाताने कोरीव केलेला पितळेचा पूजा कलश",
          "தஞ்சாவூர் கைவேலைப்பாடு பித்தளை பூஜை கலசம்",
          "તંજાવુર હાથે નક્શીકામ પિત્તળ પૂજા કળશ"
        ),
      },
      {
        id: "art-swamimalai-pair",
        benchmarkId: "dhokra-brass-figurine",
        imagePath: "/samples/swamimalai-deepam-pair.jpg",
        categories: ["brass"],
        laborHours: 10,
        localPrice: 980,
        priceOverride: 2290,
        materials: [
          "Cast yellow brass",
          "Hand-lathed Annapakshi swan finials",
        ],
        seoTags: ["Annapakshi Deepam", "Bronze Lamps", "Swamimalai Art"],
        localized: makeLocalizedArt(
          "Swamimalai Annapakshi Carved Brass Deepam Pair",
          "Matched pair of temple table lamps crowned with sacred Annapakshi bird finials, burnished with golden antique temple luster.",
          "Highlight solid brass weight and drip-safe oil wells.",
          "स्वामीमलई अन्नपक्षी पीतल दीपक जोड़ी",
          "पवित्र अन्नपक्षी शिखर के साथ हाथ से ढले पीतल के दो सुंदर मंदिर दीपक।",
          "স্বামীমালাই অন্নপক্ষী খোদাই করা পিতলের প্রদীপ জোড়া",
          "स्वामीमलई अन्नपक्षी पितळी समई जोडी",
          "சுவாமிமலை அன்னப்பட்சி வெண்கல விளக்கு ஜோடி",
          "સ્વામીમલાઈ અન્નપક્ષી પિત્તળ દીપક જોડી"
        ),
      },
    ],
  },
  {
    id: "store-mithila-arts",
    shopCategory: "folk",
    shopThumbnail: "/samples/madhubani-art.jpg",
    workplacePhoto: "/samples/mithila-tree-panel.jpg",
    email: "sita@kalasetu.in",
    password: "craft123",
    phone: "919934077812",
    upiId: "sitamithila@upi",
    aadhaarLast4: "5531",
    localizedShop: {
      en: {
        shopName: "Mithila Heritage Arts",
        artisanName: "Sita Kumari",
        villageState: "Madhubani, Bihar",
        materialSpecialty: "Hand-painted Madhubani wall art & silk stoles",
      },
      hi: {
        shopName: "मिथिला हेरिटेज आर्ट्स",
        artisanName: "सीता कुमारी",
        villageState: "मधुबनी, बिहार",
        materialSpecialty: "हाथ से पेंट की मधुबनी वॉल आर्ट व सिल्क स्टोल",
      },
      bn: {
        shopName: "মিথিলা হেরিটেজ আর্টস",
        artisanName: "সীতা কুমারী",
        villageState: "মধুবনী, বিহার",
        materialSpecialty: "হাতে আঁকা মধুবনী দেয়াল শিল্প ও সিল্ক স্টোল",
      },
      mr: {
        shopName: "मिथिला हेरिटेज आर्ट्स",
        artisanName: "सीता कुमारी",
        villageState: "मधुबनी, बिहार",
        materialSpecialty: "हाताने रंगवलेली मधुबनी भित्तीचित्रे व सिल्क स्टोल",
      },
      ta: {
        shopName: "மிதிலா பாரம்பரியக் கலைக்கூடம்",
        artisanName: "சீதா குமாரி",
        villageState: "மதுபனி, பீகார்",
        materialSpecialty: "மதுபனி சுவர் ஓவியங்கள் & பட்டுத் துண்டுகள்",
      },
      gu: {
        shopName: "મિથિલા હેરિટેજ આર્ટ્સ",
        artisanName: "સીતા કુમારી",
        villageState: "મધુબની, બિહાર",
        materialSpecialty: "હાથે દોરેલી મધુબની વોલ આર્ટ અને સિલ્ક સ્ટોલ",
      },
    },
    artworks: [
      {
        id: "art-mithila-wall-art",
        benchmarkId: "madhubani-canvas-art",
        imagePath: "/samples/madhubani-art.jpg",
        categories: ["folk"],
        laborHours: 11,
        localPrice: 950,
        priceOverride: 2350,
        materials: [
          "Cow-dung washed cotton handmade paper",
          "Turmeric, indigo, palash & lampblack natural pigments",
        ],
        seoTags: ["Madhubani Art", "Mithila Wall Art", "GI Craft Bihar"],
        localized: makeLocalizedArt(
          "Bharni Hand-Painted Madhubani Kohbar Wall Art",
          "Original bamboo-nib & matchstick painting from Madhubani filled with vivid Bharni natural mineral tones depicting sacred fish and lotus symbolism.",
          "Ship flat in archival moisture-sealed folio sleeves.",
          "भरणी शैली हाथ से बनी मधुबनी कोहबर वॉल आर्ट",
          "मधुबनी में बांस की कलम और प्राकृतिक रंगों से हस्तनिर्मित पारंपरिक भरणी चित्रकला।",
          "হাতে আঁকা মধুবনী কোহবর ওয়াল আর্ট",
          "हाताने रंगवलेले मधुबनी कोहबर भित्तीचित्र",
          "கையால் வரையப்பட்ட மதுபனி கோபர் சுவர் ஓவியம்",
          "ભરણી શૈલી હાથે દોરેલી મધુબની કોહબર વોલ આર્ટ"
        ),
      },
      {
        id: "art-mithila-silk-stole",
        benchmarkId: "assam-muga-silk-stole",
        imagePath: "/samples/mithila-silk-stole.jpg",
        categories: ["folk", "handloom"],
        laborHours: 12,
        localPrice: 1250,
        priceOverride: 2890,
        materials: [
          "Unbleached Bhagalpuri Tussar silk",
          "Hand-painted Kachni Mithila pallu borders",
        ],
        seoTags: ["Madhubani Silk Stole", "Tussar Silk", "Sita Kumari"],
        localized: makeLocalizedArt(
          "Mithila Natural-Dye Tussar Silk Hand-Painted Stole",
          "Pure Tussar silk wrap featuring delicate freehand Kachni line-art peacocks and floral borders fixed via traditional herbal mordant.",
          "Include gentle dry-clean & cold-press silk care instructions.",
          "मिथिला प्राकृतिक रंग हैंड-पेंटेड टसर सिल्क स्टोल",
          "शुद्ध भागलपुरी टसर सिल्क पर सीता कुमारी द्वारा हाथ से चित्रित कचनी शैली स्टोल।",
          "হাতে আঁকা মিথিলা তসর সিল্ক স্টোল",
          "हाताने रंगवलेला मिथिला टसर सिल्क स्टोल",
          "கையால் வரையப்பட்ட மிதிலா தஸ்ஸார் பட்டுத் துண்டு",
          "મિથિલા કુદરતી રંગ હેન્ડ-પેઇન્ટેડ ટસર સિલ્ક સ્ટોલ"
        ),
      },
      {
        id: "art-mithila-panel",
        benchmarkId: "madhubani-wooden-coasters",
        imagePath: "/samples/mithila-tree-panel.jpg",
        categories: ["folk"],
        laborHours: 6,
        localPrice: 440,
        priceOverride: 1120,
        materials: [
          "Archival handmade Mithila paper on Teak backing",
          "Fine Kachni penwork in natural vermilion & indigo",
        ],
        seoTags: ["Madhubani Folk Panel", "Handmade Decor", "Bihar Art"],
        localized: makeLocalizedArt(
          "Jitwarpur Folk Tree-of-Life Madhubani Table Panel",
          "Compact ready-to-hang Madhubani Tree-of-Life artwork blending auspicious birds and geometric double borders for studio desks or entryways.",
          "Highlight zero plastic pigment — 100% botanical colors.",
          "जितवारपुर लोक 'ट्री ऑफ़ लाइफ' मधुबनी पैनल",
          "मधुबनी के जितवारपुर की प्रसिद्ध डबल-बॉर्डर शैली में वनस्पति रंगों से बना कला पैनल।",
          "জিতওয়ারপুর মধুবনী 'ট্রি অফ লাইফ' প্যানেল",
          "जितवारपूर मधुबनी 'ट्री ऑफ लाइफ' पॅनेल",
          "ஜித்வார்பூர் மதுபனி வாழ்வியல் மரம் ஓவியம்",
          "જિતવારપુર લોક 'ટ્રી ઓફ લાઈફ' મધુબની પેનલ"
        ),
      },
    ],
  },
  {
    id: "store-pokhran-kumhar",
    shopCategory: "terracotta",
    shopThumbnail: "/samples/terracotta-diya.jpg",
    workplacePhoto: "/samples/pokhran-urli.jpg",
    email: "pokhran@kalasetu.in",
    password: "craft123",
    phone: "919829011221",
    upiId: "pokhrankumhar@upi",
    aadhaarLast4: "4108",
    localizedShop: {
      en: {
        shopName: "Pokhran Kumhar Craft House",
        artisanName: "Harish & Gayatri Kumhar",
        villageState: "Pokhran, Rajasthan",
        materialSpecialty: "Riverbed & Desert Terracotta Clay",
      },
      hi: {
        shopName: "पोखरण कुम्हार क्राफ्ट हाउस",
        artisanName: "हरीश व गायत्री कुम्हार",
        villageState: "पोखरण, राजस्थान",
        materialSpecialty: "मरुस्थलीय टेराकोटा मिट्टी शिल्प",
      },
      bn: {
        shopName: "পোখরান কুমহার ক্রাফট হাউস",
        artisanName: "হরীশ ও গায়ত্রী কুমহার",
        villageState: "পোখরান, রাজস্থান",
        materialSpecialty: "পোড়ামাটির টেরাকোটা মৃৎশিল্প",
      },
      mr: {
        shopName: "पोखरण कुंभार क्राफ्ट हाऊस",
        artisanName: "हरीश व गायत्री कुंभार",
        villageState: "पोखरण, राजस्थान",
        materialSpecialty: "नैसर्गिक टेराकोटा मातीची कला",
      },
      ta: {
        shopName: "பொக்ரான் கும்ஹர் கைவினை இல்லம்",
        artisanName: "ஹரீஷ் & காயத்ரி கும்ஹர்",
        villageState: "பொக்ரான், ராஜஸ்தான்",
        materialSpecialty: "சுடுமண் டெரகோட்டா மட்பாண்டம்",
      },
      gu: {
        shopName: "પોખરણ કુંભાર ક્રાફ્ટ હાઉસ",
        artisanName: "હરીશ અને ગાયત્રી કુંભાર",
        villageState: "પોખરણ, રાજસ્થાન",
        materialSpecialty: "રણની ટેરાકોટા માટીકલા અને દીવા",
      },
    },
    artworks: [
      {
        id: "art-pokhran-diya-set",
        benchmarkId: "terracotta-diya-set",
        imagePath: "/samples/terracotta-diya.jpg",
        categories: ["terracotta"],
        laborHours: 5,
        localPrice: 240,
        priceOverride: 690,
        materials: [
          "Fine desert terracotta clay",
          "Natural red geru & white chalk slip",
          "Organic hand-spun cotton wicks",
        ],
        seoTags: ["Pokhran Terracotta", "Festive Diyas", "Handmade Rajasthan"],
        localized: makeLocalizedArt(
          "Pokhran Hand-Thrown Festive Clay Diya Set (12 pcs)",
          "Thin-walled desert terracotta diyas thrown on traditional kick-wheels and hand-painted with mineral geru and geometric folk bands.",
          "Pack in recyclable kraft compartments with organic cotton wicks.",
          "पोखरण हाथ से बने टेराकोटा दीया सेट (12 पीस)",
          "पारंपरिक चाक पर बनी हल्की और टिकाऊ मरुस्थलीय मिट्टी के 12 उत्सव दीये, प्राकृतिक गेरू चित्रकारी सहित।",
          "পোখরান হাতে গড়া পোড়ামাটির উৎসব প্রদীপ সেট (১২টি)",
          "पोखरण हाताने घडवलेला टेराकोटा दिव्यांचा संच (१२ नग)",
          "பொக்ரான் கைவண்ண சுடுமண் அகல் விளக்கு தொகுப்பு (12 எண்ணம்)",
          "પોખરણ હાથે બનાવેલા ટેરાકોટા દીવા સેટ (12 નંગ)"
        ),
      },
      {
        id: "art-pokhran-urli",
        benchmarkId: "molela-terracotta-plaque",
        imagePath: "/samples/pokhran-urli.jpg",
        categories: ["terracotta", "ceramics"],
        laborHours: 7,
        localPrice: 520,
        priceOverride: 1380,
        materials: [
          "Alluvial clay & fine sand temper",
          "Wood-fired kiln terracotta finish",
        ],
        seoTags: ["Terracotta Urli", "Entryway Decor", "Rajasthan Pottery"],
        localized: makeLocalizedArt(
          "Rajasthan Mineral-Painted Terracotta Lotus Urli",
          "Wide sculpted floating-flower urli bowl crafted from Pokhran clay with scalloped rims and natural ochre-white brushwork.",
          "Market as an indoor foyer centerpiece with brass floating candles.",
          "राजस्थानी नक्काशीदार टेराकोटा लोटस उरली",
          "पोखरण की मिट्टी से हाथ से गढ़ी गई सुंदर उरली, फूलों और पानी की सजावट के लिए उत्तम।",
          "রাজস্থানি খনিজ-রঙের টেরাকোটা পদ্ম উরলি",
          "राजस्थानी कोरीव टेराकोटा कमळ उरली",
          "ராஜஸ்தானி சுடுமண் தாமரை உர்லி",
          "રાજસ્થાની નક્શીદાર ટેરાકોટા કમળ ઉરલી"
        ),
      },
      {
        id: "art-pokhran-matka",
        benchmarkId: "longpi-black-pottery",
        imagePath: "/samples/pokhran-surahi.jpg",
        categories: ["terracotta", "ceramics"],
        laborHours: 6,
        localPrice: 440,
        priceOverride: 1120,
        materials: ["Breathable porous red-buff clay", "Cork-stoppered lid"],
        seoTags: ["Cooling Clay Matka", "Healthy Water Pot", "Handcrafted Clay"],
        localized: makeLocalizedArt(
          "Desert Breathable Clay Water Surahi & Tumbler Set",
          "Naturally cooling hand-thrown earthen carafe with two speckled terracotta tumblers finished with food-safe beeswax burnishing.",
          "Highlight zero-electricity mineral-rich water cooling benefits.",
          "पोखरण मिट्टी का कूलिंग सुराही और गिलास सेट",
          "बिना बिजली के पानी को प्राकृतिक रूप से ठंडा रखने वाली हाथ से बनी मिट्टी की सुराही और दो गिलास।",
          "মরুভূমির প্রাকৃতিক মাটির জল সুরাহি ও গ্লাস সেট",
          "नैसर्गिक थंड पाण्याची मातीची सुरई व ग्लास संच",
          "இயற்கை குளிர்விக்கும் மண் சுராஹி & குவளை தொகுப்பு",
          "પોખરણ માટીની કૂલિંગ સુરાહી અને ગ્લાસ સેટ"
        ),
      },
    ],
  },
  {
    id: "store-khurja-ceramics",
    shopCategory: "ceramics",
    shopThumbnail: "/samples/khurja-chai-set.jpg",
    workplacePhoto: "/samples/blue-pottery.jpg",
    email: "khurja@kalasetu.in",
    password: "craft123",
    phone: "919837022334",
    upiId: "khurjaneerja@upi",
    aadhaarLast4: "5812",
    localizedShop: {
      en: {
        shopName: "Khurja Neerja Glazed Ceramics",
        artisanName: "Raziya Begum Artisan Guild",
        villageState: "Khurja, Uttar Pradesh",
        materialSpecialty: "Lead-Free Glazed Ceramic & Quartz",
      },
      hi: {
        shopName: "खुर्जा नीरजा ग्लेज़्ड सिरेमिक्स",
        artisanName: "रज़िया बेगम शिल्प समूह",
        villageState: "खुर्जा, उत्तर प्रदेश",
        materialSpecialty: "सीसा-रहित ग्लेज़्ड सिरेमिक व क्वार्ट्ज़",
      },
      bn: {
        shopName: "খুর্জা নীরজা গ্লেজড সিরামিকস",
        artisanName: "রাজিয়া বেগম কারিগর গিল্ড",
        villageState: "খুর্জা, উত্তরপ্রদেশ",
        materialSpecialty: "সীসামুক্ত গ্লেজড সিরামিক",
      },
      mr: {
        shopName: "खुर्जा नीरजा ग्लेझ्ड सिरॅमिक्स",
        artisanName: "रझिया बेगम कारागीर गट",
        villageState: "खुर्जा, उत्तर प्रदेश",
        materialSpecialty: "शिसे-मुक्त ग्लेझ्ड सिरॅमिक कला",
      },
      ta: {
        shopName: "குர்ஜா நீர்ஜா பீங்கான் கலைக்கூடம்",
        artisanName: "ரஸியா பேகம் கைவினைக் குழு",
        villageState: "குர்ஜா, உத்தரப் பிரதேசம்",
        materialSpecialty: "ஈயமில்லா பளபளப்பு பீங்கான்",
      },
      gu: {
        shopName: "ખુર્જા નીરજા ગ્લેઝ્ડ સિરામિક્સ",
        artisanName: "રઝિયા બેગમ કારીગર જૂથ",
        villageState: "ખુર્જા, ઉત્તર પ્રદેશ",
        materialSpecialty: "સીસા-રહિત ગ્લેઝ્ડ સિરામિક અને ક્વાર્ટ્ઝ",
      },
    },
    artworks: [
      {
        id: "art-khurja-kulhad-set",
        benchmarkId: "khurja-ceramic-tea-set",
        imagePath: "/samples/khurja-chai-set.jpg",
        categories: ["ceramics", "terracotta"],
        laborHours: 6.5,
        localPrice: 520,
        priceOverride: 1390,
        materials: [
          "Quartz-enriched stoneware clay",
          "Cobalt blue & turquoise food-safe glaze",
        ],
        seoTags: ["Khurja Ceramics", "Artisan Chai Mugs", "Glazed Pottery"],
        localized: makeLocalizedArt(
          "Khurja Indigo Floral Ceramic Chai Kettle & 2 Kulhads",
          "Hand-thrown ceramic chai pot and twin speckled kulhads finished in vivid cobalt and turquoise floral motifs with lead-free kiln glaze.",
          "Showcase microwave-safe daily utility with gift box bundling.",
          "खुर्जा इंडिगो फ्लोरल सिरेमिक चाय केतली और 2 कुल्हड़",
          "हाथ से चित्रित नीले और फिरोज़ी फूलों वाली लीड-फ्री ग्लेज़्ड सिरेमिक चाय केतली और दो कुल्हड़।",
          "খুর্জা নীল ফুলের নকশার সিরামিক চায়ের কেতলি ও ২টি কুলহাড়",
          "खुर्जा निळ्या फुलांची सिरॅमिक चहाची किटली व २ कुल्हड",
          "குர்ஜா நீல மலர் பீங்கான் தேநீர் கெட்டில் & 2 குவளைகள்",
          "ખુર્જા ઇન્ડિગો ફ્લોરલ સિરામિક ચા કીટલી અને 2 કુલ્હડ"
        ),
      },
      {
        id: "art-khurja-vase",
        benchmarkId: "khurja-ceramic-tea-set",
        imagePath: "/samples/blue-pottery.jpg",
        categories: ["ceramics", "terracotta"],
        laborHours: 5.5,
        localPrice: 460,
        priceOverride: 1180,
        materials: ["Hand-cast porcelain-quartz blend", "Mineral oxide pigment"],
        seoTags: ["Glazed Flower Vase", "Living Room Ceramic", "UP Craft"],
        localized: makeLocalizedArt(
          "Hand-Glazed Persian-Motif Amphora Vase",
          "Slender table vase adorned with hand-brushed turquoise vines and high-gloss mineral glaze fired in traditional UP ovens.",
          "Ideal for minimalist shelf styling & housewarming gifts.",
          "हाथ से ग्लेज़्ड पर्शियन डिज़ाइन सिरेमिक फूलदान",
          "हाथ की नक्काशी और फिरोज़ी बेलों से सजा आकर्षक सिरेमिक फूलदान।",
          "হাতে আঁকা ফিরোজা লতা-পাতার নকশার সিরামিক ফুলদানি",
          "हाताने रंगवलेली फिरोजी नक्षीची सिरॅमिक फुलदाणी",
          "கைவண்ண பீங்கான் மலர் பூச்சாடி",
          "હાથે ગ્લેઝ્ડ પર્શિયન ડિઝાઇન સિરામિક ફૂલદાની"
        ),
      },
      {
        id: "art-khurja-planters",
        benchmarkId: "khurja-ceramic-tea-set",
        imagePath: "/samples/khurja-planters.jpg",
        categories: ["ceramics", "terracotta"],
        laborHours: 5,
        localPrice: 410,
        priceOverride: 980,
        materials: ["Lead-free ceramic", "Drainage-hole glazed saucer"],
        seoTags: ["Ceramic Planter Set", "Desk Succulent Pot", "Khurja Craft"],
        localized: makeLocalizedArt(
          "Turquoise Lattice Hand-Glazed Ceramic Planter Pair",
          "Twin countertop succulent planters painted in Khurja geometric lattice patterns with matching glazed drip trays.",
          "Bundle as work-from-home desk planters for corporate buyers.",
          "फिरोज़ी जालीदार हैंड-ग्लेज़्ड सिरेमिक प्लांटर जोड़ी",
          "ऑफिस डेस्क और बालकनी पौधों के लिए मैचिंग प्लेट के साथ दो ग्लेज़्ड सिरेमिक गमले।",
          "ফিরোজা জালি নকশার দুটি গ্লেজড সিরামিক টব",
          "फिरोजी जाळीदार सिरॅमिक कुंड्यांची जोडी",
          "டர்காய்ஸ் கைவண்ண பீங்கான் செடி தொட்டிகள் (2 எண்ணம்)",
          "ફિરોજી જાળીદાર ગ્લેઝ્ડ સિરામિક પ્લાન્ટર જોડી"
        ),
      },
    ],
  },
  {
    id: "store-chanderi-zari",
    shopCategory: "handloom",
    shopThumbnail: "/samples/muga-silk-stole.jpg",
    workplacePhoto: "/samples/chanderi-dupatta.jpg",
    email: "chanderi@kalasetu.in",
    password: "craft123",
    phone: "919425133445",
    upiId: "chanderizari@upi",
    aadhaarLast4: "7320",
    localizedShop: {
      en: {
        shopName: "Chanderi Zari Taant Karkhana",
        artisanName: "Farhan & Salma Ansari",
        villageState: "Chanderi, Madhya Pradesh",
        materialSpecialty: "Handspun Pure Silk & Golden Zari",
      },
      hi: {
        shopName: "चंदेरी ज़री ताँत कारखाना",
        artisanName: "फरहान व सलमा अंसारी",
        villageState: "चंदेरी, मध्य प्रदेश",
        materialSpecialty: "शुद्ध हाथ-कता रेशम और सुनहरी ज़री",
      },
      bn: {
        shopName: "চান্দেরি জরি তাঁত কারখানা",
        artisanName: "ফারহান ও সালমা আনসারি",
        villageState: "চান্দেরি, মধ্যপ্রদেশ",
        materialSpecialty: "খাঁটি রেশম ও সোনালি জরির তাঁত",
      },
      mr: {
        shopName: "चंदेरी जरी हातमाग कारखाना",
        artisanName: "फरहान व सलमा अन्सारी",
        villageState: "चंदेरी, मध्य प्रदेश",
        materialSpecialty: "शुद्ध रेशीम आणि सोनेरी जरी विणकाम",
      },
      ta: {
        shopName: "சந்தேரி ஜரிகை கைத்தறி நெசவகம்",
        artisanName: "பர்ஹான் & சல்மா அன்சாரி",
        villageState: "சந்தேரி, மத்தியப் பிரதேசம்",
        materialSpecialty: "தூய பட்டு & தங்க ஜரிகை நெசவு",
      },
      gu: {
        shopName: "ચંદેરી જરી હાથશાળ કારખાનું",
        artisanName: "ફરહાન અને સલમા અંસારી",
        villageState: "ચંદેરી, મધ્ય પ્રદેશ",
        materialSpecialty: "શુદ્ધ રેશમ અને સોનેરી જરી વણાટ",
      },
    },
    artworks: [
      {
        id: "art-chanderi-silk-stole",
        benchmarkId: "assam-muga-silk-stole",
        imagePath: "/samples/muga-silk-stole.jpg",
        categories: ["handloom"],
        laborHours: 14,
        localPrice: 2100,
        priceOverride: 4150,
        materials: [
          "Hand-reeled golden tissue silk",
          "Tested gold-tone zari extra-weft border",
        ],
        seoTags: ["Chanderi Silk", "Festive Stole", "GI Tagged Handloom"],
        localized: makeLocalizedArt(
          "Chanderi Golden Tissue Silk & Zari Asharfi Stole",
          "Featherlight golden silk wrap woven on fly-shuttle handlooms in Chanderi, punctuated with shimmering coin-butti gold zari medallions.",
          "Include GI Craftmark provenance card for wedding gifting.",
          "चंदेरी गोल्डन टिश्यू सिल्क और ज़री अशर्फी स्टोल",
          "चंदेरी के करघे पर बुना हल्का सुनहरा रेशमी स्टोल, पारंपरिक अशर्फी ज़री बूटी के साथ।",
          "চান্দেরি সোনালি টিস্যু সিল্ক ও জরি বুটি স্টোল",
          "चंदेरी गोल्डन टिश्यू सिल्क व जरी अशर्फी स्टोल",
          "சந்தேரி தங்க திசு பட்டு & ஜரிகை ஸ்டோல்",
          "ચંદેરી ગોલ્ડન ટિશ્યુ સિલ્ક અને જરી અશર્ફી સ્ટોલ"
        ),
      },
      {
        id: "art-chanderi-dupatta",
        benchmarkId: "chanderi-silk-dupatta",
        imagePath: "/samples/chanderi-dupatta.jpg",
        categories: ["handloom", "embroidery"],
        laborHours: 11,
        localPrice: 1550,
        priceOverride: 2980,
        materials: ["Mulberry silk warp & mercerized cotton weft", "Zari pallu"],
        seoTags: ["Chanderi Dupatta", "Zari Handloom", "MP Weavers"],
        localized: makeLocalizedArt(
          "Chanderi Handwoven Silk-Cotton Nalferma Dupatta",
          "Sheer translucent drape with hand-laid geometric butis and classic temple borders finished by master Chanderi weavers.",
          "Pair with solid silk kurtas in festive wardrobe edits.",
          "चंदेरी हैंडलूम सिल्क-कॉटन नलफर्मा दुपट्टा",
          "मलबरी सिल्क ताना और बारीक ज़री बॉर्डर से सजा पारंपरिक चंदेरी दुपट्टा।",
          "চান্দেরি সিল্ক-কটন হাতে বোনা ওড়না",
          "चंदेरी सिल्क-कॉटन हातमाग ओढणी",
          "சந்தேரி கைத்தறி பட்டு-பருத்தி துப்பட்டா",
          "ચંદેરી હેન્ડલૂમ સિલ્ક-કોટન નલફર્મા દુપટ્ટો"
        ),
      },
      {
        id: "art-chanderi-pocket-square",
        benchmarkId: "chanderi-silk-dupatta",
        imagePath: "/samples/chanderi-pocket-square.jpg",
        categories: ["handloom"],
        laborHours: 5,
        localPrice: 480,
        priceOverride: 1150,
        materials: ["Zero-waste loom-end silk swatches", "Hand-rolled hems"],
        seoTags: ["Silk Pocket Square", "Artisan Scarf", "Mens Festive Silk"],
        localized: makeLocalizedArt(
          "Chanderi Loom-End Silk & Zari Festive Tie-Set Scarf",
          "Upcycled heirloom silk neck-scarf and matching pocket square crafted from handloom silk ends with hand-rolled gold borders.",
          "High-margin groom & festive corporate gift edition.",
          "चंदेरी सिल्क और ज़री उत्सव स्कार्फ व पॉकेट स्क्वायर",
          "हैंडलूम रेशम से हाथ से बना गले का स्कार्फ और मैचिंग पॉकेट स्क्वायर।",
          "চান্দেরি সিল্ক ও জরি উৎসব স্কার্ফ ও পকেট স্কয়ার",
          "चंदेरी रेशीम व जरी स्कार्फ आणि पॉकेट स्क्वेअर",
          "சந்தேரி பட்டு & ஜரிகை சதுரக் கைக்குட்டை தொகுப்பு",
          "ચંદેરી સિલ્ક અને જરી ઉત્સવ સ્કાર્ફ અને પોકેટ સ્ક્વેર"
        ),
      },
    ],
  },
  {
    id: "store-pochampally-ikat",
    shopCategory: "handloom",
    shopThumbnail: "/samples/handloom-saree.jpg",
    workplacePhoto: "/samples/pochampally-cushions.jpg",
    email: "pochampally@kalasetu.in",
    password: "craft123",
    phone: "919848044556",
    upiId: "pochampallyikat@upi",
    aadhaarLast4: "6491",
    localizedShop: {
      en: {
        shopName: "Pochampally Ikat Bunkar Samiti",
        artisanName: "Venkatesh & Padma Padmashali",
        villageState: "Bhoodan Pochampally, Telangana",
        materialSpecialty: "Handspun Pit-Loom Double Ikat Cotton",
      },
      hi: {
        shopName: "पोचमपल्ली इकत बुनकर समिति",
        artisanName: "वेंकटेश व पद्मा पद्मशाली",
        villageState: "भूदान पोचमपल्ली, तेलंगाना",
        materialSpecialty: "हाथ-कता डबल-इकत सूती करघा",
      },
      bn: {
        shopName: "পোচমপল্লী ইকত বুনকার সমিতি",
        artisanName: "ভেঙ্কটেশ ও পদ্মা পদ্মশালী",
        villageState: "পোচমপল্লী, তেলেঙ্গানা",
        materialSpecialty: "হাতে কাটা ডবল-ইকত সুতির তাঁত",
      },
      mr: {
        shopName: "पोचमपल्ली इकत विणकर समिती",
        artisanName: "व्यंकटेश व पद्मा पद्मशाली",
        villageState: "पोचमपल्ली, तेलंगणा",
        materialSpecialty: "हातमागाचे डबल-इकत सुती विणकाम",
      },
      ta: {
        shopName: "போச்சம்பள்ளி இக்கத் நெசவாளர் சங்கம்",
        artisanName: "வெங்கடேஷ் & பத்மா",
        villageState: "போச்சம்பள்ளி, தெலுங்கானா",
        materialSpecialty: "கைத்தறி டபுள்-இக்கத் பருத்தி நெசவு",
      },
      gu: {
        shopName: "પોચમપલ્લી ઇકત વણકર સમિતિ",
        artisanName: "વેંકટેશ અને પદ્મા પદ્મશાલી",
        villageState: "પોચમપલ્લી, તેલંગાણા",
        materialSpecialty: "હાથશાળ ડબલ-ઇકત સુતરાઉ વણાટ",
      },
    },
    artworks: [
      {
        id: "art-pochampally-saree",
        benchmarkId: "handloom-cotton-saree",
        imagePath: "/samples/handloom-saree.jpg",
        categories: ["handloom"],
        laborHours: 22,
        localPrice: 1850,
        priceOverride: 4490,
        materials: [
          "100s count resist-dyed handspun cotton",
          "Terracotta-madder & gold geometric warp",
        ],
        seoTags: ["Pochampally Ikat", "Handloom Saree", "GI Tagged Cotton"],
        localized: makeLocalizedArt(
          "Pochampally Double-Ikat Terracotta Border Cotton Saree",
          "Resist-dyed yarn tied mathematically before weaving, creating symmetrical diamond ikat motifs along an earthy terracotta-gold border.",
          "Include natural-starch care & matching blouse cut.",
          "पोचमपल्ली डबल-इकत टेराकोटा बॉर्डर सूती साड़ी",
          "बुनाई से पहले धागों को बांधकर रंगाई की पारंपरिक इकत तकनीक से बनी शुद्ध सूती साड़ी।",
          "পোচমপল্লী ডবল-ইকত টেরাকোটা পাড় সুতির শাড়ি",
          "पोचमपल्ली डबल-इकत टेराकोटा काठ सुती साडी",
          "போச்சம்பள்ளி டபுள்-இக்கத் சுடுமண் கரை பருத்தி சேலை",
          "પોચમપલ્લી ડબલ-ઇકત ટેરાકોટા બોર્ડર સુતરાઉ સાડી"
        ),
      },
      {
        id: "art-pochampally-cushions",
        benchmarkId: "pochampally-ikat-cushions",
        imagePath: "/samples/pochampally-cushions.jpg",
        categories: ["handloom"],
        laborHours: 7,
        localPrice: 740,
        priceOverride: 1580,
        materials: ["Heavy pit-loom ikat cotton canvas", "Concealed brass zip"],
        seoTags: ["Ikat Cushions", "Handloom Home Decor", "Cotton Pillows"],
        localized: makeLocalizedArt(
          "Handloom Double-Ikat Diamond Cushion Cover Pair (16x16)",
          "Two crisp diamond-ikat woven cushion covers stitched with thick piping and hidden brass zippers for breathable living-room warmth.",
          "Recommended pair bundle for festival home makeovers.",
          "हैंडलूम डबल-इकत कुशन कवर जोड़ी (16x16)",
          "हाथकरघे पर बुने ज्यामितीय इकत पैटर्न वाले 2 मजबूत सूती कुशन कवर।",
          "হ্যান্ডলুম ডবল-ইকত কুশন কভার জোড়া",
          "हातमाग डबल-इकत कुशन कव्हर जोडी",
          "கைத்தறி டபுள்-இக்கத் தலையணை உறை (2 எண்ணம்)",
          "હેન્ડલૂમ ડબલ-ઇકત કુશન કવર જોડી (16x16)"
        ),
      },
      {
        id: "art-pochampally-runner",
        benchmarkId: "kalamkari-table-runner",
        imagePath: "/samples/pochampally-runner.jpg",
        categories: ["handloom", "folk"],
        laborHours: 6,
        localPrice: 640,
        priceOverride: 1350,
        materials: ["Natural dyed ikat cotton", "Hand-knotted warp tassels"],
        seoTags: ["Ikat Table Runner", "Dining Handloom", "Telangana Craft"],
        localized: makeLocalizedArt(
          "Telia Geometric Ikat Handwoven Dining Runner",
          "Six-foot breathable cotton runner finished with hand-knotted warp tassels at both ends and bold traditional geometric weaves.",
          "Pair with wooden coasters for artisan dining hampers.",
          "तेलिया ज्यामितीय इकत हैंडवोवन डाइनिंग रनर",
          "टेबल सजावट के लिए हाथ से बनी इकत लटकन वाला शुद्ध सूती डाइनिंग रनर।",
          "হাতে বোনা জ্যামিতিক ইকত ডাইনিং টেবিল রানার",
          "हातविणीचा भौमितिक इकत डायनिंग रनर",
          "இக்கத் கைத்தறி உணவு மேசை விரிப்பு",
          "તેલિયા ભૌમિતિક ઇકત હેન્ડવોવન ડાઇનિંગ રનર"
        ),
      },
    ],
  },
  {
    id: "store-moradabad-pital",
    shopCategory: "brass",
    shopThumbnail: "/samples/dhokra-brass.jpg",
    workplacePhoto: "/samples/moradabad-kalash.jpg",
    email: "moradabad@kalasetu.in",
    password: "craft123",
    phone: "919897055667",
    upiId: "moradabadpital@upi",
    aadhaarLast4: "2914",
    localizedShop: {
      en: {
        shopName: "Moradabad Pital Kala Foundry",
        artisanName: "Imran & Yusuf Saifi",
        villageState: "Moradabad, Uttar Pradesh",
        materialSpecialty: "Lost-Wax & Hammered Bell Brassware",
      },
      hi: {
        shopName: "मुरादाबाद पीतल कला फाउंड्री",
        artisanName: "इमरान व यूसुफ सैफी",
        villageState: "मुरादाबाद, उत्तर प्रदेश",
        materialSpecialty: "ढलाई और हथौड़ी नक्काशीदार पीतल शिल्प",
      },
      bn: {
        shopName: "মোরাদাবাদ পিতল কলা ফাউন্ড্রি",
        artisanName: "ইমরান ও ইউসুফ সাইফি",
        villageState: "মোরাদাবাদ, উত্তরপ্রদেশ",
        materialSpecialty: "পিতল ঢালাই ও হাতের খোদাই শিল্প",
      },
      mr: {
        shopName: "मुरादाबाद पितळ कला फाउंड्री",
        artisanName: "इम्रान व युसूफ सैफी",
        villageState: "मुरादाबाद, उत्तर प्रदेश",
        materialSpecialty: "ओतकाम आणि कोरीव पितळी भांडी",
      },
      ta: {
        shopName: "மொராதாபாத் பித்தளை கலைக்கூடம்",
        artisanName: "இம்ரான் & யூசுப் சைபி",
        villageState: "மொராதாபாத், உத்தரப் பிரதேசம்",
        materialSpecialty: "பித்தளை வார்ப்பு & செதுக்கல் கலை",
      },
      gu: {
        shopName: "મોરાદાબાદ પિત્તળ કલા ફાઉન્ડ્રી",
        artisanName: "ઇમરાન અને યુસુફ સૈફી",
        villageState: "મોરાદાબાદ, ઉત્તર પ્રદેશ",
        materialSpecialty: "ઢાળેલા અને નક્શીકામ કરેલા પિત્તળ શિલ્પો",
      },
    },
    artworks: [
      {
        id: "art-moradabad-sculpture",
        benchmarkId: "brass-dhokra-figurine",
        imagePath: "/samples/dhokra-brass.jpg",
        categories: ["brass"],
        laborHours: 11,
        localPrice: 980,
        priceOverride: 2450,
        materials: [
          "Antique reclaimed bell brass & copper",
          "Beeswax wire coil casting mold",
        ],
        seoTags: ["Brass Sculpture", "Sand Cast Brass", "Heirloom Metal"],
        localized: makeLocalizedArt(
          "Saifi Antique-Patina Cast Brass Peacock Figurine",
          "Hand-cast solid brass sculpture featuring coiled filigree plumage and warm sal-oil antique patina crafted in Moradabad.",
          "State solid brass weight in grams to build collector trust.",
          "सैफी एंटीक पटीना कास्ट पीतल मोर कलाकृति",
          "ठोस पीतल से मोम-सांचा ढलाई द्वारा निर्मित हस्तनिर्मित मोर कलाकृति, प्राचीन एंटीक फिनिश सहित।",
          "অ্যান্টিক প্যাটিনা ঢালাই পিতলের ময়ূর ভাস্কর্য",
          "अँटीक पटीना कास्ट पितळी मोर शिल्प",
          "பழமையான பித்தளை மயில் கைவினைச் சிற்பம்",
          "સૈફી એન્ટિક પિત્તળ મોર કલાકૃતિ"
        ),
      },
      {
        id: "art-moradabad-kalash",
        benchmarkId: "moradabad-brass-kalash",
        imagePath: "/samples/moradabad-kalash.jpg",
        categories: ["brass"],
        laborHours: 6.5,
        localPrice: 780,
        priceOverride: 1790,
        materials: ["Pure unlacquered heavy-gauge brass", "Hand-planished dimples"],
        seoTags: ["Brass Kalash", "Puja Brassware", "Hammered Metal"],
        localized: makeLocalizedArt(
          "Hand-Hammered Pure Brass Temple Kalash & Nariyal Holder",
          "Heavy-gauge pure brass festive kalash finished with rhythmic tiny hammer dimples and traditional kalasha neck grooves.",
          "Ideal for Griha Pravesh and wedding rituals.",
          "हाथ से ठोका गया शुद्ध पीतल मंदिर कलश",
          "गृह प्रवेश और पूजा के लिए पारंपरिक हथौड़ी नक्काशी वाला भारी शुद्ध पीतल का कलश।",
          "হাতে তৈরি খাঁটি পিতলের পূজার কলস",
          "हाताने घडवलेला शुद्ध पितळी पूजा कलश",
          "கைவேலை செய்யப்பட்ட தூய பித்தளை பூஜை கலசம்",
          "હાથે ઘડેલો શુદ્ધ પિત્તળ મંદિર કળશ"
        ),
      },
      {
        id: "art-moradabad-vilakku",
        benchmarkId: "nachiarkoil-brass-lamp",
        imagePath: "/samples/moradabad-pancharti.jpg",
        categories: ["brass"],
        laborHours: 8.5,
        localPrice: 1150,
        priceOverride: 2790,
        materials: ["Turned & threaded solid brass", "5-wick oil reservoir"],
        seoTags: ["Brass Oil Lamp", "Kuthuvilakku", "Diwali Metal Lamp"],
        localized: makeLocalizedArt(
          "Five-Wick Sand-Cast Solid Brass Pancharti Pillar Lamp",
          "Multi-tier solid brass oil lamp with precision hand-turned stem joints and deep 5-wick bowl for clean cotton-wick burning.",
          "Include neem-tamarind care guide for lifelong brass shine.",
          "पंचमुखी ठोस पीतल पिलर तेल दीपक",
          "पाँच बाती वाले गहरे कटोरे और नक्काशीदार स्तंभ के साथ ठोस पीतल का उत्सव दीपक।",
          "পাঁচ মুখের খাঁটি পিতলের প্রদীপ স্তম্ভ",
          "पाच वातींचा ठोस पितळी नंदादीप",
          "ஐந்து திரி பித்தளை குத்துவிளக்கு",
          "પંચમુખી શુદ્ધ પિત્તળ પંચારતી દીપક"
        ),
      },
    ],
  },
  {
    id: "store-barmer-abla",
    shopCategory: "embroidery",
    shopThumbnail: "/samples/embroidered-potli.jpg",
    workplacePhoto: "/samples/barmer-clutch.jpg",
    email: "barmer@kalasetu.in",
    password: "craft123",
    phone: "919828066778",
    upiId: "barmerabla@upi",
    aadhaarLast4: "8103",
    localizedShop: {
      en: {
        shopName: "Barmer Abla & Resham Mahila Sangh",
        artisanName: "Shanti Devi Rathore",
        villageState: "Barmer, Rajasthan",
        materialSpecialty: "Hand Silk, Mirror & Zari Embroidery",
      },
      hi: {
        shopName: "बाड़मेर अभला व रेशम महिला संघ",
        artisanName: "शांति देवी राठौड़",
        villageState: "बाड़मेर, राजस्थान",
        materialSpecialty: "रेशम, काँच-शीशा और ज़री हस्त-कढ़ाई",
      },
      bn: {
        shopName: "বাড়মের আবলা ও রেশম মহিলা সংঘ",
        artisanName: "শান্তি দেবী রাঠোর",
        villageState: "বাড়মের, রাজস্থান",
        materialSpecialty: "রেশম, আয়না ও জরির সূচিকর্ম",
      },
      mr: {
        shopName: "बाडमेर अभला व रेशीम महिला संघ",
        artisanName: "शांती देवी राठोड",
        villageState: "बाडमेर, राजस्थान",
        materialSpecialty: "रेशीम, आरसा व जरी भरतकाम",
      },
      ta: {
        shopName: "பார்மர் கண்ணாடி & பட்டு மகளிர் சங்கம்",
        artisanName: "சாந்தி தேவி ரத்தோர்",
        villageState: "பார்மர், ராஜஸ்தான்",
        materialSpecialty: "பட்டு, கண்ணாடி & ஜரிகை எம்பிராய்டரி",
      },
      gu: {
        shopName: "બાડમેર આભલા અને રેશમ મહિલા સંઘ",
        artisanName: "શાંતિ દેવી રાઠોડ",
        villageState: "બાડમેર, રાજસ્થાન",
        materialSpecialty: "રેશમ, આભલા અને જરી હાથ-ભરતકામ",
      },
    },
    artworks: [
      {
        id: "art-barmer-potli",
        benchmarkId: "embroidered-potli-bag",
        imagePath: "/samples/embroidered-potli.jpg",
        categories: ["embroidery", "handloom"],
        laborHours: 5.5,
        localPrice: 360,
        priceOverride: 1090,
        materials: [
          "Raw art silk exterior with soft malmal lining",
          "Hand-cut real glass abhla mirrors & gold zari",
          "Hand-strung pearl tassels",
        ],
        seoTags: ["Embroidered Potli", "Mirror Work Bag", "Bridal Clutch"],
        localized: makeLocalizedArt(
          "Barmer Shisha Mirror & Zari Embroidered Silk Potli",
          "Rich silk pouch embroidered pixel-by-pixel with traditional Barmer Sufi-stitched mirrors, resham threads, and luminous pearl drawstrings.",
          "Great solo accessory or bundled in wedding favor lots of 10+.",
          "बाड़मेर शीशा और ज़री कढ़ाई रेशमी पोटली बैग",
          "बाड़मेर की महिला कारीगरों द्वारा असली काँच के शीशों, ज़री और मोतियों की लटकन से सजी रेशमी पोटली।",
          "বাড়মের আয়না ও জরি সূচিকর্ম সিল্ক পোটলি",
          "बाडमेर आरसा व जरी भरतकाम रेशमी पोटली",
          "பார்மர் கண்ணாடி & ஜரிகை பட்டு பொட்லி பை",
          "બાડમેર આભલા અને જરી ભરતકામ રેશમી પોટલી બેગ"
        ),
      },
      {
        id: "art-barmer-clutch",
        benchmarkId: "zardozi-velvet-clutch",
        imagePath: "/samples/barmer-clutch.jpg",
        categories: ["embroidery"],
        laborHours: 7,
        localPrice: 720,
        priceOverride: 1690,
        materials: ["Plush crimson silk velvet", "Bullion zari & pearl clasp"],
        seoTags: ["Zardozi Velvet Clutch", "Evening Purse", "Rajasthan Stitch"],
        localized: makeLocalizedArt(
          "Marwari Metallic Zardozi Velvet Envelope Clutch",
          "Framed evening envelope clutch adorned with coiled metallic dabka embroidery, sized comfortably for large smartphones and cards.",
          "Highlight detachable brass shoulder chain inside product specs.",
          "मारवाड़ी मेटैलिक ज़रदोज़ी वेलवेट क्लच पर्स",
          "सुनहरे दबका और रेशम की कढ़ाई वाला उत्सव वेलवेट क्लच पर्स, स्मार्टफोन रखने योग्य।",
          "মারওয়ারি জরদৌসি ভেলভেট ক্লাচ ব্যাগ",
          "मारवाडी झरदोसी वेल्वेट क्लच पर्स",
          "மார்வாரி ஜர்தோசி வெல்வெட் கிளட்ச் பை",
          "મારવાડી મેટાલિક જરદોઝી વેલ્વેટ ક્લચ પર્સ"
        ),
      },
      {
        id: "art-barmer-tote",
        benchmarkId: "banjara-mirror-tote",
        imagePath: "/samples/barmer-tote.jpg",
        categories: ["embroidery", "handloom"],
        laborHours: 6.5,
        localPrice: 590,
        priceOverride: 1390,
        materials: ["Quilted organic cotton & mirror motifs", "Braided straps"],
        seoTags: ["Mirror Work Tote", "Everyday Artisan Bag", "Ethical Fashion"],
        localized: makeLocalizedArt(
          "Desert Applique & Mirror-Stitch Handcrafted Tote",
          "Sturdy everyday shoulder tote paneled with desert patchwork embroidery, interior zip pocket, and hand-stitched tassels.",
          "Popular campus and ethical travel carryall gift.",
          "बाड़मेर एप्लिक और मिरर-वर्क कॉटन टोट बैग",
          "रोज़मर्रा के उपयोग के लिए मज़बूत सूती कपड़ा, रंगीन कढ़ाई और आंतरिक ज़िप जेब वाला टोट बैग।",
          "মিরর ও সুচিশিল্পে সাজানো কটন টোট ব্যাগ",
          "आरसा व नक्षीकाम केलेली सुती टोट बॅग",
          "கண்ணாடி வேலைப்பாடு கொண்ட கைவினை தோள்பை",
          "બાડમેર એપ્લિક અને આભલા-વર્ક કોટન ટોટ બેગ"
        ),
      },
    ],
  },
  {
    id: "store-barpeta-bamboo",
    shopCategory: "bamboo",
    shopThumbnail: "/samples/bamboo-basket.jpg",
    workplacePhoto: "/samples/barpeta-trays.jpg",
    email: "barpeta@kalasetu.in",
    password: "craft123",
    phone: "919864077889",
    upiId: "barpetabamboo@upi",
    aadhaarLast4: "3567",
    localizedShop: {
      en: {
        shopName: "Barpeta Bamboo & Cane Silpa Samity",
        artisanName: "Pradip & Anima Das",
        villageState: "Barpeta, Assam",
        materialSpecialty: "Smoke-Cured Assam Bamboo & Natural Reed",
      },
      hi: {
        shopName: "बरपेटा बाँस व बेंत शिल्प समिति",
        artisanName: "प्रदीप व अनिमा दास",
        villageState: "बरपेटा, असम",
        materialSpecialty: "धुएँ से पका असम बाँस और प्राकृतिक रेशा",
      },
      bn: {
        shopName: "বরপেটা বাঁশ ও বেত শিল্প সমিতি",
        artisanName: "প্রদীপ ও অনিমা দাস",
        villageState: "বরপেটা, আসাম",
        materialSpecialty: "ধোঁয়ায় পাকানো বাঁশ ও বেত শিল্প",
      },
      mr: {
        shopName: "बरपेटा बांबू व वेत शिल्प समिती",
        artisanName: "प्रदीप व अनिमा दास",
        villageState: "बरपेटा, आसाम",
        materialSpecialty: "बांबू व नैसर्गिक गवत विणकाम",
      },
      ta: {
        shopName: "பர்பேட்டா மூங்கில் & பிரம்பு கலை சங்கம்",
        artisanName: "பிரதீப் & அனிமா தாஸ்",
        villageState: "பர்பேட்டா, அசாம்",
        materialSpecialty: "பதப்படுத்தப்பட்ட அசாம் மூங்கில் & பிரம்பு",
      },
      gu: {
        shopName: "બરપેટા વાંસ અને નેતર શિલ્પ સમિતિ",
        artisanName: "પ્રદીપ અને અનિમા દાસ",
        villageState: "બરપેટા, આસામ",
        materialSpecialty: "ધુમાડાથી પકવેલો આસામ વાંસ અને કુદરતી રેસા",
      },
    },
    artworks: [
      {
        id: "art-barpeta-hamper",
        benchmarkId: "bamboo-storage-basket",
        imagePath: "/samples/bamboo-basket.jpg",
        categories: ["bamboo"],
        laborHours: 6,
        localPrice: 360,
        priceOverride: 1090,
        materials: [
          "Seasoned smoke-cured Assam Jati bamboo",
          "Tied golden cane rim binding",
        ],
        seoTags: ["Bamboo Basket", "Plastic Free Storage", "Assam Cane"],
        localized: makeLocalizedArt(
          "Assam Handwoven Split-Bamboo Belly Storage Basket",
          "Pliant smoke-cured bamboo strips hand-plaited into a breathable multi-use planter and linen hamper with sturdy wrapped cane handles.",
          "Zero-plastic indoor organizer suited for humid urban balconies.",
          "असम हाथ से बुनी स्प्लिट-बाँस स्टोरेज टोकरी",
          "धुएँ से सुरक्षित किए गए असमिया बाँस से बुनी गई टिकाऊ और हवादार घरेलू स्टोरेज टोकरी।",
          "আসাম হাতে বোনা বাঁশের স্টোরেজ ঝুড়ি",
          "आसाम हातविणीची बांबूची स्टोरेज टोपली",
          "அசாம் கைநெசவு மூங்கில் சேமிப்புக் கூடை",
          "આસામ હાથે વણેલી વાંસની સ્ટોરેજ ટોપલી"
        ),
      },
      {
        id: "art-barpeta-trays",
        benchmarkId: "sabai-grass-roti-basket",
        imagePath: "/samples/barpeta-trays.jpg",
        categories: ["bamboo"],
        laborHours: 5,
        localPrice: 310,
        priceOverride: 890,
        materials: ["Wild golden cane", "Naturally cured split bamboo base"],
        seoTags: ["Bamboo Roti Basket", "Nesting Trays", "Eco Serving"],
        localized: makeLocalizedArt(
          "Barpeta Nested Split-Bamboo & Grass Serving Basket Duo",
          "Tightly woven lightweight serving trays perfect for dry snacks, artisanal bread, and plastic-free Diwali gift hampers.",
          "Pitch to boutique cafes & Diwali corporate gifting teams.",
          "बरपेटा नेस्टेड बाँस व घास सर्विंग टोकरी सेट (2 पीस)",
          "नाश्ते, रोटी और उत्सव गिफ्ट हैम्पर के लिए हाथ से बुनी दो टिकाऊ बाँस की टोकरियाँ।",
          "বাঁশ ও প্রাকৃতিক ঘাসের জোড়া সার্ভিং ঝুড়ি",
          "बांबू व गवताच्या दोन सर्व्हिंग टोपल्यांचा संच",
          "மூங்கில் & புல் இரட்டைப் பரிமாறும் கூடை",
          "બરપેટા વાંસ અને ઘાસની સર્વિંગ ટોપલી જોડી (2 નંગ)"
        ),
      },
      {
        id: "art-barpeta-tote",
        benchmarkId: "water-hyacinth-bag",
        imagePath: "/samples/barpeta-tote.jpg",
        categories: ["bamboo"],
        laborHours: 6.5,
        localPrice: 450,
        priceOverride: 1320,
        materials: ["Braided wetland water hyacinth", "Cane handle loop"],
        seoTags: ["Water Hyacinth Tote", "Eco Friendly Bag", "Assam Wetland Craft"],
        localized: makeLocalizedArt(
          "Brahmaputra Water-Hyacinth Braided Farmer's Market Bag",
          "Handcrafted from sun-dried wetland reeds into a structured structured market and weekend tote supporting lake-cleanup women weavers.",
          "Tell the river restoration story for eco-conscious shoppers.",
          "ब्रह्मपुत्र जलकुंभी रेशे से बुना मार्केट टोट बैग",
          "नदी-सफाई से प्राप्त जलकुंभी के रेशों को सुखाकर महिलाओं द्वारा बुना गया पर्यावरण-अनुकूल टोट बैग।",
          "কচুরিপানা আঁশে হাতে বোনা পরিবেশবান্ধব ব্যাগ",
          "जलपर्णीच्या धाग्यांपासून विणलेली पर्यावरणपूरक बॅग",
          "நீர்த்தாவர நாரால் பின்னப்பட்ட இயற்கை சந்தைப்பை",
          "બ્રહ્મપુત્ર જળકુંભી રેસાથી વણેલી માર્કેટ ટોટ બેગ"
        ),
      },
    ],
  },
  {
    id: "store-raghurajpur-chitrakar",
    shopCategory: "folk",
    shopThumbnail: "/samples/raghurajpur-coasters.jpg",
    workplacePhoto: "/samples/raghurajpur-scroll.jpg",
    email: "raghurajpur@kalasetu.in",
    password: "craft123",
    phone: "919437088990",
    upiId: "raghurajpur@upi",
    aadhaarLast4: "9245",
    localizedShop: {
      en: {
        shopName: "Raghurajpur Chitrakar Gurukul",
        artisanName: "Basant & Kabita Mohapatra",
        villageState: "Raghurajpur, Puri, Odisha",
        materialSpecialty: "Natural Mineral Pigment Folk Painting",
      },
      hi: {
        shopName: "रघुराजपुर चित्रकार गुरुकुल",
        artisanName: "बसंत व कविता महापात्रा",
        villageState: "रघुराजपुर, पुरी, ओडिशा",
        materialSpecialty: "प्राकृतिक खनिज रंग और लोक चित्रकला",
      },
      bn: {
        shopName: "রঘুরাজপুর চিত্রকর গুরুকুল",
        artisanName: "বসন্ত ও কবিতা মহাপাত্র",
        villageState: "রঘুরাজপুর, পুরী, ওড়িশা",
        materialSpecialty: "প্রাকৃতিক খনিজ রঙে লোকচিত্রকলা",
      },
      mr: {
        shopName: "रघुराजपूर चित्रकार गुरुकुल",
        artisanName: "बसंत व कविता महापात्रा",
        villageState: "रघुराजपूर, पुरी, ओडिशा",
        materialSpecialty: "नैसर्गिक खनिज रंगांनी लोकचित्रकला",
      },
      ta: {
        shopName: "ரகுராஜ்பூர் சித்திரகர் குருகுலம்",
        artisanName: "பசந்த் & கவிதா மொஹபாத்ரா",
        villageState: "ரகுராஜ்பூர், பூரி, ஒடிசா",
        materialSpecialty: "இயற்கை கனிம வண்ண நாட்டுப்புற ஓவியம்",
      },
      gu: {
        shopName: "રઘુરાજપુર ચિત્રકાર ગુરુકુળ",
        artisanName: "બસંત અને કવિતા મહાપાત્રા",
        villageState: "રઘુરાજપુર, પુરી, ઓડિશા",
        materialSpecialty: "કુદરતી ખનિજ રંગો અને લોક ચિત્રકલા",
      },
    },
    artworks: [
      {
        id: "art-raghurajpur-coasters",
        benchmarkId: "madhubani-coaster-set",
        imagePath: "/samples/raghurajpur-coasters.jpg",
        categories: ["folk"],
        laborHours: 6,
        localPrice: 410,
        priceOverride: 1080,
        materials: [
          "Seasoned mango wood discs",
          "Conch-shell white, lamp-soot & ochre mineral dyes",
          "Water-resistant kaitha tree-gum varnish",
        ],
        seoTags: ["Hand Painted Coasters", "Folk Art Wood", "Odisha Decor"],
        localized: makeLocalizedArt(
          "Raghurajpur Natural-Dye Painted Wooden Coaster Set (6 pcs)",
          "Fine hand-drawn folk lotus and fish linework painted with lampblack and mineral pigments over mango wood rounds with a wooden stand.",
          "Include matching wooden holder for desk & coffee table gifting.",
          "रघुराजपुर प्राकृतिक रंगों से चित्रित वुडन कोस्टर सेट (6 पीस)",
          "आम की लकड़ी पर प्राकृतिक खनिज रंगों से हाथ की सूक्ष्म चित्रकारी वाले 6 कोस्टर, स्टैंड सहित।",
          "রঘুরাজপুর প্রাকৃতিক রঙে আঁকা কাঠের কোস্টার সেট (৬টি)",
          "रघुराजपूर नैसर्गिक रंगातील लाकडी कोस्टर संच (६ नग)",
          "இயற்கை வண்ண மரக் கோஸ்டர் தொகுப்பு (6 எண்ணம்)",
          "રઘુરાજપુર કુદરતી રંગોથી દોરેલા વુડન કોસ્ટર સેટ (6 નંગ)"
        ),
      },
      {
        id: "art-raghurajpur-scroll",
        benchmarkId: "pattachitra-palm-scroll",
        imagePath: "/samples/raghurajpur-scroll.jpg",
        categories: ["folk"],
        laborHours: 9,
        localPrice: 820,
        priceOverride: 1990,
        materials: ["Treated palm-leaf strips & cotton cord", "Charcoal-turmeric ink"],
        seoTags: ["Pattachitra Scroll", "Talapatra Etching", "Heritage Odisha"],
        localized: makeLocalizedArt(
          "Etched Talapatra Folding Palm-Leaf Mythological Scroll",
          "Hand-engraved dried palm leaf panels stitched together in accordion folds with charcoal ink detailing from Puri heritage artists.",
          "Mention iron-stylus (lekhani) engraving time for art collectors.",
          "रघुराजपुर हस्त-उत्कीर्ण तालपत्र पट्टचित्र स्क्रॉल",
          "सूखे ताड़ के पत्तों पर लोहे की कलम से खुदाई कर तैयार किया गया पारंपरिक फोल्डिंग स्क्रॉल।",
          "তালপাতায় খোদাই করা ভাঁজ-করা পটচিত্র স্ক্রল",
          "ताडपत्रावर कोरलेला पारंपारिक पट्टचित्र स्क्रॉल",
          "ஓலைச்சுவடி பட்டசித்ரா கைவண்ண சுருள்",
          "રઘુરાજપુર હાથે કોતરેલ તાડપત્ર પટ્ટચિત્ર સ્ક્રોલ"
        ),
      },
      {
        id: "art-raghurajpur-plate",
        benchmarkId: "kalighat-wall-plate",
        imagePath: "/samples/raghurajpur-plate.jpg",
        categories: ["folk", "ceramics"],
        laborHours: 6.5,
        localPrice: 510,
        priceOverride: 1340,
        materials: ["Chalk-gesso coated hardwood plate", "Natural mineral lacquer"],
        seoTags: ["Heritage Wall Plate", "Hand Painted Decor", "Wall Hanging"],
        localized: makeLocalizedArt(
          "Chitrakar Tree-of-Life Hand-Painted Heritage Wall Plate",
          "Ten-inch circular decorative wall plate primed with tamarind-chalk gesso and finished with intricate concentric folk borders.",
          "Pre-mounted concealed brass wall-hook included.",
          "चित्रकार 'ट्री ऑफ़ लाइफ' हाथ से चित्रित वॉल प्लेट",
          "इमली के बीज की गोंद और खड़िया प्राइमर पर हाथ से रंगी गई सजावटी दीवार थाली।",
          "হাতে আঁকা 'ট্রি অফ লাইফ' হেরিটেজ ওয়াল প্লেট",
          "हाताने रंगवलेली हेरिटेज वॉल प्लेट",
          "கையால் வரையப்பட்ட பாரம்பரிய சுவர் தட்டு",
          "ચિત્રકાર 'ટ્રી ઓફ લાઈફ' હાથે રંગેલી વોલ પ્લેટ"
        ),
      },
    ],
  },
];

function buildArtworkListing(
  store: StoreSeedConfig,
  art: ArtworkSeed
): ShopListing {
  const benchmark =
    getBenchmarkById(art.benchmarkId) ?? getBenchmarkById("terracotta-diya-set")!;

  const pricing = computeGroundedPricing(benchmark, {
    estimatedLaborHours: art.laborHours,
    localPriceMentioned: art.localPrice,
  });

  if (art.priceOverride) {
    pricing.recommendedFloor = art.priceOverride;
    pricing.upliftPercent = Math.max(
      15,
      Math.round(
        ((art.priceOverride - pricing.localFairPrice) /
          Math.max(pricing.localFairPrice, 1)) *
          100
      )
    );
  }

  const enCopy = art.localized.en;
  const hiCopy = art.localized.hi;
  const enStore = store.localizedShop.en;
  const primaryCategory = art.shopCategoryOverride ?? store.shopCategory;
  const categories = art.categories ?? [primaryCategory];

  const guShop = store.localizedShop.gu ?? store.localizedShop.en;
  const hiDesc =
    art.localized.hi.description ||
    `${store.localizedShop.hi.villageState} स्थित ${store.localizedShop.hi.shopName} में ${store.localizedShop.hi.artisanName} द्वारा ${art.laborHours} घंटे के पारंपरिक शिल्प श्रम से निर्मित प्रमाणित हस्तशिल्प।`;
  const bnDesc = `${store.localizedShop.bn.villageState}-এর ${store.localizedShop.bn.shopName} কর্মশালায় কারিগর ${store.localizedShop.bn.artisanName}-এর ${art.laborHours} ঘণ্টার নিখুঁত হস্তশিল্প শ্রমে নির্মিত খাঁটি সৃষ্টি।`;
  const mrDesc = `${store.localizedShop.mr.villageState} येथील ${store.localizedShop.mr.shopName} मध्ये कारागीर ${store.localizedShop.mr.artisanName} यांनी ${art.laborHours} तासांच्या कौशल्याने साकारलेली अस्सल हस्तकला।`;
  const taDesc = `${store.localizedShop.ta.villageState} பகுதியில் உள்ள ${store.localizedShop.ta.shopName} கலைக்கூடத்தில் ${store.localizedShop.ta.artisanName} அவர்களின் ${art.laborHours} மணிநேரக் கைவினை உழைப்பில் உருவான பாரம்பரியப் படைப்பு.`;
  const guDesc = `${guShop.villageState} સ્થિત ${guShop.shopName} ખાતે કારીગર ${guShop.artisanName} દ્વારા ${art.laborHours} કલાકની પરંપરાગત મહેનતથી બનાવેલી અસલ હસ્તકલા.`;

  const hiTip = `${store.localizedShop.hi.materialSpecialty} — कारीगर को सीधा भुगतान व जीआई-सत्यापित पैकेजिंग शामिल।`;
  const bnTip = `${store.localizedShop.bn.materialSpecialty} — সরাসরি কারিগরের ন্যায্য মজুরি ও পরিবেশবান্ধব প্যাকেজিং সহ।`;
  const mrTip = `${store.localizedShop.mr.materialSpecialty} — थेट कारागिरांना रास्त मोबदला व सुरक्षित पॅकेजिंगसह.`;
  const taTip = `${store.localizedShop.ta.materialSpecialty} — கலைஞருக்கு நேரடி நியாய விலையும் பாதுகாப்பான பேக்கிங்கும் உறுதி செய்யப்பட்டது.`;
  const guTip = `${guShop.materialSpecialty} — કારીગરને સીધી ચુકવણી અને સુરક્ષિત પેકેજિંગ સાથે.`;

  const enReview = `AI Review: Verified ${store.localizedShop.en.shopName} craft (${art.laborHours} hrs handwork). Fair price ₹${pricing.recommendedFloor} beats typical middleman rates while guaranteeing 92% direct artisan payout.`;
  const hiReview = `AI समीक्षा: ${store.localizedShop.hi.shopName} की सत्यापित हस्तकला (${art.laborHours} घंटे का श्रम)। ₹${pricing.recommendedFloor} का उचित मूल्य बिचौलिया दर से बेहतर है और 92% सीधे कारीगर को मिलता है।`;
  const bnReview = `AI পর্যালোচনা: ${store.localizedShop.bn.shopName}-এর যাচাইকৃত হস্তশিল্প (${art.laborHours} ঘণ্টার শ্রম)। ₹${pricing.recommendedFloor} ন্যায্য মূল্যে ৯২% সরাসরি কারিগরের আয় নিশ্চিত।`;
  const mrReview = `AI आढावा: ${store.localizedShop.mr.shopName} ची प्रमाणित हस्तकला (${art.laborHours} तासांचे कौशल्य). ₹${pricing.recommendedFloor} ही योग्य किंमत थेट कारागिरांना ९२% मोबदला देते.`;
  const taReview = `AI மதிப்பாய்வு: ${store.localizedShop.ta.shopName} வழங்கும் சரிபார்க்கப்பட்ட கைவினை (${art.laborHours} மணி உழைப்பு). ₹${pricing.recommendedFloor} நியாய விலையில் 92% நேரடியாக கலைஞருக்குச் செல்கிறது.`;
  const guReview = `AI સમીક્ષા: ${guShop.shopName} ની ચકાસાયેલ હસ્તકલા (${art.laborHours} કલાકની મહેનત). ₹${pricing.recommendedFloor} ની યોગ્ય કિંમત વચેટિયા દર કરતા શ્રેષ્ઠ છે અને 92% સીધા કારીગરને મળે છે.`;

  const localizedMeta: ShopListing["localizedMeta"] = {
    en: {
      title: art.localized.en.title,
      description: art.localized.en.description,
      artisanName: store.localizedShop.en.shopName,
      stateLocation: store.localizedShop.en.villageState,
      seasonalTip: art.localized.en.seasonalTip,
      aiReview: enReview,
    },
    hi: {
      title: art.localized.hi.title,
      description: hiDesc,
      artisanName: store.localizedShop.hi.shopName,
      stateLocation: store.localizedShop.hi.villageState,
      seasonalTip: hiTip,
      aiReview: hiReview,
    },
    bn: {
      title: art.localized.bn.title,
      description: bnDesc,
      artisanName: store.localizedShop.bn.shopName,
      stateLocation: store.localizedShop.bn.villageState,
      seasonalTip: bnTip,
      aiReview: bnReview,
    },
    mr: {
      title: art.localized.mr.title,
      description: mrDesc,
      artisanName: store.localizedShop.mr.shopName,
      stateLocation: store.localizedShop.mr.villageState,
      seasonalTip: mrTip,
      aiReview: mrReview,
    },
    ta: {
      title: art.localized.ta.title,
      description: taDesc,
      artisanName: store.localizedShop.ta.shopName,
      stateLocation: store.localizedShop.ta.villageState,
      seasonalTip: taTip,
      aiReview: taReview,
    },
    gu: {
      title: art.localized.gu.title,
      description: guDesc,
      artisanName: guShop.shopName,
      stateLocation: guShop.villageState,
      seasonalTip: guTip,
      aiReview: guReview,
    },
  };

  const voiceByLang: Record<SupportedLanguage, string> = {
    en: `Fair-trade craft from ${enStore.shopName} (${enStore.villageState}). Recommended floor price is ₹${pricing.recommendedFloor}.`,
    hi: `${store.localizedShop.hi.shopName} (${store.localizedShop.hi.villageState}) की प्रमाणित हस्तकला। उचित मूल्य ₹${pricing.recommendedFloor} है।`,
    bn: `${store.localizedShop.bn.shopName} (${store.localizedShop.bn.villageState})-এর খাঁটি হস্তশিল্প। ন্যায্য দাম ₹${pricing.recommendedFloor}।`,
    mr: `${store.localizedShop.mr.shopName} (${store.localizedShop.mr.villageState}) ची अस्सल हस्तकला. योग्य किंमत ₹${pricing.recommendedFloor} आहे.`,
    ta: `${store.localizedShop.ta.shopName} (${store.localizedShop.ta.villageState}) வழங்கும் கைவினைப் பொருள். நியாய விலை ₹${pricing.recommendedFloor}.`,
    gu: `${guShop.shopName} (${guShop.villageState}) ની અસલ હસ્તકલા. ભલામણ કરેલ યોગ્ય કિંમત ₹${pricing.recommendedFloor} છે.`,
  };

  const listing: ShopListing = {
    id: art.id,
    sellerId: store.id,
    createdAt: "2026-12-01T10:00:00.000Z",
    mode: "demo-grounded",
    selectedLanguage: "en",
    productTitle: enCopy.title,
    category: benchmark.category,
    cluster: enStore.villageState,
    materialsDetected: art.materials,
    estimatedLaborHours: art.laborHours,
    localPriceMentioned: art.localPrice,
    craftStory: enCopy.description,
    aiReview: enReview,
    aiReviewByLanguage: {
      en: enReview,
      hi: hiReview,
      bn: bnReview,
      mr: mrReview,
      ta: taReview,
      gu: guReview,
    },
    seoTags: art.seoTags,
    translations: {
      en: { title: enCopy.title, description: enCopy.description },
      hi: { title: hiCopy.title, description: hiDesc },
      regional: {
        language: "English",
        code: "en",
        title: enCopy.title,
        description: enCopy.description,
      },
      byLanguage: {
        en: { title: art.localized.en.title, description: art.localized.en.description },
        hi: { title: art.localized.hi.title, description: hiDesc },
        bn: { title: art.localized.bn.title, description: bnDesc },
        mr: { title: art.localized.mr.title, description: mrDesc },
        ta: { title: art.localized.ta.title, description: taDesc },
        gu: { title: art.localized.gu.title, description: guDesc },
      },
    },
    pricing: {
      ...pricing,
      seasonalDemandTipByLanguage: {
        en: art.localized.en.seasonalTip,
        hi: hiTip,
        bn: bnTip,
        mr: mrTip,
        ta: taTip,
        gu: guTip,
      },
    },
    voiceSummaryScript: voiceByLang.en,
    voiceSummaryByLanguage: voiceByLang,
    artisanName: enStore.shopName,
    artisanPhone: store.phone,
    artisanUpiId: store.upiId,
    photos: {
      rawDataUrl: art.imagePath,
      whiteCatalogDataUrl: art.imagePath,
      warmStudioDataUrl: art.imagePath,
      enhancementMode: "studio-fallback",
    },
    shopCategory: primaryCategory,
    categories,
    stateLocation: enStore.villageState,
    verifiedFairTrade: true,
    isNew: false,
    localizedMeta,
  };

  listing.ondcPayload = buildOndcCatalogPayload(listing);
  return listing;
}

export const SEEDED_SHOP_STORES: SeededShopStore[] = RAW_STORES.map((store) => ({
  id: store.id,
  shopName: store.localizedShop.en.shopName,
  artisanName: store.localizedShop.en.artisanName,
  villageState: store.localizedShop.en.villageState,
  materialSpecialty: store.localizedShop.en.materialSpecialty,
  shopCategory: store.shopCategory,
  shopThumbnail: store.shopThumbnail,
  workplacePhoto: store.workplacePhoto,
  phone: store.phone,
  upiId: store.upiId,
  email: store.email,
  password: store.password,
  aadhaarMasked: `XXXX XXXX ${store.aadhaarLast4}`,
  aadhaarLast4: store.aadhaarLast4,
  localizedShop: {
    ...store.localizedShop,
    gu: store.localizedShop.gu ?? store.localizedShop.en,
  },
  artworks: store.artworks.map((art) => buildArtworkListing(store, art)),
}));

// IDs of the 4 initial seeded Seller stores pre-populated on first load
export const INITIAL_SEEDED_SELLER_STORE_IDS = new Set([
  "store-kutch-loom",
  "store-bankura-terracotta",
  "store-swamimalai-brass",
  "store-mithila-arts",
]);

// Flat list of handmade artworks across seeded stores
export const SAMPLE_SHOPS: ShopListing[] = SEEDED_SHOP_STORES.flatMap(
  (store) => store.artworks
);
