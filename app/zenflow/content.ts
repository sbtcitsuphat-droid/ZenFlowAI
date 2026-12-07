export const APP_VERSION = "v1.7.34";

export const DOWNLOAD_URL =
  "https://pub-3ac1f53135e1429db9c3d3a0bd540314.r2.dev/ZenFlowAI_Trial_3Days_v1.7.34.exe";

export const MANUAL_PDF_URL = "/ZenFlowAI_User_Manual_TH.pdf";

export const LINE_SUPPORT_URL = "https://line.me/R/ti/p/@845lmspf";

export interface StatMetric {
  value: string;
  label: string;
  detail: string;
}

export interface JobModeSpec {
  id: string;
  title: string;
  badge: string;
  description: string;
  bullets: string[];
}

export interface FeatureSpec {
  id: string;
  badge: string;
  title: string;
  description: string;
}

export interface PlatformSpec {
  id: string;
  name: string;
  publishMethod: string;
  productLink: string;
  safetyControl: string;
}

export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  priceText: string;
  periodLabel: string;
  featured: boolean;
  ctaLabel: string;
  highlights: string[];
}

export interface GuideStep {
  id: string;
  tabLabel: string;
  heading: string;
  summary: string;
  checklist: string[];
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface SampleReelSpec {
  id: string;
  title: string;
  category: string;
  presenterLabel: string;
  videoSrc: string;
  posterSrc: string;
  durationLabel: string;
  summary: string;
}

export interface SamplePosterSpec {
  id: string;
  title: string;
  category: string;
  presenterLabel: string;
  imageSrc: string;
  summary: string;
}

export const SAMPLE_REELS: SampleReelSpec[] = [
  {
    id: "reel-bag-vintage",
    title: "กระเป๋าสะพายไหล่สานสไตล์วินเทจ",
    category: "แฟชั่น & กระเป๋า",
    presenterLabel: "พรีเซนเตอร์หญิง · พากย์ไทย + ซับหัวข้อ",
    videoSrc: "/showcase/reel-bag-vintage.mp4",
    posterSrc: "/showcase/reel-bag-vintage-poster.jpg",
    durationLabel: "15 วิ · 1080×1920",
    summary: "คลิปแนวตั้ง 9:16 พร้อมพรีเซนเตอร์ถือสินค้าจริง เสียงพากย์ไทย และข้อความฮุกเปิดคลิป",
  },
  {
    id: "reel-cat-mat",
    title: "พรมปูพื้นรูปแมวน่ารัก ขนฟูนุ่ม",
    category: "ของแต่งบ้าน & สัตว์เลี้ยง",
    presenterLabel: "พรีเซนเตอร์หญิง · พากย์ไทย + เอฟเฟกต์",
    videoSrc: "/showcase/reel-cat-mat.mp4",
    posterSrc: "/showcase/reel-cat-mat-poster.jpg",
    durationLabel: "15 วิ · 1080×1920",
    summary: "โชว์ผิวสัมผัสสินค้าจริงครบ 15 วินาที พร้อมหัวข้อขายจุดเด่น “กันลื่น ซับน้ำได้”",
  },
  {
    id: "reel-poomsoft",
    title: "Poomsoft ทิชชู่เปียกสำหรับเด็ก 80 แผ่น",
    category: "แม่และเด็ก",
    presenterLabel: "พรีเซนเตอร์หญิง · เดโมหยิบใช้จริง",
    videoSrc: "/showcase/reel-poomsoft.mp4",
    posterSrc: "/showcase/reel-poomsoft-poster.jpg",
    durationLabel: "15 วิ · 1080×1920",
    summary: "สาธิตเปิดซองหยิบใช้จริงพร้อมเสียงบรรยายไทยและข้อความสรุปจุดขายอ่านง่ายบนมือถือ",
  },
];

export const SAMPLE_POSTERS: SamplePosterSpec[] = [
  {
    id: "ad-bag-vintage",
    title: "กระเป๋าสะพายไหล่สานสไตล์วินเทจ",
    category: "แฟชั่น",
    presenterLabel: "นางแบบ + ภาพเทียบจุดขาย",
    imageSrc: "/showcase/ad-bag-vintage.jpg",
    summary: "วางเลย์เอาต์ภาพคู่สินค้าจริง พร้อมไอคอนจุดเด่น “น้ำหนักเบา · ทนทาน · จุของได้เยอะ”",
  },
  {
    id: "ad-poomsoft-wipes",
    title: "Poomsoft ทิชชู่เปียก อ่อนโยนต่อผิวลูกน้อย",
    category: "แม่และเด็ก",
    presenterLabel: "นางแบบ + เด็กน้อย",
    imageSrc: "/showcase/ad-poomsoft-wipes.jpg",
    summary: "ภาพโฆษณา 9:16 คมชัดทั้งตัวอักษรไทย โปรโมชัน 80 แผ่น x 5 แพ็ค และจุดขาย 3 ข้อ",
  },
  {
    id: "ad-cat-cookies",
    title: "คุกกี้หญ้าแมว LOVE PET PROSPER 100g",
    category: "สัตว์เลี้ยง",
    presenterLabel: "นายแบบ + น้องแมว",
    imageSrc: "/showcase/ad-cat-cookies.jpg",
    summary: "ดึงจุดเด่นผลิตภัณฑ์และฉลากตรงบรรจุภัณฑ์ พร้อมแทรกไอคอนสรรพคุณและขนาดบรรจุ",
  },
  {
    id: "ad-cat-sticks",
    title: "ขนมหญ้าแมวฟรีซดรายแบบแท่ง 15 ชิ้น",
    category: "สัตว์เลี้ยง",
    presenterLabel: "นางแบบ + น้องแมว",
    imageSrc: "/showcase/ad-cat-sticks.jpg",
    summary: "ภาพแนวตั้งพร้อมแทรกวงกลมซูมเนื้อสินค้าและป้ายสรรพคุณอ่านง่ายทันทีในฟีด",
  },
  {
    id: "ad-cat-mat",
    title: "พรมปูพื้นรูปแมวน่ารัก ขนฟูนุ่ม",
    category: "ของแต่งบ้าน",
    presenterLabel: "นางแบบ + ซูมรายละเอียดผ้า",
    imageSrc: "/showcase/ad-cat-mat.jpg",
    summary: "มีช่องซูม 3 จุด (ขนนุ่มฟู · กันลื่น · เย็บขอบแน่น) เพิ่มความน่าเชื่อถือให้โพสต์ขาย",
  },
  {
    id: "ad-yuedpao-tee",
    title: "เสื้อยืด Yuedpao Ultrasoft Non-Iron",
    category: "แฟชั่น Unisex",
    presenterLabel: "นายแบบ & นางแบบคู่",
    imageSrc: "/showcase/ad-yuedpao-tee.jpg",
    summary: "พรีเซนเตอร์คู่พร้อมจุดขาย “ใส่สบาย ไม่ต้องรีด” และภาพซูมเนื้อผ้าแบบร้านแบรนด์ดัง",
  },
];

export const HERO_METRICS: StatMetric[] = [
  {
    value: "6+",
    label: "ช่องทางโพสต์",
    detail: "FB · TikTok · IG · YT · Threads · Shopee",
  },
  {
    value: "10",
    label: "ค่าย AI คิดบท/แคปชั่น",
    detail: "อ่านโมเดล Gemini สด + สลับคีย์อัตโนมัติ",
  },
  {
    value: "2",
    label: "เอนจินสร้างวิดีโอ AI",
    detail: "Google Flow 15 วิ & Meta AI (2×7.5 วิ)",
  },
  {
    value: "2",
    label: "แหล่งดึงสินค้าอัตโนมัติ",
    detail: "Shopee Affiliate/API & TikTok Showcase",
  },
  {
    value: "200",
    label: "สร้างงานแบบชุดสูงสุด",
    detail: "ตั้งเวลาภาษาไทย + ข้ามสินค้าซ้ำ 7 วัน",
  },
];

export const JOB_MODES: JobModeSpec[] = [
  {
    id: "reels",
    title: "วิดีโอ Reels (9:16)",
    badge: "ยอดนิยม",
    description:
      "สร้างคลิปแนวตั้ง 9:16 ยาว 15 วินาที พร้อมเสียงพากย์ไทยไม่ซ้ำคำและรูปปก Reels อัตโนมัติ",
    bullets: [
      "Google Flow สลับโมเดล Omni 1.2 Flash 15 วิ + กดยอมรับ Rights to use this image ให้อัตโนมัติ",
      "Meta AI สร้าง 2 ช่วง (ช่วงละ 7.5 วิ) แล้วต่อเป็นคลิป 15 วินาทีให้อัตโนมัติ พร้อมสลับตามบัญชีที่ล็อกอิน",
      "คิดบทพากย์ไทยเป็นธรรมชาติ ใช้คำว่า ทาน / ดื่ม กับอาหารและเครื่องดื่ม ไม่พูดคำซ้ำ",
    ],
  },
  {
    id: "photo",
    title: "รูปภาพโฆษณา AI",
    badge: "Photo + AI Info",
    description:
      "สร้างรูปโฆษณาแนวตั้ง 9:16 ด้วย ChatGPT (บัญชีเว็บหรือคีย์ OpenAI) หรือ Muse Image พร้อมโพสต์ติดป้าย AI บน Facebook",
    bullets: [
      "รองรับคลังตั้งต้น พรีเซนเตอร์ (มีแบบเริ่มต้น 2 คน + เพิ่มรูปเองได้) หรือโหมดสินค้าล้วน",
      "โพสต์รูปลง Facebook ติดป้าย “สร้างโดย AI” อัตโนมัติ ด้วยการฝังข้อมูล AI ในสำเนาภาพโดยไม่แก้ไฟล์ต้นฉบับ",
      "คิดแคปชันขายของ ใส่แฮชแท็ก และวางลิงก์ Affiliate ในคอมเมนต์แรกให้อัตโนมัติ",
    ],
  },
  {
    id: "all-in-one",
    title: "วิดีโอ + รูปโฆษณา",
    badge: "All-in-One",
    description:
      "สร้างทั้งคลิป Reels 15 วินาที รูปปก และรูปโฆษณา 9:16 จากสินค้าเดียวในงานเดียว ทั้ง Shopee และ TikTok Shop",
    bullets: [
      "รองรับสินค้าทั้งจาก Shopee Affiliate / Shopee Open API และ TikTok Shop Showcase",
      "เลือกป้าย AI แยกรายงานได้ 3 แบบ (อัตโนมัติ / ติดป้าย Made with AI / ไม่ติดป้าย)",
      "ขั้นที่ 4 จำช่องทาง วิธีส่ง Shopee เพจที่เลือก และป้าย AI จากงานล่าสุดให้อัตโนมัติ",
    ],
  },
  {
    id: "ready-media",
    title: "ใช้คลิป / รูปของฉัน",
    badge: "Ready Media Mode",
    description:
      "อัปโหลดคลิปที่ถ่ายหรือตัดต่อเสร็จแล้ว (.mp4, .mov, .webm) หรือรูปโฆษณาได้ทีละหลายไฟล์ (1 ไฟล์ = 1 งาน)",
    bullets: [
      "ข้ามขั้นให้ AI สร้างสื่อ ใส่ลายน้ำ/ชื่อช่องจากคลังตั้งต้นให้อัตโนมัติ (สูงสุด 40 ตัวอักษร)",
      "คลิปของคุณเองไม่ติดป้าย AI เป็นค่าเริ่มต้น พร้อมปรับเปลี่ยนหรือแนบรูปปกเองได้",
      "คิดแคปชันขายของ แปลงลิงก์ Affiliate และกระจายโพสต์ตามเวลาหรือปักตะกร้า TikTok Shop ได้ครบ",
    ],
  },
];

export const AI_PROVIDERS: string[] = [
  "Gemini (รวม Gemini 4)",
  "OpenRouter",
  "DeepSeek",
  "OpenAI",
  "Claude",
  "Typhoon",
  "Qwen",
  "Grok",
  "Cloudflare AI",
  "KIE AI",
];

export const FEATURE_SPECS: FeatureSpec[] = [
  {
    id: "market-batch",
    badge: "Shopee & TikTok · Batch 200",
    title: "แยกหน้าสินค้า Shopee & TikTok + สร้างงานแบบชุด 200 งาน",
    description:
      "เมนู สินค้า Shopee และ สินค้า TikTok แยกรายการชัดเจน บอกสถานะสร้างคลิป/รูปแล้ว ดึงจาก Shopee Open API หรือ TikTok Showcase กรองค่าคอม ข้ามซ้ำ 7 วัน (“ดึงมาแล้ว X · แสดง Y”) และตั้งเวลาโพสต์ภาษาไทยได้สูงสุด 200 งานต่อครั้ง",
  },
  {
    id: "ai-script-search",
    badge: "10 ค่าย AI · Ctrl + K",
    title: "อ่านโมเดล Gemini สด + ค้นหาทุกเมนูด้วย Ctrl + K",
    description:
      "รองรับ 10 ค่าย AI พร้อมสลับคีย์หลายบรรทัดและสลับค่ายสำรองอัตโนมัติ อ่านรายชื่อโมเดล Gemini สดจากคีย์ของคุณ (รวม Gemini 4) บทพากย์ไม่พูดซ้ำ และกด Ctrl + K ค้นหาเมนูหรือช่องตั้งค่าข้ามไปแก้ได้ทันที",
  },
  {
    id: "video-multipool",
    badge: "Flow 15 วิ · Meta 2×7.5 วิ",
    title: "Google Flow ↔ Meta AI อัตโนมัติ + คลังตั้งต้น",
    description:
      "สลับ Google Flow / Meta AI ให้เองตามบัญชีที่ล็อกอิน กดยอมรับ Rights to use this image และสลับ Omni 1.2 Flash อัตโนมัติ ส่วน Meta AI ต่อ 2 ช่วง (7.5+7.5 วิ) เป็น 15 วิ พร้อมเมนูคลังตั้งต้น พรีเซนเตอร์ สไตล์ และลายน้ำ",
  },
  {
    id: "multi-platform-ai-label",
    badge: "6+ ช่องทาง · ป้าย AI ครบ",
    title: "โพสต์ครบ 6+ ช่องทาง พร้อมป้าย AI (รวมโพสต์รูป Facebook)",
    description:
      "โพสต์ลง Facebook Page/Profile (ติดป้าย “สร้างโดย AI” ได้แม้โพสต์รูปโดยไม่แก้ไฟล์ต้นฉบับ), TikTok Studio (ตั้ง “Only you” เทสต์ก่อน + ปักตะกร้า), Instagram Reels, YouTube Shorts, Threads (Cloudflare R2) และ Shopee Video ผ่านมือถือ USB / Wi-Fi 5 ขั้น",
  },
  {
    id: "self-heal-queue",
    badge: "Watchdog 10 วิ · กู้คืนคิว",
    title: "คิวงานดูแลตัวเอง กู้คืนงานอัตโนมัติ และคลังสื่อแยกช่องทาง",
    description:
      "คิวงานเริ่มเองและมีตัวเฝ้าดูเช็กทุก 10 วินาที ปิดโปรแกรมระหว่างสร้างคลิปเปิดใหม่แล้วงานกลับเข้าคิวทำต่อเองโดยไม่โพสต์ซ้ำ พร้อมปุ่มแก้ปัญหาภาษาไทยบนการ์ดงานล้มเหลว คลังสื่อแยกสถานะรายเพจ และถังขยะ storage\\trash เก็บไฟล์ 3 รอบ",
  },
  {
    id: "license-support",
    badge: "ย้ายเครื่องเอง · Signed Update",
    title: "ย้าย License เอง 2 ครั้ง/30 วัน · อัปเดตมีลายเซ็น · ตรวจเครื่อง .zip",
    description:
      "ปุ่ม “ถอด License / ย้ายเครื่อง” ย้ายคีย์ด้วยตัวเองได้ทันที ไฟล์อัปเดตตรวจลายเซ็นดิจิทัล + SHA-256 และตัวติดตั้งปิดโปรแกรมเดิมให้ไม่ค้าง พร้อมระบบตรวจเครื่อง 5 รายการและดาวน์โหลด .zip ที่ตัดคีย์/โทเคนออกแล้วส่งทีมงาน LINE @845lmspf",
  },
];

export const PLATFORM_SPECS: PlatformSpec[] = [
  {
    id: "fb-page-video",
    name: "Facebook Page / Profile (คลิป)",
    publishMethod: "อัตโนมัติ (จำเพจล่าสุด + สลับเพจครบ)",
    productLink: "วางในคอมเมนต์แรก · ป้าย Made with AI",
    safetyControl: "โควต้าต่อวัน · ช่วงเวลาโพสต์ · Cooldown",
  },
  {
    id: "fb-page-photo",
    name: "Facebook Page (โพสต์รูป) NEW",
    publishMethod: "อัตโนมัติ (ฝัง AI info ในไฟล์สำเนา)",
    productLink: "คอมเมนต์แรก · ป้าย สร้างโดย AI (AI info)",
    safetyControl: "รูปต้นฉบับในเครื่องไม่ถูกแก้ไข",
  },
  {
    id: "tiktok-studio",
    name: "TikTok Studio",
    publishMethod: "โพสต์ทันที หรือตั้งเวลา 20 นาที – 10 วัน",
    productLink: "ปักตะกร้า TikTok Shop · ป้าย AI-generated content",
    safetyControl: "ตั้ง “Only you” เทสต์คลิปและตะกร้าก่อนปล่อย",
  },
  {
    id: "instagram-reels",
    name: "Instagram Reels",
    publishMethod: "อัตโนมัติ (Instagram User ID + Token)",
    productLink: "คอมเมนต์แรก · ป้าย AI-generated / Made with AI",
    safetyControl: "แถบแจ้งเตือนสีส้มทันทีเมื่อข้อมูลเชื่อมต่อไม่ครบ",
  },
  {
    id: "youtube-shorts",
    name: "YouTube Shorts",
    publishMethod: "อัตโนมัติ (OAuth Client + Refresh Token)",
    productLink: "ในคำอธิบายคลิป · ป้าย เนื้อหาสังเคราะห์",
    safetyControl: "เลือก Private / Unlisted / Public ได้จากตั้งค่า",
  },
  {
    id: "threads",
    name: "Threads",
    publishMethod: "อัตโนมัติ (Threads Token + Cloudflare R2)",
    productLink: "คอมเมนต์แรก · ป้าย Made with AI",
    safetyControl: "ใช้ Cloudflare R2 พักไฟล์วิดีโอชั่วคราวระหว่างอัปโหลด",
  },
  {
    id: "shopee-video",
    name: "Shopee Video (มือถือ Android)",
    publishMethod: "ตัวช่วยเชื่อมมือถือ 5 ขั้น (สาย USB & Wi-Fi ADB)",
    productLink: "ผูกสินค้า Shopee Affiliate ตอนส่งผ่านมือถือ",
    safetyControl: "เช็กสถานะ 5 ขั้นอัตโนมัติทุก 5 วินาที",
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "monthly",
    name: "1 เดือน",
    subtitle: "เริ่มต้นใช้งานคล่องตัว จ่ายผ่าน QR พร้อมเพย์ในโปรแกรม",
    priceText: "฿290",
    periodLabel: "บาท / 30 วัน · 1 คีย์ 1 เครื่อง",
    featured: false,
    ctaLabel: "ดาวน์โหลดแล้วสมัครในโปรแกรม",
    highlights: [
      "ใช้ได้ครบทุกฟีเจอร์ใน ZenFlowAI (v1.7.34)",
      "สรุปผลรายวันเข้า Telegram / Discord",
      "อัปเดตเวอร์ชันใหม่มีลายเซ็นดิจิทัลฟรี",
      "ย้ายเครื่องด้วยตัวเองได้ 2 ครั้ง / 30 วัน",
    ],
  },
  {
    id: "quarterly",
    name: "3 เดือน",
    subtitle: "ประหยัดกว่า 480 บาทเมื่อเทียบกับแพ็กเกจ 1 เดือน",
    priceText: "฿390",
    periodLabel: "บาท / 90 วัน · 1 คีย์ 1 เครื่อง",
    featured: false,
    ctaLabel: "ดาวน์โหลดแล้วสมัครในโปรแกรม",
    highlights: [
      "ใช้ได้ครบทุกฟีเจอร์ใน ZenFlowAI (v1.7.34)",
      "ประหยัด 480 บาท เทียบแพ็กเกจ 1 เดือน",
      "สรุปผลรายวันเข้า Telegram / Discord",
      "ย้ายเครื่องด้วยตัวเองได้ 2 ครั้ง / 30 วัน",
    ],
  },
  {
    id: "half-year",
    name: "6 เดือน",
    subtitle: "ประหยัดกว่า 850 บาทเมื่อเทียบกับแพ็กเกจ 1 เดือน",
    priceText: "฿890",
    periodLabel: "บาท / 180 วัน · 1 คีย์ 1 เครื่อง",
    featured: false,
    ctaLabel: "ดาวน์โหลดแล้วสมัครในโปรแกรม",
    highlights: [
      "ใช้ได้ครบทุกฟีเจอร์ใน ZenFlowAI (v1.7.34)",
      "ประหยัด 850 บาท เทียบแพ็กเกจ 1 เดือน",
      "ได้อัปเดตฟรีตลอดอายุแพ็กเกจ",
      "ย้ายเครื่องด้วยตัวเองได้ 2 ครั้ง / 30 วัน",
    ],
  },
  {
    id: "lifetime",
    name: "ขายขาด (Lifetime)",
    subtitle: "จ่ายครั้งเดียวจบ ใช้ได้ตลอด พร้อมอัปเดตฟรีทุกเวอร์ชัน",
    priceText: "฿1,490",
    periodLabel: "บาท ครั้งเดียว · 1 คีย์ 1 เครื่อง",
    featured: true,
    ctaLabel: "เลือกแพ็กเกจคุ้มสุด",
    highlights: [
      "จ่ายครั้งเดียว ใช้ได้ตลอดไม่มีรายเดือน",
      "ได้อัปเดตฟรีทุกเวอร์ชันในอนาคต",
      "สรุปผลรายวันเข้า Telegram / Discord",
      "ย้ายเครื่องด้วยตัวเองได้ 2 ครั้ง / 30 วัน",
    ],
  },
];

export const GUIDE_STEPS: GuideStep[] = [
  {
    id: "step-1",
    tabLabel: "STEP 1 · สินค้า",
    heading: "เลือกสินค้าจาก Shopee, TikTok Shop Showcase หรือกรอกเอง",
    summary:
      "กดปุ่มส้ม + สร้างงานใหม่ แล้ววางลิงก์สินค้า Shopee, เลือกจากหน้า “สินค้า Shopee” / “สินค้า TikTok” (Showcase) หรือกรอกข้อมูลและอัปโหลดรูปเอง สำหรับงานชุดกดเลือกหลายรายการแล้วตั้งเวลาโพสต์ภาษาไทยได้สูงสุด 200 งานต่อครั้ง",
    checklist: [
      "ดึงข้อมูลสินค้า Shopee ไวขึ้นด้วย Shopee Open API (ไม่ใส่ก็ดึงผ่านเบราว์เซอร์ได้)",
      "หน้าค้นหาสินค้า Shopee แสดงตัวเลข “ดึงมาแล้ว X · แสดง Y” กรองค่าคอมและซ่อนสินค้าที่สร้างแล้วใน 7 วัน",
      "สินค้า TikTok Shop ดึงจาก Showcase ใน Creator Center หรือเพิ่ม Product ID เองเพื่อปักตะกร้าใน TikTok Studio",
    ],
  },
  {
    id: "step-2",
    tabLabel: "STEP 2 · ผลลัพธ์ที่ต้องการ",
    heading: "เลือกว่าจะได้วิดีโอ Reels, รูปโฆษณา หรือใช้คลิป/รูปของคุณเอง",
    summary:
      "เลือกรูปแบบผลลัพธ์ ตัวสร้างวิดีโอ (Google Flow หรือ Meta AI ซึ่งสลับให้เองหากล็อกอินไว้ตัวเดียว) และวิธีโพสต์ “ตรวจและอนุมัติก่อนโพสต์” หรือโพสต์อัตโนมัติ พร้อมพรีเซ็ตการสร้างงาน",
    checklist: [
      "วิดีโอ Reels: 9:16 ยาว 15 วินาที (Google Flow Omni 1.2 Flash หรือ Meta AI ต่อ 2×7.5 วิเป็น 15 วิ ให้อัตโนมัติ)",
      "รูปโฆษณา: ภาพแนวตั้ง 9:16 ด้วย ChatGPT (เว็บ/คีย์ OpenAI) หรือ Muse Image พร้อมทำปกคลิป Reels",
      "ใช้คลิป / รูปของฉัน: อัปโหลดหลายไฟล์พร้อมกัน (1 ไฟล์ = 1 งาน) ใส่ลายน้ำให้เองและไม่ติดป้าย AI เป็นค่าเริ่มต้น",
    ],
  },
  {
    id: "step-3",
    tabLabel: "STEP 3 · เนื้อหาและสไตล์ (ไม่บังคับ)",
    heading: "เลือกพรีเซนเตอร์ สไตล์ และลายน้ำ จากเมนู “คลังตั้งต้น”",
    summary:
      "ขั้นนี้ข้ามได้ ระบบจะดึงพรีเซนเตอร์ รูปแบบวิดีโอ โทนการนำเสนอ และลายน้ำเริ่มต้นจากเมนู “คลังตั้งต้น” มาใช้ให้ทันที หรือพิมพ์คำสั่งเพิ่มเติมให้ AI เฉพาะงานนี้ได้",
    checklist: [
      "คลังตั้งต้นแยกหน้าชัดเจน: พรีเซนเตอร์ (มีให้ 2 คน + เพิ่มรูปเอง) · สไตล์ (15 วิ / 4 ซีน) · ลายน้ำ (40 ตัวอักษร)",
      "AI ตัวหลักรองรับ 10 ค่าย อ่านรายชื่อโมเดล Gemini สดจากคีย์ของคุณ (รวม Gemini 4) และสลับคีย์อัตโนมัติ",
      "บทพากย์ปรับให้ไม่พูดคำซ้ำ และเลือกใช้คำว่า “ทาน / ดื่ม” ให้เหมาะกับสินค้าอาหารและเครื่องดื่ม",
    ],
  },
  {
    id: "step-4",
    tabLabel: "STEP 4 · ช่องทางโพสต์และป้าย AI",
    heading: "เลือกช่องทางโพสต์ 6+ แพลตฟอร์ม & ป้าย AI (จำค่าล่าสุดให้เอง)",
    summary:
      "เปิดสวิตช์ช่องทางที่ต้องการสำหรับงานนี้ทั้ง Facebook Page/Profile, TikTok Studio, Instagram Reels, YouTube Shorts, Threads และ Shopee Video ระบบจำช่องทาง เพจ วิธีส่ง Shopee และป้าย AI จากงานล่าสุดให้อัตโนมัติ",
    checklist: [
      "Facebook Page โพสต์ได้ทั้งคลิป (Made with AI) และโพสต์รูป (ฝัง “สร้างโดย AI” ในไฟล์สำเนาโดยไม่แก้รูปต้นฉบับ)",
      "TikTok Studio ใส่ Product ID ปักตะกร้า และตั้งความเป็นส่วนตัว “Only you” เพื่อตรวจคลิปก่อนปล่อยจริงได้",
      "กล่อง ป้าย AI เลือกรายงานได้ 3 แบบ: อัตโนมัติ · ติดป้าย Made with AI · ไม่ติดป้าย AI",
    ],
  },
  {
    id: "step-5",
    tabLabel: "STEP 5 · ตรวจและสร้างงาน",
    heading: "ตรวจสรุปแล้วส่งเข้าคิว — คิวงานเฝ้าดูตัวเองและกู้คืนอัตโนมัติ",
    summary:
      "กด “สร้างงานและส่งเข้าคิว” แล้วติดตามสดได้ที่ ติดตามงาน → คิวงาน (5 แท็บพร้อมตัวเลข) คิวจะเริ่มเองและมีตัวเฝ้าดูเช็กทุก 10 วินาที ปิดโปรแกรมระหว่างสร้างคลิปเปิดใหม่ก็ทำต่อเองโดยไม่โพสต์ซ้ำ",
    checklist: [
      "งานที่ล้มเหลวอยู่ในแท็บ “ต้องแก้ไข” พร้อมคำอธิบายภาษาไทย ปุ่มสลับ Flow ↔ Meta AI และปุ่มเข้าสู่ระบบบัญชีที่หลุด",
      "คลังสื่อแยก 8 แท็บตามช่องทาง และแท็บ Facebook แยกสถานะให้ทีละเพจพร้อมลิงก์ “ดูโพสต์”",
      "แจ้งเตือนและส่งสรุปยอดโพสต์ประจำวันเข้า Telegram / Discord พร้อมไฟล์สำรอง .db และตรวจเครื่องส่ง .zip ทาง LINE @845lmspf",
    ],
  },
];

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: "windows-support",
    question: "ZenFlowAI v1.7.34 ใช้งานบนเครื่องแบบไหน และข้อมูลปลอดภัยแค่ไหน?",
    answer:
      "ZenFlowAI ทำงานบน Windows 10 / 11 (64-bit) ด้วย Google Chrome หรือ Microsoft Edge (หากเปิดไม่ได้ โปรแกรมจะดาวน์โหลดเบราว์เซอร์สำรองให้เอง) แนะนำพื้นที่ว่าง 5 GB ขึ้นไป หน้าโปรแกรมเปิดใช้จากเครื่องของคุณเท่านั้น คีย์ AI โทเคนเพจ และ Secret ถูกเข้ารหัสเก็บไว้ในเครื่อง พร้อมไฟล์อัปเดตที่มีลายเซ็นดิจิทัลและตรวจ SHA-256 ทุกครั้ง",
  },
  {
    id: "multi-key",
    question: "รองรับ AI กี่ค่าย และมีโมเดล Gemini รุ่นใหม่ล่าสุดไหม?",
    answer:
      "รองรับ 10 ค่าย AI ชั้นนำ (Gemini, OpenRouter, DeepSeek, OpenAI, Claude, Typhoon, Qwen, Grok, Cloudflare AI, KIE AI) โดยใส่ API Key ได้หลายบรรทัดเพื่อสลับอัตโนมัติเมื่อคีย์เต็มและสลับค่ายสำรองเมื่อ Error สำหรับ Gemini ระบบจะอ่านรายชื่อโมเดลสดจากคีย์ของคุณโดยตรง (รวม Gemini 4 และ Gemini 3.x Flash)",
  },
  {
    id: "video-and-ai-label",
    question: "Google Flow / Meta AI สร้างคลิปยาวกี่วินาที และโพสต์รูป Facebook ติดป้าย AI ได้ไหม?",
    answer:
      "ทั้งคู่สร้างคลิปแนวตั้ง 9:16 ยาว 15 วินาที: Google Flow จะสลับไป Omni 1.2 Flash และกด “I agree” หน้าต่าง Rights to use this image ให้อัตโนมัติ ส่วน Meta AI จะสร้าง 2 ช่วง (ช่วงละ 7.5 วินาที) แล้วต่อเป็น 15 วินาทีให้เอง ถ้าล็อกอินไว้แค่ตัวเดียวระบบเลือกตัวนั้นให้ทันที นอกจากนี้ตั้งแต่ v1.7.34 โพสต์รูปบน Facebook สามารถฝังข้อมูล “สร้างโดย AI” ในไฟล์สำเนาอัตโนมัติโดยไม่แก้ไขรูปต้นฉบับในเครื่อง",
  },
  {
    id: "channels-and-mobile",
    question: "โพสต์อัตโนมัติได้กี่ช่องทาง และ Shopee Video เชื่อมมือถืออย่างไร?",
    answer:
      "รองรับ Facebook Page (คลิป + รูป), Facebook Profile, TikTok Studio (ตั้งเวลา 20 นาที–10 วัน, ปักตะกร้า TikTok Shop, ตั้ง Only you เทสต์ก่อนได้), Instagram Reels, YouTube Shorts, Threads (พักไฟล์ผ่าน Cloudflare R2) และ Shopee Video ผ่านมือถือ Android ทั้งแบบสาย USB (ตัวช่วย 5 ขั้น ตรวจทุก 5 วิ) และแบบไร้สายผ่าน Wi-Fi (Android 11 ขึ้นไป)",
  },
  {
    id: "license-update",
    question: "ย้ายคีย์ License ไปเครื่องใหม่เองได้ไหม และถ้าเจอปัญหาทำอย่างไร?",
    answer:
      "รุ่น PRO ย้ายเครื่องเองได้ 2 ครั้งต่อ 30 วัน ผ่านปุ่ม “ถอด License / ย้ายเครื่อง” ในเมนู ตั้งค่า → License & เครื่อง (ถ้าเกินสิทธิ์หรือเครื่องเดิมเสียติดต่อ LINE @845lmspf) หากพบปัญหาใด ๆ ไปที่ ตั้งค่า → ตรวจเครื่อง / ช่วยเหลือ เพื่อตรวจ 5 รายการอัตโนมัติ และกด “ดาวน์โหลดไฟล์สำหรับทีมงาน” (.zip ที่ตัดคีย์ โทเคน อีเมล เบอร์โทรออกแล้ว) ส่งมาทาง LINE @845lmspf ได้ทันที",
  },
];
