export const APP_VERSION = "v1.7.140";
export const MANUAL_VERSION = "v1.7.145";
export const INSTALLER_VERSION = "v1.7.146";
export const ANDROID_VERSION = "v0.9.9";
export const ANDROID_VERSION_CODE = 20;
export const ANDROID_APK_SIZE = "11.9 MB";
export const ANDROID_SHA256 =
  "503e3603cc51b28486bbd2053c3dc61a60514f29248a2a56eaae91cf4d0aa999";

export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://zenflowai.reelflow-studio.workers.dev"
).replace(/\/+$/, "");
export const R2_PUBLIC_URL = "https://pub-3ac1f53135e1429db9c3d3a0bd540314.r2.dev";

/** Prefix root-relative public asset paths with Next.js basePath for static export. */
export function assetUrl(rawPath: string): string {
  if (!rawPath) return "";
  if (rawPath.startsWith("http://") || rawPath.startsWith("https://")) return rawPath;
  if (BASE_PATH && (rawPath === BASE_PATH || rawPath.startsWith(`${BASE_PATH}/`))) return rawPath;
  const normalized = rawPath.startsWith("/") ? rawPath : `/${rawPath}`;
  return `${BASE_PATH}${normalized}`;
}

export const DOWNLOAD_URL =
  "https://pub-3ac1f53135e1429db9c3d3a0bd540314.r2.dev/ZenFlowAI_Trial_3Days_v1.7.146.exe";
export const ANDROID_DOWNLOAD_URL =
  "https://pub-3ac1f53135e1429db9c3d3a0bd540314.r2.dev/mobile/ZenFlowAI-0.9.9.apk";

export const MANUAL_PDF_URL = "/ZenFlowAI_User_Manual_TH.pdf";
export const AI_QUOTA_PDF_URL = "/ZenFlowAI_AI_Quota_Estimate_v1.7.140_TH.pdf";
export const DETAILS_PRICING_PDF_URL = "/ZenFlowAI_Details_Pricing_v1.7.140_TH.pdf";
export const SALES_SUMMARY_PDF_URL = "/ZenFlowAI_Sales_Summary_v1.7.140_TH.pdf";
export const SUPPORT_GUIDE_PDF_URL = "/ZenFlowAI_Error_Support_Guide_v1.7.140_TH.pdf";

export const LINE_SUPPORT_URL = "https://line.me/R/ti/p/@845lmspf";
export const FACEBOOK_PAGE_URL = "https://www.facebook.com/ZenFlowAIByTEPYLIX";

// Last moment the ZFA100 code works (Asia/Bangkok UTC+7)
export const PROMO_END_ISO = "2026-12-31T23:59:59+07:00";
export const PROMO_END_LABEL = "ถึง 31 ธ.ค. 2569";
// Lifetime costs 999 THB until this moment and 1,490 THB from 12 January 2027. The shop Worker must switch at the same time.
export const LIFETIME_PROMO_END_ISO = "2027-01-11T23:59:59+07:00";

// Online checkout (Stripe: card + PromptPay). The license Worker opens the payment page,
// issues the key after payment and shows it on its own success page.
export const SHOP_URL = "https://reels-license-api.reelflow-studio.workers.dev";

const ALLOWED_BUY_PLANS = new Set(["1m", "3m", "6m", "life", "m1m", "m3m", "m6m", "mlife"]);

export function buyUrl(plan: string): string {
  const safePlan = ALLOWED_BUY_PLANS.has(plan) ? plan : "life";
  return `${SHOP_URL}/buy?plan=${encodeURIComponent(safePlan)}`;
}

/** Allow only same-page anchors, relative site paths, or HTTPS URLs (blocks javascript:, data:, //). */
export function safeHref(raw: string): string {
  const value = raw.trim();
  if (!value) return "#";
  if (value.startsWith("#")) return value;
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  try {
    const parsed = new URL(value);
    if (parsed.protocol === "https:") return parsed.toString();
  } catch {
    return "#";
  }
  return "#";
}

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
  /** Card heading and one or two plain sentences; title and description hold the full detail. */
  shortTitle: string;
  short: string;
  badge: string;
  title: string;
  description: string;
}

export interface PlatformSpec {
  id: string;
  channel: "facebook" | "tiktok" | "instagram" | "youtube" | "threads" | "shopee";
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
  /** The normal price. Crossed out until LIFETIME_PROMO_END_ISO, then it is the price. */
  originalPriceText?: string;
  promoBadge?: string;
  periodLabel: string;
  featured: boolean;
  ctaLabel: string;
  /** Plan id the shop Worker sells: 1m, 3m, 6m or life. */
  buyPlan: string;
  /** Shown only until LIFETIME_PROMO_END_ISO. */
  promoHighlight?: string;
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

export interface TutorialChapterSpec {
  id: string;
  number: string;
  title: string;
  timeLabel: string;
  startSec: number;
  summary: string;
}

export interface TutorialVideoSpec {
  id: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  videoSrc: string;
  posterSrc: string;
  durationLabel: string;
  resolutionLabel: string;
  chapters: TutorialChapterSpec[];
}

export const SAMPLE_REELS: SampleReelSpec[] = [
  {
    id: "reel-bag-vintage",
    title: "กระเป๋าสะพายไหล่สานสไตล์วินเทจ",
    category: "แฟชั่น & กระเป๋า",
    presenterLabel: "พรีเซนเตอร์หญิง · พากย์ไทย",
    videoSrc: "/showcase/reel-bag-vintage.mp4",
    posterSrc: "/showcase/reel-bag-vintage-poster.jpg",
    durationLabel: "15 วิ · พากย์ไทย",
    summary: "คลิปแนวตั้งพร้อมพรีเซนเตอร์ถือสินค้าจริง เสียงพากย์ไทย และข้อความเปิดคลิป",
  },
  {
    id: "reel-cat-mat",
    title: "พรมปูพื้นรูปแมวน่ารัก ขนฟูนุ่ม",
    category: "ของแต่งบ้าน & สัตว์เลี้ยง",
    presenterLabel: "พรีเซนเตอร์หญิง · พากย์ไทย",
    videoSrc: "/showcase/reel-cat-mat.mp4",
    posterSrc: "/showcase/reel-cat-mat-poster.jpg",
    durationLabel: "15 วิ · พากย์ไทย",
    summary: "โชว์ผิวสัมผัสสินค้าจริงครบ 15 วินาที พร้อมหัวข้อขายจุดเด่น “กันลื่น ซับน้ำได้”",
  },
  {
    id: "reel-poomsoft",
    title: "Poomsoft ทิชชู่เปียกสำหรับเด็ก 80 แผ่น",
    category: "แม่และเด็ก",
    presenterLabel: "พรีเซนเตอร์หญิง · สาธิตใช้จริง",
    videoSrc: "/showcase/reel-poomsoft.mp4",
    posterSrc: "/showcase/reel-poomsoft-poster.jpg",
    durationLabel: "15 วิ · พากย์ไทย",
    summary: "สาธิตเปิดซองหยิบใช้จริงพร้อมเสียงบรรยายไทยและข้อความสรุปจุดขายอ่านง่าย",
  },
  {
    id: "reel-mizumi-sunscreen",
    title: "MizuMi UV Bright Body Serum SPF50+ กันแดดทาผิวกาย",
    category: "สกินแคร์ & กันแดด",
    presenterLabel: "พรีเซนเตอร์หญิง · สาธิตทาจริง",
    videoSrc: "/showcase/reel-mizumi-sunscreen.mp4",
    posterSrc: "/showcase/reel-mizumi-sunscreen-poster.jpg",
    durationLabel: "10 วิ · พากย์ไทย",
    summary: "บีบเนื้อเซรั่มทาบนแขนให้เห็นจริง พากย์จุดขาย “ปกป้องผิวสูงสุดจากรังสี” ตรงตามหน้าสินค้า",
  },
  {
    id: "reel-gianxi-tumbler",
    title: "GIANXI แก้วเก็บความเย็น 1000ml ลายการ์ตูน",
    category: "ของใช้ในบ้าน",
    presenterLabel: "พรีเซนเตอร์หญิง · ถือโชว์สินค้า",
    videoSrc: "/showcase/reel-gianxi-tumbler.mp4",
    posterSrc: "/showcase/reel-gianxi-tumbler-poster.jpg",
    durationLabel: "10 วิ · พากย์ไทย",
    summary: "ลายแมวดำ หูจับ และฝาหลอดตรงกับรูปสินค้า เปิดฝาโชว์ด้านใน พร้อมพากย์ความจุ 1,000 มล.",
  },
];

export const SAMPLE_POSTERS: SamplePosterSpec[] = [
  {
    id: "ad-bag-vintage",
    title: "กระเป๋าสะพายไหล่สานสไตล์วินเทจ",
    category: "แฟชั่น",
    presenterLabel: "นางแบบ + ภาพจุดเด่น",
    imageSrc: "/showcase/ad-bag-vintage.jpg",
    summary: "จัดวางภาพคู่สินค้าจริง พร้อมไอคอนจุดเด่น “น้ำหนักเบา · ทนทาน · จุของได้เยอะ”",
  },
  {
    id: "ad-poomsoft-wipes",
    title: "Poomsoft ทิชชู่เปียก อ่อนโยนต่อผิวลูกน้อย",
    category: "แม่และเด็ก",
    presenterLabel: "นางแบบ + เด็กน้อย",
    imageSrc: "/showcase/ad-poomsoft-wipes.jpg",
    summary: "ภาพโฆษณาคมชัดทั้งตัวอักษรไทย โปรโมชัน 80 แผ่น x 5 แพ็ค และจุดขาย 3 ข้อ",
  },
  {
    id: "ad-cat-cookies",
    title: "คุกกี้หญ้าแมว LOVE PET PROSPER 100g",
    category: "สัตว์เลี้ยง",
    presenterLabel: "นายแบบ + น้องแมว",
    imageSrc: "/showcase/ad-cat-cookies.jpg",
    summary: "ดึงจุดเด่นผลิตภัณฑ์และฉลากตรงบรรจุภัณฑ์ พร้อมไอคอนสรรพคุณและขนาดบรรจุ",
  },
  {
    id: "ad-cat-sticks",
    title: "ขนมหญ้าแมวฟรีซดรายแบบแท่ง 15 ชิ้น",
    category: "สัตว์เลี้ยง",
    presenterLabel: "นางแบบ + น้องแมว",
    imageSrc: "/showcase/ad-cat-sticks.jpg",
    summary: "ภาพแนวตั้งพร้อมวงกลมซูมเนื้อสินค้าและป้ายสรรพคุณอ่านง่ายทันทีในฟีด",
  },
  {
    id: "ad-cat-mat",
    title: "พรมปูพื้นรูปแมวน่ารัก ขนฟูนุ่ม",
    category: "ของแต่งบ้าน",
    presenterLabel: "นางแบบ + ซูมเนื้อผ้า",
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
  {
    id: "ad-tumbler-cartoon",
    title: "แก้วเก็บอุณหภูมิ ลายการ์ตูนน่ารัก 600ml",
    category: "ของใช้",
    presenterLabel: "นางแบบ + ภาพเจาะจุดเด่น",
    imageSrc: "/showcase/ad-tumbler-cartoon.jpg",
    summary: "ชูจุดขายสแตนเลส 316 เก็บความเย็นยาวนาน ขนาด 600ml และวงกลมซูมฝาดื่ม 2 แบบครบในภาพเดียว",
  },
  {
    id: "ad-vaseline-gluta",
    title: "Vaseline Gluta-Hya Dewy Radiance 300ml",
    category: "สกินแคร์",
    presenterLabel: "นางแบบ + สินค้าจริง",
    imageSrc: "/showcase/ad-vaseline-gluta.jpg",
    summary: "เน้นจุดเด่นเซรั่มแตกตัวเป็นน้ำ ผสานกลูต้าโกลว์และไฮยาลูรอน พร้อมแถบคุณสมบัติ 3 ข้อ",
  },
  {
    id: "ad-mizumi-uv",
    title: "MizuMi UV Bright Body Serum SPF50+ PA++++",
    category: "กันแดด & ผิวกาย",
    presenterLabel: "นางแบบถือสินค้า + จุดเด่น",
    imageSrc: "/showcase/ad-mizumi-uv.jpg",
    summary: "ภาพโฆษณาโทนสดใสโชว์เนื้อเซรั่มบนผิว ป้าย SPF50+ PA++++ และขนาดบรรจุ 180ml ชัดเจน",
  },
  {
    id: "ad-pet-repellent",
    title: "ผลิตภัณฑ์ไล่สุนัขขับถ่าย นาน 70 วัน",
    category: "สัตว์เลี้ยง & บ้าน",
    presenterLabel: "นางแบบ + ภาพประกอบปัญหา",
    imageSrc: "/showcase/ad-pet-repellent.jpg",
    summary: "สื่อสารจุดขายชัดเจนทั้งหน้าบ้าน-สวน ระยะเวลาใช้งาน 70 วัน และป้ายจุดเด่น 3 ข้อด้านล่าง",
  },
  {
    id: "ad-crispy-pork-chili",
    title: "น้ำพริกกากหมู แม่มดน้อย สูตรโฮมเมด 110g",
    category: "อาหาร & ของกิน",
    presenterLabel: "สินค้าล้วน + โลโก้ร้าน",
    imageSrc: "/showcase/ad-crispy-pork-chili.jpg",
    summary: "ตัวอย่างโหมดสินค้าล้วนไม่ใช้พรีเซนเตอร์ โชว์ซองสินค้า ถ้วยเสิร์ฟ ปริมาณ 110 กรัม และจุดเด่น 3 ข้อ",
  },
  {
    id: "ad-led-lamp",
    title: "โคมไฟตั้งโต๊ะ LED แสงอบอุ่น ฐานไม้จีบ",
    category: "ของแต่งบ้าน",
    presenterLabel: "นายแบบ + ภาพมุมห้อง 3 แบบ",
    imageSrc: "/showcase/ad-led-lamp.jpg",
    summary: "โฆษณา 9:16 พร้อมพรีเซนเตอร์ชาย ไอคอนจุดเด่น 4 ข้อ และภาพตัวอย่างจัดวาง 3 ห้อง (ห้องนอน · ห้องทำงาน · ห้องนั่งเล่น)",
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
    label: "ค่าย AI คิดบท",
    detail: "สลับคีย์และค่ายสำรองให้อัตโนมัติ",
  },
  {
    value: "10–30 วิ",
    label: "คลิป Reels แนวตั้ง",
    detail: "Google Flow 10/15 วิ · Meta AI 10/15/20/30 วิ",
  },
  {
    value: "2",
    label: "แหล่งดึงสินค้า",
    detail: "Shopee Affiliate & TikTok Shop",
  },
  {
    value: "200",
    label: "สร้างงานพร้อมกัน",
    detail: "ตั้งเวลาโพสต์ล่วงหน้าอัตโนมัติ",
  },
];

export const JOB_MODES: JobModeSpec[] = [
  {
    id: "reels",
    title: "วิดีโอ Reels (9:16)",
    badge: "ยอดนิยม",
    description:
      "สร้างคลิปสั้นแนวตั้ง 10 / 15 วิ (Google Flow) หรือเลือก 10 / 15 / 20 / 30 วิ (Meta AI) พร้อมเสียงพากย์ไทยหรือปิดเสียงพูดใช้เพลง BGM ล้วน และรูปปกคลิป",
    bullets: [
      "เลือกสร้างด้วย Google Flow หรือ Meta AI (สลับบัญชีสำรองทันทีเมื่อเครดิตไม่พอ)",
      "เลือกสไตล์บทพูดของตัวเองหรือโหมด “สินค้าล้วน (ไม่ใช้พรีเซนเตอร์)” ได้ครบ",
      "ได้ทั้งคลิปแนวตั้งและภาพปกคลิปพร้อมโพสต์ทันที",
    ],
  },
  {
    id: "photo",
    title: "รูปภาพโฆษณา AI",
    badge: "โปสเตอร์ขาย",
    description:
      "สร้างรูปโฆษณาแนวตั้งพร้อมป้ายจุดเด่นภาษาไทย และโพสต์ลงเพจติดป้าย “สร้างโดย AI” ให้อัตโนมัติ",
    bullets: [
      "มีพรีเซนเตอร์ให้เลือกหรืออัปโหลดรูปตัวเอง และเลือกแบบโชว์สินค้าล้วนได้",
      "โพสต์รูปลง Facebook พร้อมติดป้าย “สร้างโดย AI” อัตโนมัติโดยไม่แก้รูปต้นฉบับ",
      "คิดแคปชันขายของ ใส่แฮชแท็ก และวางลิงก์ขายในคอมเมนต์แรกให้อัตโนมัติ",
    ],
  },
  {
    id: "all-in-one",
    title: "วิดีโอ + รูปโฆษณา",
    badge: "ครบในงานเดียว",
    description:
      "สร้างทั้งคลิป Reels 10–30 วิ รูปปก และรูปโฆษณาจากสินค้าเดียวในครั้งเดียว ทั้ง Shopee และ TikTok Shop",
    bullets: [
      "เลือกสินค้าได้ทั้งจาก Shopee Affiliate และ TikTok Shop โชว์เคส",
      "เปิดโหมดตรวจคลิปเทียบรูปสินค้าจริงก่อนโพสต์ และตั้งตารางโพสต์รายวันได้",
      "จำช่องทาง เพจ และการตั้งค่าจากงานล่าสุดให้ ไม่ต้องเลือกใหม่ทุกครั้ง",
    ],
  },
  {
    id: "ready-media",
    title: "ใช้คลิป / รูปของฉัน",
    badge: "อัปโหลดสื่อเอง",
    description:
      "มีคลิปรีวิวหรือรูปที่ถ่ายไว้แล้ว อัปโหลดเข้าโปรแกรมได้ทีละหลายไฟล์เพื่อคิดแคปชันและโพสต์ให้อัตโนมัติ",
    bullets: [
      "ใส่ลายน้ำหรือชื่อช่องด้านล่างคลิปให้อัตโนมัติ พร้อมเตือนก่อนสร้างถ้ายังไม่ได้ใส่ลิงก์ Shopee",
      "คลิปที่ถ่ายเองจะไม่ติดป้าย AI เป็นค่าเริ่มต้น และซ่อนช่องพรีเซนเตอร์/Prompt ที่ไม่ได้ใช้ให้อัตโนมัติ",
      "คิดแคปชัน แปลงลิงก์ขาย และตั้งเวลาโพสต์หรือปักตะกร้า TikTok Shop ได้ครบ",
    ],
  },
];

export const AI_PROVIDERS: string[] = [
  "Gemini",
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
    shortTitle: "ดึงสินค้าทีละเยอะ",
    short:
      "ดึงสินค้า Shopee ได้ครั้งละ 1,000 รายการ ข้ามสินค้าที่ทำไปแล้วใน 7 วัน และสร้างงานพร้อมกันได้สูงสุด 200 งาน",
    badge: "Shopee & TikTok · สูงสุด 200 งาน",
    title: "ดึงสินค้า Shopee & TikTok และสร้างงานทีละหลายสิบชิ้น",
    description:
      "ดึงสินค้า Shopee ได้สูงสุดครั้งละ 1,000 รายการ (สะสม 5,000) เลือกเรียง 5 แบบ รู้ว่าชิ้นไหนทำคลิปแล้ว ข้ามสินค้าซ้ำใน 7 วัน และตั้งเวลาสร้างงานแบบชุดได้สูงสุด 200 งานต่อครั้ง",
  },
  {
    id: "ai-script-search",
    shortTitle: "AI เขียนบทและแคปชัน",
    short:
      "ใช้ AI ได้ 10 ค่าย แนะนำ Gemini เพราะมีโควตาฟรี ใส่ได้หลายคีย์ เมื่อคีย์หนึ่งเต็มจะสลับให้เอง",
    badge: "10 ค่าย AI · AI ช่วยหาปุ่ม",
    title: "คิดบทพากย์และแคปชันด้วย AI 10 ค่าย สลับคีย์อัตโนมัติ",
    description:
      "แนะนำ Gemini เพราะมีโควตาฟรี ใส่คีย์ได้หลายบรรทัดเมื่อเต็มสลับให้เอง บันทึก «ชุด Prompt» ไว้ใช้ซ้ำหรือให้ AI ช่วยร่างจากไอเดียสั้นๆ มี AI ช่วยหาปุ่มเมื่อ Flow/Meta/ChatGPT เปลี่ยนหน้าตา และกด Ctrl + K ค้นหาเมนูหรือช่องตั้งค่าได้ทันที",
  },
  {
    id: "video-multipool",
    shortTitle: "คลิป 10–30 วินาที",
    short:
      "เลือกความยาวได้ทีละงาน จะมีเสียงพากย์ไทยหรือใช้เพลงอย่างเดียวก็ได้ และมีโหมดสินค้าล้วนที่ไม่ใช้พรีเซนเตอร์",
    badge: "10–30 วิ · BGM ล้วน · สลับสำรองอัตโนมัติ",
    title: "สร้างคลิป 10–30 วิ เลือกได้ทีละงาน พร้อมเสียงพากย์หรือเพลง BGM",
    description:
      "เลือกความยาวคลิปได้ทั้ง Google Flow (10/15 วิ) และ Meta AI (10/15/20/30 วิ) และปิดเสียงพูด AI ใช้เพลง BGM ล้วนได้ พร้อมจำค่าล่าสุด ปรับแต่งพรีเซนเตอร์ครบชุด + เจนรูป 1 คลิก จัดการรูปสินค้าลบทีละรูป (+ เพิ่มรูป) โหมดสินค้าล้วนไร้คน/มือชี้ ChatGPT/Gemini กดส่งซ้ำอัตโนมัติเมื่อปุ่มค้าง แยกแจ้งเตือนบัญชี Meta AI และสลับบัญชี/Flow สำรองอัตโนมัติ",
  },
  {
    id: "multi-platform-ai-label",
    shortTitle: "โพสต์ตามตารางเวลา",
    short:
      "ตั้งเวลาโพสต์แยกแต่ละช่องทาง ตรวจคลิปเทียบกับสินค้าจริงก่อนโพสต์ และติดป้าย AI ให้",
    badge: "ตารางโพสต์รายวัน · ป้าย AI ครบ",
    title: "ทยอยโพสต์ตามตารางเวลา พร้อมตรวจคลิปเทียบสินค้าจริง",
    description:
      "ตั้งตารางโพสต์รายวันแยกตามช่องทาง Facebook Reels ยืนยันขึ้นเพจจริงก่อนนับ หน้ามือถือโฉมใหม่เสียบ USB เปิด Wi-Fi อัตโนมัติ ช่วยกันโพสต์พร้อมกันหลายเครื่อง ดูจอมือถือ/เว็บสดลื่นไหล มีแอปมือถือ ZenFlowAI ปุ่มโพสต์ Shopee Video บนการ์ดคิวงาน และเมนู «โพสต์คลิป/รูปที่มีแล้ว» ส่งคลิปที่ทำไว้เองเข้าคิวโพสต์ได้ทันที",
  },
  {
    id: "self-heal-queue",
    shortTitle: "คิวงานทำต่อเองได้",
    short:
      "ปิดโปรแกรมแล้วเปิดใหม่ งานเดินต่อโดยไม่โพสต์ซ้ำ พร้อมรายงานยอดดูและยอดขายแยกตามสินค้า",
    badge: "คิวอัตโนมัติ · รายงานยอดขาย",
    title: "คิวงานดูแลตัวเอง พร้อมรายงานยอดขายแยกตามสินค้า",
    description:
      "ปิดโปรแกรมเปิดใหม่กลับมาทำต่อไม่โพสต์ซ้ำ มีป้ายสถานะล็อกอิน Google Flow จริง กล่องหมายเหตุสีส้มบอกความคืบหน้าชัดเจนแยกจากสีแดง และหน้ารายงานยอดขายรวมยอดดูกับออเดอร์ Shopee Affiliate",
  },
  {
    id: "license-support",
    shortTitle: "ช่วยเหลือใน 1 คลิก",
    short:
      "ซื้อ ต่ออายุ และย้ายเครื่องเองได้ ถ้าติดปัญหา กดส่งไฟล์ให้ทีมงานได้จากในโปรแกรม",
    badge: "ซื้อ/ต่ออายุในแอป · ช่วยเหลือ 1 คลิก",
    title: "Setup Wizard 4 ขั้น ซื้อ/ต่ออายุในโปรแกรม และส่งไฟล์ใน 1 คลิก",
    description:
      "ซื้อคีย์หรือต่ออายุเดิมผ่านบัตร/PromptPay ได้ในโปรแกรม เช็กวันหมดอายุและกู้คีย์เข้าอีเมลเองได้ 24 ชม. ที่หน้า /key ย้ายเครื่องได้ 2 ครั้ง/30 วัน และส่งไฟล์ให้ทีมงานใน 1 คลิกแล้วทีมงานได้รับแจ้งทันที (ตัดคีย์ลับออกอัตโนมัติ)",
  },
];

export const PLATFORM_SPECS: PlatformSpec[] = [
  {
    id: "fb-page-video",
    channel: "facebook",
    name: "Facebook Page / Profile (คลิป)",
    publishMethod: "โพสต์อัตโนมัติ + จำเพจล่าสุดให้",
    productLink: "ลิงก์ขายในคอมเมนต์แรก · ป้าย Made with AI",
    safetyControl: "ตั้งโควตาต่อวัน · ช่วงเวลาโพสต์ · เว้นระยะให้เพจปลอดภัย",
  },
  {
    id: "fb-page-photo",
    channel: "facebook",
    name: "Facebook Page (โพสต์รูป)",
    publishMethod: "โพสต์รูปอัตโนมัติพร้อมป้าย AI",
    productLink: "ลิงก์ขายในคอมเมนต์แรก · ป้าย สร้างโดย AI",
    safetyControl: "รูปต้นฉบับในเครื่องไม่ถูกแก้ไข",
  },
  {
    id: "tiktok-studio",
    channel: "tiktok",
    name: "TikTok Studio",
    publishMethod: "โพสต์ทันที หรือตั้งเวลาล่วงหน้า 20 นาที – 10 วัน",
    productLink: "ปักตะกร้า TikTok Shop อัตโนมัติ",
    safetyControl: "ตั้งเห็นเฉพาะฉันเทสต์คลิปและตะกร้าก่อนปล่อยจริงได้",
  },
  {
    id: "instagram-reels",
    channel: "instagram",
    name: "Instagram Reels",
    publishMethod: "โพสต์อัตโนมัติ",
    productLink: "ลิงก์ขายในคอมเมนต์แรก · ป้าย AI-generated",
    safetyControl: "แจ้งเตือนทันทีเมื่อบัญชีเชื่อมต่อไม่ครบ",
  },
  {
    id: "youtube-shorts",
    channel: "youtube",
    name: "YouTube Shorts",
    publishMethod: "อัปโหลดคลิปอัตโนมัติ",
    productLink: "ลิงก์ขายในคำอธิบายคลิป · ป้ายเนื้อหาสังเคราะห์",
    safetyControl: "เลือกตั้งค่าเป็นส่วนตัว / ไม่เป็นสาธารณะ / สาธารณะได้",
  },
  {
    id: "threads",
    channel: "threads",
    name: "Threads",
    publishMethod: "โพสต์อัตโนมัติ",
    productLink: "ลิงก์ขายในคอมเมนต์แรก · ป้าย Made with AI",
    safetyControl: "ตรวจความพร้อมบัญชีอัตโนมัติก่อนโพสต์",
  },
  {
    id: "shopee-video",
    channel: "shopee",
    name: "Shopee Video (มือถือ Android)",
    publishMethod: "หมุนสลับแจกงานเข้ามือถือหลายเครื่องอัตโนมัติผ่าน USB / Wi-Fi / mDNS (รองรับ Dual Messenger)",
    productLink: "ผูกสินค้า Shopee Affiliate + ลิงก์ shp.ee + ตั้งป้าย AI และปิดใช้ซ้ำได้",
    safetyControl: "ดูจอมือถือสด H.264/MJPEG แสดงภาพทันทีไม่ค้าง พร้อมปุ่มทดสอบขั้นตอน (ไม่โพสต์) และปุ่มตรวจเครื่องจุดเดียว",
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "monthly",
    name: "1 เดือน",
    subtitle: "เริ่มต้นใช้งานคล่องตัว จ่ายผ่าน QR พร้อมเพย์หรือบัตร รับคีย์ทันที",
    priceText: "฿290",
    periodLabel: "บาท / 30 วัน · 1 คีย์ 1 เครื่อง",
    featured: false,
    ctaLabel: "ซื้อเลย รับคีย์ทันที",
    buyPlan: "1m",
    highlights: [
      "ใช้ได้ครบทุกฟีเจอร์ใน ZenFlowAI",
      "สรุปผลรายวันเข้า Telegram / Discord",
      "อัปเดตเวอร์ชันใหม่ฟรี",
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
    ctaLabel: "ซื้อเลย รับคีย์ทันที",
    buyPlan: "3m",
    highlights: [
      "ใช้ได้ครบทุกฟีเจอร์ใน ZenFlowAI",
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
    ctaLabel: "ซื้อเลย รับคีย์ทันที",
    buyPlan: "6m",
    highlights: [
      "ใช้ได้ครบทุกฟีเจอร์ใน ZenFlowAI",
      "ประหยัด 850 บาท เทียบแพ็กเกจ 1 เดือน",
      "ได้อัปเดตฟรีตลอดอายุแพ็กเกจ",
      "ย้ายเครื่องด้วยตัวเองได้ 2 ครั้ง / 30 วัน",
    ],
  },
  {
    id: "lifetime",
    name: "ขายขาด (Lifetime)",
    subtitle: "จ่ายครั้งเดียวจบ ใช้ได้ตลอดชีพ พร้อมอัปเดตฟรีทุกเวอร์ชัน",
    priceText: "฿999",
    originalPriceText: "฿1,490",
    promoBadge: "ลด 33% · ประหยัด ฿491 · ถึง 11 ม.ค. 70",
    periodLabel: "บาท ครั้งเดียว · ไม่มีรายเดือนอีกต่อไป · 1 คีย์ 1 เครื่อง",
    featured: true,
    ctaLabel: "รับโปร ฿999 ตอนนี้",
    buyPlan: "life",
    promoHighlight: "โปร ฿999 จากปกติ ฿1,490 (ประหยัด ฿491 · ถึง 11 ม.ค. 2570)",
    highlights: [
      "จ่ายครั้งเดียว ใช้ได้ตลอดไม่มีรายเดือน",
      "ได้อัปเดตฟรีทุกเวอร์ชันในอนาคต",
      "สรุปผลรายวันเข้า Telegram / Discord",
      "ย้ายเครื่องด้วยตัวเองได้ 2 ครั้ง / 30 วัน",
    ],
  },
];

export const MOBILE_PRICING_TIERS: PricingTier[] = [
  {
    id: "mobile-monthly",
    name: "1 เดือน (Android)",
    subtitle: "เริ่มต้นใช้งานบนมือถือ Android จ่ายผ่าน QR พร้อมเพย์หรือบัตร รับคีย์ทันที",
    priceText: "฿290",
    periodLabel: "บาท / 30 วัน · 1 คีย์ 1 เครื่อง Android",
    featured: false,
    ctaLabel: "ซื้อคีย์มือถือ รับคีย์ทันที",
    buyPlan: "m1m",
    highlights: [
      "สร้างคลิป Reels (Google Flow / Meta AI 10–30 วิ) และรูปโฆษณา 9:16 บนมือถือ",
      "ตัดต่อใส่เพลง BGM ข้อความหัวข้อ และผูกสินค้า Shopee / TikTok Shop",
      "อัปเดตเวอร์ชันใหม่ในแอปฟรี",
      "คีย์มือถือแยกจากคีย์คอมพิวเตอร์ Windows",
    ],
  },
  {
    id: "mobile-quarterly",
    name: "3 เดือน (Android)",
    subtitle: "ประหยัดกว่า 480 บาทเมื่อเทียบกับแพ็กเกจ 1 เดือน",
    priceText: "฿390",
    periodLabel: "บาท / 90 วัน · 1 คีย์ 1 เครื่อง Android",
    featured: false,
    ctaLabel: "ซื้อคีย์มือถือ รับคีย์ทันที",
    buyPlan: "m3m",
    highlights: [
      "ใช้ได้ครบทุกฟีเจอร์ในแอปมือถือ ZenFlowAI",
      "ประหยัด 480 บาท เทียบแพ็กเกจ 1 เดือน",
      "อัปเดตเวอร์ชันใหม่ในแอปฟรี",
      "คีย์มือถือแยกจากคีย์คอมพิวเตอร์ Windows",
    ],
  },
  {
    id: "mobile-half-year",
    name: "6 เดือน (Android)",
    subtitle: "ประหยัดกว่า 850 บาทเมื่อเทียบกับแพ็กเกจ 1 เดือน",
    priceText: "฿890",
    periodLabel: "บาท / 180 วัน · 1 คีย์ 1 เครื่อง Android",
    featured: false,
    ctaLabel: "ซื้อคีย์มือถือ รับคีย์ทันที",
    buyPlan: "m6m",
    highlights: [
      "ใช้ได้ครบทุกฟีเจอร์ในแอปมือถือ ZenFlowAI",
      "ประหยัด 850 บาท เทียบแพ็กเกจ 1 เดือน",
      "ได้อัปเดตฟรีตลอดอายุแพ็กเกจ",
      "คีย์มือถือแยกจากคีย์คอมพิวเตอร์ Windows",
    ],
  },
  {
    id: "mobile-lifetime",
    name: "ขายขาด (Android ตลอดชีพ)",
    subtitle: "จ่ายครั้งเดียวจบ ใช้บนมือถือ Android ได้ตลอดชีพ พร้อมอัปเดตฟรีทุกเวอร์ชัน",
    priceText: "฿999",
    originalPriceText: "฿1,490",
    promoBadge: "ลด 33% · ประหยัด ฿491 · ถึง 11 ม.ค. 70",
    periodLabel: "บาท ครั้งเดียว · ไม่มีรายเดือนอีกต่อไป · 1 คีย์ 1 เครื่อง Android",
    featured: true,
    ctaLabel: "รับโปร ฿999 ตอนนี้",
    buyPlan: "mlife",
    promoHighlight: "โปร ฿999 จากปกติ ฿1,490 (ประหยัด ฿491 · ถึง 11 ม.ค. 2570)",
    highlights: [
      "จ่ายครั้งเดียว ใช้ได้ตลอดไม่มีรายเดือน",
      "ได้อัปเดตฟรีทุกเวอร์ชันในแอป Android",
      "คีย์มือถือแยกจากคีย์คอมพิวเตอร์ Windows",
    ],
  },
];

export const GUIDE_STEPS: GuideStep[] = [
  {
    id: "step-1",
    tabLabel: "ขั้นที่ 1 · เลือกสินค้า",
    heading: "เลือกสินค้าจาก Shopee, TikTok Shop หรือกรอกข้อมูลเอง",
    summary:
      "กดปุ่มส้ม + สร้างงานใหม่ แล้ววางลิงก์สินค้า Shopee เลือกจากหน้าสินค้าที่บันทึกไว้ ดึงจาก TikTok Shop โชว์เคส หรือกรอกเอง และทำเป็นชุดพร้อมกันได้สูงสุด 200 งาน",
    checklist: [
      "ค้นหาสินค้า Shopee กรองค่าคอมขั้นต่ำ ซ่อนสินค้าซ้ำ 7 วัน และเลือก 1 รายการใส่ลงฟอร์มงานเดี่ยวได้ทันที",
      "ดึงสินค้า TikTok Shop เพื่อปักตะกร้าให้อัตโนมัติตอนโพสต์ลง TikTok",
      "ใส่ข้อมูลสินค้าเพิ่มเติมได้เพื่อให้ AI เขียนบทขายของตรงจุดมากขึ้น",
    ],
  },
  {
    id: "step-2",
    tabLabel: "ขั้นที่ 2 · เลือกผลลัพธ์",
    heading: "เลือกว่าจะได้คลิป Reels, รูปโฆษณา หรือใช้คลิปของคุณเอง",
    summary:
      "เลือกสร้างคลิป 10–30 วินาที รูปโฆษณา 9:16 หรือทำทั้งคู่พร้อมกัน พร้อมเลือกว่าจะตรวจดูตัวอย่างเทียบสินค้าจริงก่อนโพสต์หรือให้โพสต์อัตโนมัติทันที",
    checklist: [
      "วิดีโอ Reels: Google Flow 10 / 15 วินาที หรือเลือก Meta AI 10 / 15 / 20 / 30 วินาที พร้อมเสียงพากย์ไทยหรือเพลง BGM ล้วน และรูปปก",
      "รูปโฆษณา: โปสเตอร์แนวตั้ง 9:16 พร้อมป้ายจุดขายภาษาไทย",
      "ใช้คลิป / รูปของฉัน: อัปโหลดสื่อที่ถ่ายไว้เอง เตือนเมื่อยังไม่มีลิงก์ Shopee และซ่อนช่องพรีเซนเตอร์ที่ไม่ได้ใช้",
    ],
  },
  {
    id: "step-3",
    tabLabel: "ขั้นที่ 3 · สไตล์ บทพูด & สินค้าล้วน",
    heading: "เลือกพรีเซนเตอร์ สไตล์บทพูด หรือโหมดสินค้าล้วน (ข้ามได้)",
    summary:
      "ดึงพรีเซนเตอร์ สไตล์วิดีโอ บทพูด และลายน้ำจาก “คลังตั้งต้น” อัตโนมัติ หรือกด “ไม่ใช้พรีเซนเตอร์ (สินค้าล้วน)” เพื่อโชว์สินค้า 100%",
    checklist: [
      "เลือกสไตล์บทพูดไทยที่สร้างไว้ในคลังตั้งต้น (สูงสุด 20 สไตล์) หรือเพิ่มพรีเซนเตอร์เอง",
      "โหมด “ไม่ใช้พรีเซนเตอร์ (สินค้าล้วน)” ล็อกไม่ให้มีนางแบบปรากฏในคลิปทั้ง Flow และ Meta AI",
      "รองรับ AI คิดบท 10 ค่าย แนะนำ Gemini เพราะมีโควตาฟรีและสลับคีย์ให้อัตโนมัติ",
    ],
  },
  {
    id: "step-4",
    tabLabel: "ขั้นที่ 4 · ช่องทางและป้าย AI",
    heading: "เลือกช่องทางที่ต้องการโพสต์ (ระบบจำค่าจากงานล่าสุดให้)",
    summary:
      "เปิดสวิตช์ช่องทางที่ต้องการโพสต์ทั้ง Facebook, TikTok, Instagram, YouTube Shorts, Threads และ Shopee Video ระบบจำช่องทางและเพจจากงานล่าสุดไว้ให้",
    checklist: [
      "Facebook โพสต์ได้ทั้งคลิปและรูปภาพ พร้อมติดป้าย “สร้างโดย AI” อัตโนมัติ",
      "TikTok ตั้งค่าให้เห็นเฉพาะฉันไว้ตรวจงานและตะกร้าก่อนปล่อยสาธารณะได้",
      "เลือกการติดป้าย AI แยกแต่ละงานได้ 3 แบบ (อัตโนมัติ / ติดป้าย / ไม่ติดป้าย)",
    ],
  },
  {
    id: "step-5",
    tabLabel: "ขั้นที่ 5 · สร้างและติดตามคิว",
    heading: "กดส่งเข้าคิว — ระบบสร้างและโพสต์ให้จนจบอัตโนมัติ",
    summary:
      "ตรวจสอบสรุปงานแล้วกด “สร้างงานและส่งเข้าคิว” จากนั้นดูความคืบหน้าสดในหน้าคิวงาน ปิดโปรแกรมแล้วเปิดใหม่ระบบก็กลับมาทำงานต่อให้เองโดยไม่โพสต์ซ้ำ",
    checklist: [
      "เปิดโหมดตรวจงานเพื่อเทียบวิดีโอกับรูปสินค้าจริง ตั้งจุดตัด IN/OUT และเลือกเฟรมปกได้",
      "เปิด “ตารางโพสต์รายวัน” ให้คลิปทยอยลงตามรอบเวลา (ถ้าปิดคอมจะเลื่อนรอบให้อัตโนมัติ)",
      "ดูรายงานยอดดู ออเดอร์ ค่าคอม Shopee และส่งสรุปรายวันเข้า Telegram / Discord ได้",
    ],
  },
];

export const TUTORIAL_VIDEOS: TutorialVideoSpec[] = [
  {
    id: "beginner-v1.7.140",
    tabLabel: "สำหรับมือใหม่เริ่มใช้ (04:02 · v1.7.140)",
    title: "คู่มือเริ่มต้นฉบับมือใหม่: เปิดโปรแกรมจนโพสต์คลิปแรกใน 5 บท",
    subtitle:
      "วิดีโอสอนสำหรับผู้ใช้งานใหม่โดยเฉพาะ (v1.7.140): สอนทีละขั้นแบบเข้าใจง่าย ตั้งแต่กดรับสิทธิ์ทดลองฟรี 3 วัน, เช็ก Setup Wizard ให้ขึ้นสีเขียว, ใส่ Gemini Key ฟรี, สร้างคลิปแรกแบบจับมือทำ (Auto Prompt Sets + เลือกโมเดล Google Flow + ฟังเพลง BGM + Creative Studio ครบจบในเครื่องไม่มีลายน้ำ), เช็กคิว & ตอบคอมเมนต์ AI ไปจนถึงกด Ctrl+. (รองรับแป้นไทยไม่ชน Downloads) เรียกผู้ช่วย AI v2 เมื่อติดปัญหา",
    videoSrc: `${R2_PUBLIC_URL}/showcase/beginner-v1.7.140.mp4`,
    posterSrc: "/showcase/beginner-v1.7.140-poster.jpg",
    durationLabel: "04:02 นาที · 5 บท",
    resolutionLabel: "Full HD 1080p",
    chapters: [
      {
        id: "beg-1",
        number: "01",
        title: "เปิดโปรแกรมครั้งแรก และรู้จักหน้าแรก (v1.7.140)",
        timeLabel: "00:00",
        startSec: 0.0,
        summary: "รับสิทธิ์ทดลองฟรี 3 วัน หรือใส่ License Key พร้อมดู 3 ปุ่มหลัก และ ZenFlow Creative Studio ไม่มีลายน้ำ",
      },
      {
        id: "beg-2",
        number: "02",
        title: "ตั้งค่าความพร้อม และเชื่อมบัญชีหลัก",
        timeLabel: "01:00",
        startSec: 60.1,
        summary: "ทำตาม Setup Wizard ให้ขึ้นสีเขียว ใส่ Gemini Key ฟรี และเชื่อม Shopee / เพจ Facebook",
      },
      {
        id: "beg-3",
        number: "03",
        title: "สร้างคลิปแรกแบบจับมือทำ (Flow Model + BGM)",
        timeLabel: "01:41",
        startSec: 100.86,
        summary: "วางลิงก์ Shopee เลือกรูป ตั้งค่า Reels 9:16 + Flow (Omni 1.2 / Veo 3.1) ฟังตัวอย่าง BGM แล้วส่งคิว",
      },
      {
        id: "beg-4",
        number: "04",
        title: "ดูผลในคิวงาน และตอบคอมเมนต์ AI",
        timeLabel: "02:34",
        startSec: 153.75,
        summary: "ดูสถานะคิวแบบสด ตรวจคลิปก่อนโพสต์ และสแกนตอบคอมเมนต์ขอพิกัด FB Reels อัตโนมัติ",
      },
      {
        id: "beg-5",
        number: "05",
        title: "ตัวช่วยชีวิตมือใหม่ Ctrl+. และตรวจเครื่อง",
        timeLabel: "03:15",
        startSec: 194.9,
        summary: "กด Ctrl+. (รองรับแป้นไทย) ถามผู้ช่วย AI v2 ตรวจคำเคลม/จอมือถือสด หรือกดตรวจเครื่อง 6 จุด",
      },
    ],
  },
  {
    id: "live-demo-v1.7.140",
    tabLabel: "ทดสอบโพสต์จริงตั้งแต่ต้น (06:01 · v1.7.140)",
    title: "ทดสอบสร้างงานใหม่ & โพสต์จริง Facebook Reels + Shopee Video",
    subtitle:
      "สาธิตจริงฉบับอัปเดต v1.7.140 ตั้งแต่กดสร้างงานใหม่ วางลิงก์ Shopee (Auto Prompt Sets เลือกแนวอัตโนมัติ + ตรวจกฎแพลตฟอร์ม Policy Check ก่อนโพสต์) เลือก Google Flow (ดาวน์โหลดการ์ดคลิปเสร็จเร็วไม่ค้าง) ได้ปกจาก ChatGPT และแคปชันล็อกชื่อสินค้าจริง แล้วโพสต์จริงด้วยคิวโพสต์แยกอิสระ (PostQueueWorker) ขึ้นเพจ Facebook Reels และส่งเข้ามือถือ Samsung SM A207F โพสต์ Shopee Video พร้อมนำคลิปแต่งต่อใน Creative Studio / ZenMix ได้ใน 1 คลิก",
    videoSrc: `${R2_PUBLIC_URL}/showcase/live-demo-v1.7.140.mp4`,
    posterSrc: "/showcase/live-demo-v1.7.140-poster.jpg",
    durationLabel: "06:01 นาที · 18 ขั้นตอน",
    resolutionLabel: "Full HD 1080p",
    chapters: [
      {
        id: "demo-1",
        number: "01",
        title: "ภาพรวม v1.7.140: ลิงก์ Shopee สู่คลิปพร้อมโพสต์ + Policy Check",
        timeLabel: "00:00",
        startSec: 0.0,
        summary: "ลิงก์ Shopee เดียว ตรวจ Policy Check แคปชั่นชื่อสินค้าจริง ลง Facebook Reels และ Shopee Video จริง",
      },
      {
        id: "demo-2",
        number: "02",
        title: "ขั้น 1: วางลิงก์ Shopee & ดึงข้อมูล",
        timeLabel: "00:27",
        startSec: 27.43,
        summary: "เปิดหน้าสร้างงานใหม่ วางลิงก์แล้วกดดึงข้อมูลสินค้าและรูปจริง",
      },
      {
        id: "demo-3",
        number: "03",
        title: "ขั้น 2: วิดีโอ Reels · Google Flow 10 วิ",
        timeLabel: "00:45",
        startSec: 44.9,
        summary: "เลือกคลิปแนวตั้ง 9:16 เครื่องมือ Google Flow ความยาว 10 วินาที",
      },
      {
        id: "demo-4",
        number: "04",
        title: "ขั้น 3: เลือกพรีเซนเตอร์",
        timeLabel: "01:03",
        startSec: 62.77,
        summary: "เลือกนางแบบสาวผมยาวถือสินค้าในคลิป",
      },
      {
        id: "demo-5",
        number: "05",
        title: "ขั้น 4: เปิด Facebook Page + Shopee Video",
        timeLabel: "01:16",
        startSec: 76.45,
        summary: "เลือกเพจ Facebook และโพสต์ Shopee Video ผ่านมือถือ Android",
      },
      {
        id: "demo-6",
        number: "06",
        title: "ขั้น 5: ตั้งเวลาได้ ตรวจสรุป & ส่งเข้าคิว",
        timeLabel: "01:36",
        startSec: 96.16,
        summary: "ปล่อยเวลาว่างให้ทำทันที ตรวจข้อมูลแล้วกดสร้างงานและส่งเข้าคิว",
      },
      {
        id: "demo-7",
        number: "07",
        title: "ขั้น Prompt: คัดรูปสินค้า & AI เขียนบท",
        timeLabel: "02:15",
        startSec: 134.96,
        summary: "ตัดรูปแบนเนอร์ออก ให้ AI เขียน Prompt และแคปชั่นไทย ไม่ถึงนาที",
      },
      {
        id: "demo-8",
        number: "08",
        title: "ดูหน้าจอสด Google Flow",
        timeLabel: "02:35",
        startSec: 154.8,
        summary: "ระบบแนบรูปพรีเซนเตอร์และสินค้า ส่ง Prompt และกดอนุมัติเครดิตในแชต Flow เอง",
      },
      {
        id: "demo-9",
        number: "09",
        title: "ได้คลิป 10 วิ & ปกจาก ChatGPT",
        timeLabel: "02:56",
        startSec: 175.53,
        summary: "Flow สร้างคลิปเสร็จในราว 2 นาทีครึ่ง รวมไฟล์ และให้ ChatGPT ทำปก 9:16",
      },
      {
        id: "demo-10",
        number: "10",
        title: "Facebook Reels โพสต์สำเร็จ",
        timeLabel: "03:18",
        startSec: 198.07,
        summary: "อัปโหลดคลิป ใส่ปก แคปชั่น ป้าย AI ได้ลิงก์โพสต์จริงกลับมาในการ์ดงาน",
      },
      {
        id: "demo-11",
        number: "11",
        title: "ตรวจ Reel จริงบน Facebook",
        timeLabel: "03:38",
        startSec: 217.9,
        summary: "Reel ขึ้นในชื่อเพจ มีแท็กสินค้า ป้ายเนื้อหาที่สร้างโดย AI และขึ้นอันแรกในแท็บ Reels",
      },
      {
        id: "demo-12",
        number: "12",
        title: "Shopee (จอคู่): ส่งเข้ามือถือ & เปิดแอป",
        timeLabel: "03:56",
        startSec: 235.77,
        summary: "ส่งคลิปเข้าเครื่อง Samsung SM A207F เปิดแอป Shopee ไป Live & Video และคลังภาพ",
      },
      {
        id: "demo-13",
        number: "13",
        title: "Shopee: เลือกคลิป & โหลดเข้าแอป",
        timeLabel: "04:13",
        startSec: 253.44,
        summary: "เลือกคลิปล่าสุดจากคลังภาพ กดถัดไป แล้วรอโหลดเข้าหน้าเพิ่มแคปชั่น",
      },
      {
        id: "demo-14",
        number: "14",
        title: "Shopee: พิมพ์แคปชั่นไทย & แฮชแท็ก",
        timeLabel: "04:23",
        startSec: 263.31,
        summary: "พิมพ์ชื่อสินค้า จุดเด่น ลิงก์ และแฮชแท็กให้พอดีกับที่แอปรับได้",
      },
      {
        id: "demo-15",
        number: "15",
        title: "Shopee: วางลิงก์ผูกตะกร้าสินค้า",
        timeLabel: "04:35",
        startSec: 275.25,
        summary: "แท็บ Affiliate → กรอกลิงก์สินค้า เจอสินค้าค่าคอมสูงสุด 15% แล้วกดเพิ่ม",
      },
      {
        id: "demo-16",
        number: "16",
        title: "Shopee: เปิดป้าย AI & กดโพสต์",
        timeLabel: "04:55",
        startSec: 294.68,
        summary: "เปิดสวิตช์ครีเอเตอร์เพิ่มป้ายกำกับ AI กดโพสต์ แล้วแอปอัปโหลดคลิป",
      },
      {
        id: "demo-17",
        number: "17",
        title: "ตรวจโปรไฟล์ Shopee Video",
        timeLabel: "05:11",
        startSec: 311.09,
        summary: "คลิปใหม่ขึ้นอันแรกพร้อมตะกร้า และการ์ดงานขึ้นป้าย Shopee Video โพสต์แล้ว",
      },
      {
        id: "demo-18",
        number: "18",
        title: "สรุป v1.7.140: ครบจบในโปรแกรมเดียว + Creative Studio",
        timeLabel: "05:29",
        startSec: 328.9,
        summary: "Policy Check + คิวโพสต์แยกอิสระ + Creative Studio & ZenMix ส่งโพสต์ FB Reels / Shopee Video และตอบคอมเมนต์ AI",
      },
    ],
  },
  {
    id: "schedule-demo-v1.7.140",
    tabLabel: "ตั้งเวลาโพสต์ล่วงหน้า (03:56 · v1.7.140)",
    title: "สาธิตตั้งเวลาโพสต์ล่วงหน้า: ทำคลิปก่อน แล้วโพสต์เองตรงเวลา",
    subtitle:
      "สาธิตจริงฉบับอัปเดต v1.7.140 สร้างงานตอน 08:03 (รองรับ Policy Check ตรวจและพักงานเสี่ยงก่อนโพสต์ + ส่งเข้าคิวจาก Creative Studio พร้อมลิงก์ Affiliate ใน 1 คลิก) ใส่เวลาโพสต์ 08:30 ในขั้นที่ 5 คลิป Google Flow เสร็จตั้งแต่ 08:06 แล้วรออยู่ในคิวโพสต์แยกอิสระจนถึง 08:30 ระบบโพสต์ลงเพจ Facebook Reels เอง พร้อมรองรับมือถือ Android 17 / One UI 9 เต็มรูปแบบ",
    videoSrc: `${R2_PUBLIC_URL}/showcase/schedule-demo-v1.7.140.mp4`,
    posterSrc: "/showcase/schedule-demo-v1.7.140-poster.jpg",
    durationLabel: "03:56 นาที · 5 ตอน",
    resolutionLabel: "Full HD 1080p",
    chapters: [
      {
        id: "sched-1",
        number: "01",
        title: "ภาพรวม: ตั้งเวลาโพสต์ล่วงหน้า (v1.7.140 + Policy Check)",
        timeLabel: "00:00",
        startSec: 0.0,
        summary: "ทำคลิปหรือส่งจาก Creative Studio ตรวจ Policy Check แยกคิวโพสต์อิสระ และรองรับ Android 17 / One UI 9",
      },
      {
        id: "sched-2",
        number: "02",
        title: "สร้างงานและใส่เวลาโพสต์",
        timeLabel: "00:32",
        startSec: 31.75,
        summary: "ขั้นที่ 1-4 เหมือนเดิม ขั้นที่ 5 ใส่เวลาโพสต์ (ต่างจากเวลาเริ่มทำคลิป)",
      },
      {
        id: "sched-3",
        number: "03",
        title: "ทำคลิปเสร็จก่อน แล้วรอเวลาโพสต์",
        timeLabel: "01:35",
        startSec: 95.05,
        summary: "คลิปพร้อมตั้งแต่ 08:06 โพสต์ทันที เลื่อนเวลา หรือตั้งเวลาหลายงานพร้อมกันได้",
      },
      {
        id: "sched-4",
        number: "04",
        title: "ถึงเวลา ระบบโพสต์เอง",
        timeLabel: "02:35",
        startSec: 154.89,
        summary: "08:30 น. คลิปขึ้นเพจ Facebook Reels อัตโนมัติ",
      },
      {
        id: "sched-5",
        number: "05",
        title: "ตารางโพสต์รายวัน และเมื่อปิดคอม",
        timeLabel: "03:09",
        startSec: 189.01,
        summary: "รอบเวลาประจำวัน และวิธีจัดการงานที่เลยเวลาโพสต์ตอนปิดเครื่อง",
      },
    ],
  },
  {
    id: "full-manual-v1.7.140",
    tabLabel: "คู่มือสอนครบทุกเมนู 9 บท (15:05 · v1.7.140)",
    title: "วิดีโอสอนการใช้งาน ZenFlowAI ฉบับสมบูรณ์ (v1.7.140)",
    subtitle:
      "คู่มือ 9 บทฉบับอัปเดต v1.7.140: เปิดตัว ZenFlow Creative Studio เต็มระบบ (รันบนเครื่อง 100% ไม่มีลายน้ำ + สคริปต์ 18 แนว + Voice Studio 5 ค่าย + ซับไทย 10 ฟอนต์ + ZenMix รีมิกซ์), ระบบกฎแพลตฟอร์ม & Policy Check ก่อนโพสต์, Auto Prompt Sets & 10 Starter Looks, รองรับ Android 17 / One UI 9, อัปเดตโปรแกรมทันที, ผู้ช่วย AI v2 (Ctrl+.), คิวโพสต์แยกอิสระ, วาง Shopee ยกหน้า TSV และสำรอง SQLite พร้อม Rollback",
    videoSrc: `${R2_PUBLIC_URL}/showcase/tutorial-v1.7.140.mp4`,
    posterSrc: "/showcase/tutorial-v1.7.140-poster.jpg",
    durationLabel: "15:05 นาที · 9 บท",
    resolutionLabel: "Full HD 1080p",
    chapters: [
      {
        id: "ch-1",
        number: "01",
        title: "รู้จัก ZenFlowAI v1.7.140 · Creative Studio & Policy Check",
        timeLabel: "00:00",
        startSec: 0.0,
        summary: "หน้าแรก เมนูซ้าย Creative Studio รันบนเครื่องไม่มีลายน้ำ Policy Check และผู้ช่วย AI v2 (Ctrl+.)",
      },
      {
        id: "ch-2",
        number: "02",
        title: "License และตัวช่วยตั้งค่าเริ่มต้น",
        timeLabel: "01:41",
        startSec: 101.44,
        summary: "ทดลอง 3 วัน คีย์ PRO ซื้อ/ต่ออายุในโปรแกรม เช็ก/กู้คีย์ และตัวช่วยตั้งค่า",
      },
      {
        id: "ch-3",
        number: "03",
        title: "เชื่อมต่อบัญชี AI และช่องทางโพสต์",
        timeLabel: "02:36",
        startSec: 156.01,
        summary: "Flow/Meta AI 10/15/20 วิ, สลับเมื่อ Meta AI จำกัดวิดีโอ, มือถือ Android 17 & ดูจอสด",
      },
      {
        id: "ch-4",
        number: "04",
        title: "สร้างงานทีละชิ้น (Auto Prompt Sets + Creative Studio & ZenMix)",
        timeLabel: "04:32",
        startSec: 272.27,
        summary: "ขั้นสินค้า › Auto Prompt Sets & Starter Looks › ฝังกฎ Shopee/TikTok › ส่งคิว หรือแต่งต่อใน Creative Studio / ZenMix",
      },
      {
        id: "ch-5",
        number: "05",
        title: "คลังสินค้า Shopee + Auto Prompt Sets & งานชุด",
        timeLabel: "08:04",
        startSec: 483.79,
        summary: "ดึงสินค้า 1,000 รายการ วางยกหน้า TSV เรียง Hot Score ลบซ้ำ Dedupe Undo 5 ขั้น และตั้งเวลา Batch",
      },
      {
        id: "ch-6",
        number: "06",
        title: "คิวงาน คลังสื่อ โพสต์คลิปที่มีแล้ว และตอบคอมเมนต์ AI",
        timeLabel: "09:07",
        startSec: 546.77,
        summary: "คิวโพสต์แยกอิสระ ปุ่ม Shopee Video คลังสื่อ + ตัดต่อ โพสต์คลิป/รูปที่มีแล้ว และตอบคอมเมนต์ FB Reels อัตโนมัติ",
      },
      {
        id: "ch-7",
        number: "07",
        title: "ช่องทางโพสต์ ตารางโพสต์ และเมื่อปิดคอม",
        timeLabel: "11:28",
        startSec: 688.37,
        summary: "เปิดตารางเวลาประจำวัน (08:00/12:00/18:00/20:30) และเลือกวิธีโพสต์งานที่เลยเวลา",
      },
      {
        id: "ch-8",
        number: "08",
        title: "รายงานยอดขาย สรุปผลโพสต์ อัปเดตทันที & กฎ Policy Check ออนไลน์",
        timeLabel: "12:51",
        startSec: 770.82,
        summary: "เช็กค่าคอม สรุปผลโพสต์ แจ้งเตือน Telegram/Discord อัปเดตกฎ Policy Check ออนไลน์ และสำรอง SQLite พร้อม Rollback",
      },
      {
        id: "ch-9",
        number: "09",
        title: "ตรวจเครื่องและส่งไฟล์ให้ทีมงานเมื่อติดปัญหา",
        timeLabel: "14:04",
        startSec: 843.63,
        summary: "ปุ่มตรวจระบบ ช่องอาการ แนบรูป/วิดีโอ 5 ไฟล์ และส่งข้อมูลทีมงานใน 1 คลิก",
      },
    ],
  },
];

export const TUTORIAL_VIDEO: TutorialVideoSpec = TUTORIAL_VIDEOS[0];

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: "windows-support",
    question: "ZenFlowAI ใช้งานบนคอมพิวเตอร์แบบไหน และข้อมูลปลอดภัยไหม?",
    answer:
      "ใช้งานได้บนคอมพิวเตอร์ Windows 10 และ Windows 11 ที่มี Google Chrome หรือ Microsoft Edge และพื้นที่ว่างแนะนำ 5 GB ขึ้นไป ข้อมูลบัญชี คีย์ AI และงานทั้งหมดถูกเก็บอย่างปลอดภัยในเครื่องของคุณเท่านั้น",
  },
  {
    id: "multi-key",
    question: "ต้องเสียค่า AI แพงไหม ถ้าคีย์เต็มระบบทำอย่างไร?",
    answer:
      "แนะนำใช้ Gemini เพราะมีโควตาฟรีและประหยัดมาก โปรแกรมรองรับ AI ถึง 10 ค่าย ใส่คีย์ได้หลายบรรทัด เมื่อคีย์หนึ่งโควตาเต็มระบบจะสลับไปใช้คีย์ถัดไปหรือค่ายสำรองให้อัตโนมัติไม่สะดุด",
  },
  {
    id: "video-and-ai-label",
    question: "คลิปทำได้ยาวกี่วินาที และมีโหมดตรวจคลิปหรือสินค้าล้วนไหม?",
    answer:
      "Google Flow เลือกได้ 10 วิ (รองรับโมเดล Omni 1.1) และ 15 วิ ส่วน Meta AI เลือกได้ทั้ง 10 วิ (คลิปเดียวไม่ต้องต่อ), 15 วิ (10+5 วิ), 20 วิ และ 30 วิ (3×10 วิ) หรือเลือกปิดเสียงพูด AI ใช้เพลง BGM ล้วนได้ พร้อมโหมดสินค้าล้วน ปรับแต่งพรีเซนเตอร์ครบชุด สลับบัญชี/ไป Google Flow อัตโนมัติ และตรวจคลิปเทียบสินค้าจริง",
  },
  {
    id: "channels-and-mobile",
    question: "โพสต์ลงช่องทางไหนได้บ้าง ตั้งตารางรายวันและดูยอดขายได้ไหม?",
    answer:
      "โพสต์ได้ครบ Facebook Page/Profile/Groups (ตรวจคลิปขึ้นเพจจริงก่อนนับ), TikTok Studio (ตั้งเห็นเฉพาะฉันเทสต์ก่อน + ปักตะกร้า), IG Reels, YouTube Shorts, Threads และ Shopee Video เสียบ USB เปิด Wi-Fi อัตโนมัติ ช่วยกันโพสต์พร้อมกันหลายเครื่อง ดูจอสด (พร้อมแอปมือถือ) และรายงานยอดขาย Shopee Web + ยอดวิว Facebook ในหน้าเดียว",
  },
  {
    id: "license-update",
    question: "ซื้อ/ต่ออายุหรือย้ายเครื่องเองได้ไหม และถ้าเจอปัญหาติดต่อใคร?",
    answer:
      "ซื้อคีย์ใหม่หรือต่ออายุคีย์เดิมผ่านบัตร/PromptPay ได้จากในโปรแกรมและบนหน้าเว็บ (วันคงเหลือไม่หาย) เช็กวันหมดอายุ สิทธิ์ย้ายเครื่อง หรือส่งคีย์เข้าอีเมลเองได้ตลอดเวลาที่หน้า /key ย้ายสิทธิ์เองได้ 2 ครั้งต่อ 30 วัน หากติดปัญหากด “ส่งไฟล์ให้ทีมงาน” ใน 1 คลิก ทีมงานได้รับแจ้งทันที (ตัดคีย์ลับ/โทเคนออกอัตโนมัติ) พร้อมใส่ช่องทางติดต่อกลับหรือทัก LINE @845lmspf ได้เลยครับ",
  },
];

export interface AiRoleSpec {
  id: string;
  tag: string;
  name: string;
  roleTitle: string;
  summary: string;
  highlight?: boolean;
}

export interface FlowQuotaRow {
  plan: string;
  priceText: string;
  poolText: string;
  clips15s720p: string;
  clips10s720p: string;
  clipsLowOrVeo: string;
  note?: string;
}

export interface ProviderPlanRow {
  service: string;
  tier: string;
  priceText: string;
  limitsText: string;
  zenflowNote: string;
}

export interface AiStrategyCard {
  id: string;
  badge: string;
  title: string;
  target: string;
  points: string[];
  accent?: "green" | "orange" | "neutral";
}

export const AI_ROLE_SPECS: AiRoleSpec[] = [
  {
    id: "gemini",
    tag: "1. Google Gemini",
    name: "gemini.google.com + API",
    roleTitle: "คิดบทพูด + ปก + รูปสำรอง",
    summary:
      "ใช้ Gemini API ฟรี (ใส่หลายคีย์สลับอัตโนมัติ) คิดบทพากย์และแคปชัน ส่วนเว็บ Free สร้างรูป Nano Banana 2 (4 ภาพ/คำสั่ง 1K) แต่ยังไม่รวมสร้างวิดีโอ",
  },
  {
    id: "flow",
    tag: "2. Google Flow",
    name: "flow.google.com",
    roleTitle: "วิดีโอหลัก 10–15 วิ",
    summary:
      "ใช้ Omni 1.2 Flash / Veo 3.1 Lite คิด 30 เครดิต (10 วิ 720p) และ 60 เครดิต (15 วิ 720p) ZenFlowAI โหลดไฟล์ 720p ฟรี (0 เครดิตอัปสเกล) รูปภาพ 0 เครดิต",
    highlight: true,
  },
  {
    id: "meta",
    tag: "3. Meta AI (Vibes)",
    name: "meta.ai",
    roleTitle: "วิดีโอคู่ขนาน 10/15/20 วิ",
    summary:
      "คลิป 10 วิ ใช้ 1 คำสั่ง · 15 วิ (10+5) และ 20 วิ (10+10) ใช้ 2 คำสั่ง · เต็มโควตาหรือไม่มีสิทธิ์วิดีโอ ระบบสลับบัญชีสำรองหรือย้ายไป Flow ทันที",
    highlight: true,
  },
  {
    id: "chatgpt",
    tag: "4. ChatGPT",
    name: "chatgpt.com",
    roleTitle: "รูปโฆษณา 9:16 เท่านั้น",
    summary:
      "ใช้เฉพาะสร้างรูปโฆษณา 9:16 (1 ภาพ/งาน ไม่เสียโควตาเมื่อทำคลิปอย่างเดียว) หากถึงขีดจำกัดจะพักบัญชี 1 ชม. แล้วสลับใช้ Gemini แทนอัตโนมัติ",
  },
];

export const FLOW_CLIP_QUOTAS: FlowQuotaRow[] = [
  {
    plan: "Free",
    priceText: "฿0 / ด.",
    poolText: "50 เครดิต/วัน (ไม่ทบวัน)",
    clips15s720p: "ไม่ได้ (จำกัด ≤10 วิ)",
    clips10s720p: "1 คลิป/วัน (เหลือ 20)",
    clipsLowOrVeo: "5 คลิป/วัน (10 วิ 360p / Veo 8 วิ · 150/ด.)",
    note: "สร้างได้ช่วงไม่ติดคิวหนาแน่น",
  },
  {
    plan: "Google AI Plus",
    priceText: "฿189–฿350 / ด.",
    poolText: "50/วัน + 200/ด. (สูงสุด 1,700)",
    clips15s720p: "~0.67 คลิป/วัน (20 คลิป/ด.)",
    clips10s720p: "1–2 คลิป/วัน (สูงสุด 50/ด.)",
    clipsLowOrVeo: "2–3 คลิป/วัน (15 วิ 360p) · 5–6/วัน (10 วิ)",
    note: "ปลดล็อก 15 วิ (วันละ 1 คลิป 720p ได้ 20 วัน)",
  },
  {
    plan: "Google AI Pro",
    priceText: "฿750–฿1,750 / ด.",
    poolText: "50/วัน + 1,000/ด. (โปร 2 ด.แรก ฿375)",
    clips15s720p: "1–2 คลิป/วัน (สูงสุด 41/ด.)",
    clips10s720p: "2–3 คลิป/วัน (สูงสุด 83/ด.)",
    clipsLowOrVeo: "4 คลิป/วัน (15 วิ 360p) · 8/วัน (10 วิ)",
    note: "ซื้อเครดิตเสริมได้ 2.5k / 5k / 20k",
  },
  {
    plan: "Google AI Ultra (5×)",
    priceText: "฿3,500 / ด.",
    poolText: "50/วัน + 10,000/ด. (สูงสุด 11,500)",
    clips15s720p: "6–7 คลิป/วัน (สูงสุด 191/ด.)",
    clips10s720p: "12–13 คลิป/วัน (สูงสุด 383/ด.)",
    clipsLowOrVeo: "19 คลิป/วัน (15 วิ 360p) · Veo 76/วัน",
    note: "Veo 3.1 Lite ลดเหลือ 5 เครดิต",
  },
  {
    plan: "Google AI Ultra (20×)",
    priceText: "฿7,500 / ด.",
    poolText: "50/วัน + 25,000/ด. (สูงสุด 26,500)",
    clips15s720p: "14–15 คลิป/วัน (สูงสุด 441/ด.)",
    clips10s720p: "29–30 คลิป/วัน (สูงสุด 883/ด.)",
    clipsLowOrVeo: "Veo คิวรอง 0 เครดิต · 15 วิ 360p 44/วัน",
    note: "โหมดประหยัด Veo 3.1 Lite ไม่เสียเครดิต",
  },
];

export const AI_PROVIDER_PLANS: ProviderPlanRow[] = [
  {
    service: "Google Gemini",
    tier: "Free · Plus · Pro · Ultra",
    priceText: "฿0 · ฿189 · ฿750 · ฿3,500–฿7,500",
    limitsText: "Free รีเฟรชทุก 5 ชม. (32K) + Nano Banana 2 (4 ภาพ/1K) ไม่มีวิดีโอ | Plus 2× | Pro 4× (10 ภาพ/2K) | Ultra วิดีโอ 15 วิ",
    zenflowNote: "แนะนำเชื่อม Gemini API ฟรี 2–3 คีย์ใน ZenFlowAI เว็บใช้เป็นตัวสำรองอัตโนมัติ",
  },
  {
    service: "Google Flow",
    tier: "Free · Plus · Pro · Ultra",
    priceText: "฿0 · $4.99* · $19.99* · $99.99–$199.99*",
    limitsText: "50 เครดิต/วัน + รายเดือน 0 / 200 / 1,000 / 10,000 / 25,000 | Omni 1.2 Flash 720p: 3 cr/s (1–10s) + 6 cr/s (11–15s) | รูป 0 cr",
    zenflowNote: "รองรับเพิ่มหลายบัญชี Flow เพื่อหมุนสลับอัตโนมัติเมื่อเครดิตหมด (โหลด 720p ฟรี 0 เครดิต)",
  },
  {
    service: "Meta AI (Vibes)",
    tier: "Free · Core · Premium",
    priceText: "฿0 · ฿139/ด. · ฿539/ด. (ทดลอง 7 วัน)",
    limitsText: "Free มีเพดานรายวัน (รอรีเฟรชพรุ่งนี้) · Core/Premium ขยายสิทธิ์รายเดือน (Meta ไม่เปิดเผยตัวเลขจำนวนครั้ง/วัน)",
    zenflowNote: "10 วิ = 1 เจน · 15/20 วิ = 2 เจน · เต็มหรือไม่มีสิทธิ์วิดีโอระบบสลับบัญชี/ไป Flow ทันที",
  },
  {
    service: "ChatGPT",
    tier: "Free · Go · Plus · Pro",
    priceText: "฿0 · ฿259 · ฿699 · ฿3,350–฿16,490",
    limitsText: "Free สร้างภาพจำกัด · Go มากขึ้น · Plus ภาพซับซ้อน + Thinking · Pro สร้างภาพไม่จำกัดตาม guardrail (ไม่มี Sora ในตารางไทย)",
    zenflowNote: "ใช้เฉพาะสร้างรูปโฆษณา 9:16 (1 ภาพ/งาน) เต็มสลับไป Gemini อัตโนมัติ",
  },
];

export const AI_ACCOUNT_STRATEGIES: AiStrategyCard[] = [
  {
    id: "starter-free",
    badge: "งบ ฿0 · สายเริ่มต้น",
    title: "ผลิต 5–10 คลิป/วัน แบบไม่เสียค่าแพ็กเกจ",
    target: "เน้นคลิป 10 วิ @ 720p",
    accent: "green",
    points: [
      "เชื่อมต่อบัญชี Google Flow ฟรี 5–10 บัญชี (ได้ 50 เครดิต/วัน/บัญชี → 1 คลิป 10 วิ 720p/บัญชี/วัน)",
      "เสริมด้วย Meta AI ฟรี 2–4 บัญชี สำหรับคลิป 10/15/20/30 วิ เพื่อหมุนสลับเวลา Flow เครดิตหมด",
      "ใส่ Gemini API Key ฟรี 2–3 คีย์ สำหรับคิดบทและทำรูปโฆษณา/ปกคลิปโดยไม่ต้องจ่ายรายเดือน",
    ],
  },
  {
    id: "growth-pro",
    badge: "คุ้มสุด · สายปั้นช่อง",
    title: "ผลิต 5–15 คลิป/วัน เน้นคลิป 15 วิ 720p",
    target: "ความละเอียดสูง + ปักตะกร้า/ลิงก์",
    accent: "orange",
    points: [
      "สมัคร Google AI Pro 1–2 บัญชี (โปร 2 เดือนแรก ฿375/ด.) ได้ Flow 15 วิ เฉลี่ย ~1.4–2.8 คลิป/วัน + พูลบัญชีฟรี 10 วิ",
      "หรือจับคู่ AI Plus (฿189/ด.) + Meta One Core (฿139/ด.) รวม ~฿328/ด. เพื่อสลับใช้ 15 วิ ทั้ง 2 ค่าย",
      "ถ้าทำรูปโฆษณา 9:16 เยอะ ใช้ ChatGPT Go (฿259/ด.) หรือ Plus (฿699/ด.) คู่กับ Gemini",
    ],
  },
  {
    id: "scale-batch",
    badge: "Batch 200 งาน · ผลิตหนัก",
    title: "ผลิต 20–30+ คลิป/วัน เปิดยาวทั้งเดือน",
    target: "ยิงหลายเพจ + Shopee + TikTok",
    accent: "neutral",
    points: [
      "Google AI Ultra 5× (฿3,500/ด.) หรือ 20× (฿7,500/ด.) ทำ 15 วิ 720p ได้ถึง 6–15 คลิป/วัน ในบัญชีเดียว",
      "หรือกระจายสมัคร AI Pro 5 บัญชี (~฿3,750/ด. ได้รวม 12,500 เครดิต/ด. ≈ 205 คลิป 15 วิ/ด.) ช่วยกระจายโหลดและคิวไม่กระจุก",
      "เปิดตารางโพสต์รายวันใน ZenFlowAI ทยอยปล่อยตามเวลาที่คนไทยดูเยอะ",
    ],
  },
];
