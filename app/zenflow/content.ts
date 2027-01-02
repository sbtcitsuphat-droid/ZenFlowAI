export const APP_VERSION = "v1.9.3";
export const MANUAL_VERSION = "v1.9.0";
export const INSTALLER_VERSION = "v1.9.3";
export const ANDROID_VERSION = "v0.9.28";
export const ANDROID_VERSION_CODE = 39;
export const ANDROID_APK_SIZE = "9.6 MB";
export const ANDROID_SHA256 =
  "fc8508aa824bda1bb910f8599fd5cec5816873a6b34e05b62dbe23a9e0a20c36";
export const ANDROID_WHATS_NEW: string[] = [
  "มือถือ Android 8 และ 9: แก้บันทึกคลิปลงเครื่องไม่สำเร็จ แอปจะขอสิทธิ์เก็บไฟล์ก่อนเริ่มทำคลิป แตะ อนุญาต ครั้งเดียว",
  "ใช้เครดิต AI ของ Google ที่ซื้อเพิ่มทำคลิป Flow ได้ เมื่อเครดิต Flow ไม่พอ ปิดไว้ก่อน เปิดเองได้ที่หน้า ตั้งค่า",
  "แอปแจ้งเตือนเมื่อทีมงานตอบเคสที่คุณส่งมา",
  "มือถือ Android 13 ขึ้นไป: มีปุ่ม เปิดไม่ได้ บอกวิธีแก้เมื่อเปิดสิทธิ์ช่วยโพสต์ไม่ได้",
  "ค้นหาสินค้า Shopee: ถ้า Shopee ไม่ให้เปิดหน้ารายการสินค้าชั่วคราว แอปบอกว่าต้องทำอะไรต่อ และแสดงสินค้าต่อเองหลังล็อกอินเสร็จ",
];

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

// Served from R2 by worker/download.js. For a new release change only the file name here.
export const DOWNLOAD_URL =
  "https://zenflowai.reelflow-studio.workers.dev/download/ZenFlowAI_Trial_3Days_v1.9.3.exe";
export const ANDROID_DOWNLOAD_URL =
  "https://zenflowai.reelflow-studio.workers.dev/download/mobile/ZenFlowAI-0.9.28.apk";

export const MANUAL_PDF_URL = "/ZenFlowAI_User_Manual_TH.pdf";
export const AI_QUOTA_PDF_URL = "/ZenFlowAI_AI_Quota_Estimate_v1.9.0_TH.pdf";
export const DETAILS_PRICING_PDF_URL = "/ZenFlowAI_Details_Pricing_v1.9.0_TH.pdf";
export const SALES_SUMMARY_PDF_URL = "/ZenFlowAI_Sales_Summary_v1.9.0_TH.pdf";
export const SUPPORT_GUIDE_PDF_URL = "/ZenFlowAI_Error_Support_Guide_v1.9.0_TH.pdf";

export const LINE_SUPPORT_URL = "https://line.me/R/ti/p/@845lmspf";
export const LINE_ADD_FRIEND_URL = "https://lin.ee/8fbDbwS";
export const LINE_ADD_FRIEND_IMG = "/line/add-friend-th.png";
export const LINE_QR_IMG = "/line/qr-845lmspf.png";
export const FACEBOOK_PAGE_URL = "https://www.facebook.com/ZenFlowAIByTEPYLIX";

/**
 * Christmas look (app/season). It goes away by itself after CHRISTMAS_THEME_END_ISO, without a new deploy.
 * Set the switch to false to take it off sooner.
 */
export const CHRISTMAS_THEME_ENABLED = false;
export const CHRISTMAS_THEME_END_ISO = "2027-01-03T23:59:59+07:00";

// Last moment the ZFA100 code works (Asia/Bangkok UTC+7)
export const PROMO_END_ISO = "2027-01-31T23:59:59+07:00";
export const PROMO_END_LABEL = "ถึง 31 ม.ค. 2570";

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
  periodLabel: string;
  featured: boolean;
  ctaLabel: string;
  /** Plan id the shop Worker sells: 1m, 3m, 6m or life. */
  buyPlan: string;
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

export interface HighlightCardSpec {
  id: string;
  badge: string;
  title: string;
  summary: string;
  imageSrc: string;
  alt: string;
  ctaLabel: string;
  ctaHref: string;
}

export const HIGHLIGHT_CARDS: HighlightCardSpec[] = [
  {
    id: "all-in-one",
    badge: "01 · ครบจบในแอปเดียว",
    title: "เลือกสินค้า → ทำคลิป → โพสต์อัตโนมัติ",
    summary: "ดึงสินค้าจาก Shopee & TikTok Shop สร้างชุดงานสูงสุด 500 งาน พร้อมเสียงพากย์ไทยและตรวจกฎก่อนโพสต์",
    imageSrc: "/showcase/highlight-all-in-one.jpg",
    alt: "ZenFlowAI ครบจบในโปรแกรมเดียว เลือกสินค้าจากเว็บในแอป AI สร้างคลิป 10-30 วิ พากย์ไทย ตรวจกฎ โพสต์อัตโนมัติ",
    ctaLabel: "ลองโหลดฟรี 3 วัน",
    ctaHref: "#download",
  },
  {
    id: "post-channels",
    badge: "02 · 6+ ช่องทาง",
    title: "สร้างคลิป & โพสต์อัตโนมัติทุกแพลตฟอร์ม",
    summary: "Facebook Reels, TikTok Studio, Instagram Reels, YouTube Shorts, Threads และ Shopee Video ปักสูงสุด 6 ชิ้นพร้อม Sub ID",
    imageSrc: "/showcase/highlight-post-channels.jpg",
    alt: "ZenFlowAI สร้างคลิปและโพสต์อัตโนมัติ 6+ ช่องทาง Facebook Reels, TikTok Studio, Instagram Reels, YouTube Shorts, Shopee Video และ Threads",
    ctaLabel: "ดูวิธีโพสต์แต่ละช่องทาง",
    ctaHref: "#platforms",
  },
  {
    id: "review-studio",
    badge: "03 · ตรวจงาน & สตูดิโอ",
    title: "ตรวจคลิปเทียบสินค้าจริง + Creative Studio",
    summary: "เช็กภาพ-เสียง ตรวจกฎ AI แก้แคปชัน ตัดต่อ IN/OUT พากย์ทับ ซับไทย 10 ฟอนต์ และภาพซ้อน PiP จบในหน้าเดียว",
    imageSrc: "/showcase/highlight-review-studio.jpg",
    alt: "ZenFlowAI ตรวจคลิปเทียบสินค้าจริง แก้ไขจบก่อนปล่อยโพสต์ พร้อม Creative Studio 6 ขั้น และ ZenMix",
    ctaLabel: "ดูรูปแบบงานที่ทำได้",
    ctaHref: "#showcase",
  },
  {
    id: "pricing-privacy",
    badge: "04 · ปลอดภัย & คุ้มค่า",
    title: "ข้อมูลอยู่ในเครื่อง 100% · ขายขาด ฿999",
    summary: "รองรับทั้ง Windows และ Android สำรองข้อมูลและเข้ารหัสคีย์ในเครื่อง ทดลองฟรี 3 วัน หรือใช้โค้ด ZFA100 ลดเพิ่ม ฿100",
    imageSrc: "/showcase/highlight-pricing-privacy.jpg",
    alt: "ZenFlowAI เริ่มต้นใช้งานง่าย ข้อมูลอยู่ในเครื่องคุณ 100% ทดลองฟรี 3 วัน PRO ตลอดชีพ 999 บาท โค้ด ZFA100 เหลือ 899 บาท",
    ctaLabel: "ดูแพ็กเกจราคา",
    ctaHref: "#pricing",
  },
];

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
      "มีคลิปรีวิวหรือรูปที่ถ่ายไว้แล้ว อัปโหลดได้ทีละหลายไฟล์เพื่อคิดแคปชันและโพสต์ให้อัตโนมัติ หรือให้ AI ตัดต่อฟุตเทจเป็นคลิปพร้อมบท เสียงพากย์ ซับ และเพลง",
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
      "ดึงสินค้า Shopee ได้ครั้งละ 1,000 รายการ ข้ามสินค้าที่ทำไปแล้วใน 7 วัน และสร้างงานพร้อมกันได้สูงสุด 500 งาน",
    badge: "Shopee & TikTok · สูงสุด 500 งาน",
    title: "ดึงสินค้า Shopee & TikTok และสร้างงานทีละหลายสิบชิ้น",
    description:
      "ดึงสินค้า Shopee ได้สูงสุดครั้งละ 1,000 รายการ (สะสม 5,000) เลือกเรียง 5 แบบ รู้ว่าชิ้นไหนทำคลิปแล้ว ข้ามสินค้าซ้ำใน 7 วัน และตั้งเวลาสร้างงานแบบชุดได้สูงสุด 500 งานต่อครั้ง",
  },
  {
    id: "ai-script-search",
    shortTitle: "AI เขียนบทและแคปชัน",
    short:
      "ใช้ AI ได้ 10 ค่าย แนะนำ Gemini เพราะมีโควตาฟรี ใส่ได้หลายคีย์ เมื่อคีย์หนึ่งเต็มจะสลับให้เอง",
    badge: "10 ค่าย AI · สลับคีย์อัตโนมัติ",
    title: "คิดบทพากย์และแคปชันด้วย AI 10 ค่าย สลับคีย์อัตโนมัติ",
    description:
      "แนะนำ Gemini เพราะมีโควตาฟรี ใส่คีย์ได้หลายบรรทัดเมื่อเต็มจะสลับให้เอง บันทึกชุดคำสั่งไว้ใช้ซ้ำหรือให้ AI ช่วยร่างจากไอเดียสั้นๆ และกด Ctrl + K ค้นหาเมนูหรือช่องตั้งค่าได้ทันที",
  },
  {
    id: "video-multipool",
    shortTitle: "คลิป 10–30 วินาที",
    short:
      "เลือกความยาวได้ทีละงาน จะมีเสียงพากย์ไทยหรือใช้เพลงอย่างเดียวก็ได้ ฉากหลังจัดให้ตรงกับประเภทสินค้า และมีโหมดสินค้าล้วนที่ไม่ใช้พรีเซนเตอร์",
    badge: "10–30 วิ · BGM ล้วน · สลับสำรองอัตโนมัติ",
    title: "สร้างคลิป 10–30 วิ เลือกได้ทีละงาน พร้อมเสียงพากย์หรือเพลง BGM",
    description:
      "เลือกความยาวคลิปได้ทั้ง Google Flow (10/15 วิ) และ Meta AI (10/15/20/30 วิ) หรือปิดเสียงพูด AI ใช้เพลง BGM ล้วนได้ พร้อมจำค่าล่าสุด ปรับแต่งพรีเซนเตอร์ครบชุด เลือก/เพิ่มรูปสินค้าได้เอง มีโหมดสินค้าล้วน และสลับบัญชีสำรองอัตโนมัติเมื่อโควตาเต็ม",
  },
  {
    id: "multi-platform-ai-label",
    shortTitle: "โพสต์ตามตารางเวลา",
    short:
      "ตั้งเวลาโพสต์แยกแต่ละช่องทาง ตรวจคลิปเทียบกับสินค้าจริงก่อนโพสต์ และติดป้าย AI ให้",
    badge: "ตารางโพสต์รายวัน · ป้าย AI ครบ",
    title: "ทยอยโพสต์ตามตารางเวลา พร้อมตรวจคลิปเทียบสินค้าจริง",
    description:
      "ตั้งตารางโพสต์รายวันแยกตามช่องทาง ตรวจคลิปเทียบสินค้าจริงก่อนปล่อยโพสต์ ส่งงานโพสต์ Shopee Video ผ่านมือถือได้พร้อมกันหลายเครื่องทั้ง USB และ Wi-Fi และมีแท็บ «ใช้คลิปที่มีแล้ว» นำคลิปที่ถ่ายไว้เองเข้าคิวโพสต์ได้ทันที",
  },
  {
    id: "self-heal-queue",
    shortTitle: "คิวงานทำต่อเองได้",
    short:
      "ปิดโปรแกรมแล้วเปิดใหม่ งานเดินต่อโดยไม่โพสต์ซ้ำ พร้อมรายงานยอดดู และบอกได้ว่าออเดอร์มาจากคลิปและเพจไหน",
    badge: "คิวอัตโนมัติ · รายงานยอดขาย",
    title: "คิวงานดูแลตัวเอง พร้อมรายงานยอดขายแยกตามคลิปและเพจ",
    description:
      "ปิดโปรแกรมแล้วเปิดใหม่ งานเดินต่อให้อัตโนมัติโดยไม่โพสต์ซ้ำ แจ้งสถานะงานแต่ละขั้นชัดเจน และมีหน้ารายงานยอดขายรวมยอดวิว ออเดอร์ และค่าคอมมิชชันแยกตามคลิปและเพจในหน้าเดียว",
  },
  {
    id: "license-support",
    shortTitle: "ช่วยเหลือใน 1 คลิก",
    short:
      "ซื้อ ต่ออายุ และย้ายเครื่องเองได้ ถ้าติดปัญหา กดส่งไฟล์ให้ทีมงานได้จากในโปรแกรม",
    badge: "ซื้อ/ต่ออายุในแอป · ช่วยเหลือ 1 คลิก",
    title: "ตัวช่วยตั้งค่า 4 ขั้น ซื้อ/ต่ออายุในโปรแกรม และส่งข้อมูลให้ทีมงานใน 1 คลิก",
    description:
      "ซื้อคีย์หรือต่ออายุเดิมผ่านบัตรหรือ QR พร้อมเพย์ได้ในโปรแกรม เช็กวันหมดอายุและกู้คืนคีย์เข้าอีเมลเองได้ตลอด 24 ชม. ย้ายเครื่องเองได้ 2 ครั้งต่อ 30 วัน และหากติดปัญหาสามารถกดส่งข้อมูลตรวจสอบให้ทีมงานได้ใน 1 คลิก",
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
    publishMethod: "หมุนสลับแจกงานเข้ามือถือหลายเครื่องอัตโนมัติผ่านสาย USB หรือ Wi-Fi (รองรับแอปคู่ Dual Messenger)",
    productLink: "ผูกสินค้า Shopee Affiliate + ลิงก์สั้น + ตั้งป้าย AI และปิดใช้ซ้ำได้",
    safetyControl: "ดูจอมือถือสดลื่นไหล พร้อมโหมดทดสอบขั้นตอนก่อนโพสต์จริง และปุ่มตรวจความพร้อมในจุดเดียว",
  },
];

/** Every paid Windows plan has the same features, so every card lists them. */
const DESKTOP_FEATURES = [
  "ใช้ได้ครบทุกฟีเจอร์ใน ZenFlowAI",
  "สรุปผลรายวันเข้า Telegram / Discord",
  "ย้ายเครื่องด้วยตัวเองได้ 2 ครั้ง / 30 วัน",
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
      ...DESKTOP_FEATURES,
      "อัปเดตเวอร์ชันใหม่ฟรีตลอดอายุแพ็กเกจ",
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
      ...DESKTOP_FEATURES,
      "อัปเดตเวอร์ชันใหม่ฟรีตลอดอายุแพ็กเกจ",
      "ประหยัด 480 บาท เทียบแพ็กเกจ 1 เดือน",
    ],
  },
  {
    id: "half-year",
    name: "6 เดือน",
    subtitle: "ประหยัดกว่า 1,050 บาทเมื่อเทียบกับแพ็กเกจ 1 เดือน",
    priceText: "฿690",
    periodLabel: "บาท / 180 วัน · 1 คีย์ 1 เครื่อง",
    featured: false,
    ctaLabel: "ซื้อเลย รับคีย์ทันที",
    buyPlan: "6m",
    highlights: [
      ...DESKTOP_FEATURES,
      "อัปเดตเวอร์ชันใหม่ฟรีตลอดอายุแพ็กเกจ",
      "ประหยัด 1,050 บาท เทียบแพ็กเกจ 1 เดือน",
    ],
  },
  {
    id: "lifetime",
    name: "ขายขาด (Lifetime)",
    subtitle: "จ่ายครั้งเดียวจบ ใช้ได้ตลอดชีพ พร้อมอัปเดตฟรีทุกเวอร์ชัน",
    priceText: "฿999",
    periodLabel: "บาท ครั้งเดียว · ไม่มีรายเดือนอีกต่อไป · 1 คีย์ 1 เครื่อง",
    featured: true,
    ctaLabel: "ซื้อขายขาด ฿999",
    buyPlan: "life",
    highlights: [
      ...DESKTOP_FEATURES,
      "อัปเดตเวอร์ชันใหม่ฟรีทุกเวอร์ชันในอนาคต",
      "จ่ายครั้งเดียว ใช้ได้ตลอดไม่มีรายเดือน",
    ],
  },
];

const MOBILE_FEATURES = [
  "ค้นหาสินค้า Shopee วางลิงก์ หรือนำเข้าเป็นชุดจากไฟล์ CSV (สูงสุด 20 ลิงก์/รอบ)",
  "AI เขียนบทพากย์ไทย แคปชัน และตรวจคำเสี่ยงผิดกฎ (รองรับ AI 7 ค่าย)",
  "สร้างคลิปพากย์ไทย 10–30 วิ (Google Flow / Meta AI) รูปโฆษณา 9:16 พร้อมตัดต่อและใส่เพลง BGM",
  "ช่วยโพสต์ 6 ช่องทาง: Shopee Video (ปักหลายชิ้น + Sub ID), TikTok Showcase, Facebook Reels/กลุ่ม, IG Reels, YouTube Shorts",
  "ตั้งคิวทยอยโพสต์ กำหนดเพดานต่อวัน และเลือกหยุดให้ตรวจก่อนกดโพสต์แยกทีละช่องได้",
  "คีย์มือถือแยกจากคีย์คอมพิวเตอร์ Windows (ย้ายเครื่องเองได้ 2 ครั้ง / 30 วัน)",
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
      ...MOBILE_FEATURES,
      "อัปเดตเวอร์ชันใหม่ในแอปฟรีตลอดอายุแพ็กเกจ",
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
      ...MOBILE_FEATURES,
      "อัปเดตเวอร์ชันใหม่ในแอปฟรีตลอดอายุแพ็กเกจ",
      "ประหยัด 480 บาท เทียบแพ็กเกจ 1 เดือน",
    ],
  },
  {
    id: "mobile-half-year",
    name: "6 เดือน (Android)",
    subtitle: "ประหยัดกว่า 1,050 บาทเมื่อเทียบกับแพ็กเกจ 1 เดือน",
    priceText: "฿690",
    periodLabel: "บาท / 180 วัน · 1 คีย์ 1 เครื่อง Android",
    featured: false,
    ctaLabel: "ซื้อคีย์มือถือ รับคีย์ทันที",
    buyPlan: "m6m",
    highlights: [
      ...MOBILE_FEATURES,
      "อัปเดตเวอร์ชันใหม่ในแอปฟรีตลอดอายุแพ็กเกจ",
      "ประหยัด 1,050 บาท เทียบแพ็กเกจ 1 เดือน",
    ],
  },
  {
    id: "mobile-lifetime",
    name: "ขายขาด (Android ตลอดชีพ)",
    subtitle: "จ่ายครั้งเดียวจบ ใช้บนมือถือ Android ได้ตลอดชีพ พร้อมอัปเดตฟรีทุกเวอร์ชัน",
    priceText: "฿999",
    periodLabel: "บาท ครั้งเดียว · ไม่มีรายเดือนอีกต่อไป · 1 คีย์ 1 เครื่อง Android",
    featured: true,
    ctaLabel: "ซื้อขายขาด ฿999",
    buyPlan: "mlife",
    highlights: [
      ...MOBILE_FEATURES,
      "อัปเดตเวอร์ชันใหม่ในแอป Android ฟรีตลอดชีพ",
      "จ่ายครั้งเดียว ใช้ได้ตลอดไม่มีรายเดือน",
    ],
  },
];

export const GUIDE_STEPS: GuideStep[] = [
  {
    id: "step-1",
    tabLabel: "ขั้นที่ 1 · สินค้า",
    heading: "เลือกสินค้าจาก Shopee, TikTok Shop หรือกรอกข้อมูลเอง",
    summary:
      "วางลิงก์ Shopee เลือกจากสินค้าที่บันทึกไว้ ดึงจาก TikTok Showcase หรือกรอกเอง ถ้ามีหลายชิ้น ทำพร้อมกันได้สูงสุด 500 งาน",
    checklist: [
      "ค้นหาสินค้า Shopee กรองค่าคอมขั้นต่ำ และซ่อนสินค้าที่ทำไปแล้วใน 7 วัน",
      "ดึงสินค้า TikTok Shop เพื่อปักตะกร้าให้อัตโนมัติตอนโพสต์ลง TikTok",
      "ใส่ข้อมูลสินค้าเพิ่มได้ เพื่อให้ AI เขียนบทขายตรงจุดมากขึ้น",
    ],
  },
  {
    id: "step-2",
    tabLabel: "ขั้นที่ 2 · คลิปและบทพูด",
    heading: "เลือกว่าจะได้คลิป รูปโฆษณา หรือทั้งคู่ แล้วเลือกพรีเซนเตอร์และบทพูด",
    summary:
      "เลือกคลิป 10–30 วินาที รูปโฆษณา 9:16 หรือทั้งคู่ แล้วเลือกพรีเซนเตอร์กับสไตล์บทพูด มีค่าเริ่มต้นตั้งไว้ให้ กดถัดไปได้เลย",
    checklist: [
      "Google Flow ทำคลิป 10 / 15 วินาที ส่วน Meta AI ทำได้ 10 / 15 / 20 / 30 วินาที พร้อมเสียงพากย์ไทย",
      "มีคลิปหรือรูปที่ถ่ายเองอยู่แล้ว ใช้ไฟล์นั้นแทนการให้ AI สร้างได้",
      "เลือกสินค้าล้วนได้ ถ้าไม่อยากให้มีคนในคลิป",
    ],
  },
  {
    id: "step-3",
    tabLabel: "ขั้นที่ 3 · โพสต์ที่ไหน เมื่อไร",
    heading: "เลือกช่องทาง เวลาโพสต์ และป้าย AI แล้วกดสร้างงาน",
    summary:
      "เปิดช่องทางที่ต้องการ เลือกโพสต์ทันทีหรือตั้งเวลา แล้วกดสร้างงาน ระบบจำช่องทางจากงานล่าสุดไว้ให้ และทำต่อจนโพสต์เสร็จ",
    checklist: [
      "โพสต์ได้ทั้ง Facebook, TikTok, Instagram, YouTube Shorts, Threads และ Shopee Video",
      "ให้หยุดรอคุณตรวจคลิปกับแคปชันก่อนโพสต์ได้",
      "ปิดโปรแกรมแล้วเปิดใหม่ ระบบทำงานต่อให้เองโดยไม่โพสต์ซ้ำ",
    ],
  },
];

export type ProgramScreen = { id: string; tab: string; caption: string };

/** Pictures: public/showcase/app/<id>-<dark|light>.webp, plus "-m" crops for phones. */
export const PROGRAM_SCREENS: ProgramScreen[] = [
  { id: "home", tab: "หน้าแรก", caption: "เห็นว่ากำลังทำคลิปไหน ถึงขั้นไหน และเหลืออีกกี่นาที" },
  { id: "create-result", tab: "สร้างงาน", caption: "ทำตาม 3 ขั้น มีสรุปงานอยู่ข้าง ๆ พร้อมปุ่มสร้างงานเลย" },
  { id: "queue-clip", tab: "คิวงาน", caption: "ดูคลิป แก้แคปชัน แล้วกดอนุมัติให้โพสต์ได้ในหน้าเดียว" },
  { id: "calendar", tab: "ปฏิทินโพสต์", caption: "ดูทั้งสัปดาห์ว่าคลิปไหนโพสต์วันไหน และยังมีรอบไหนว่าง" },
  { id: "creative-studio", tab: "Creative Studio", caption: "รวมคลิป ใส่เสียงพากย์ เพลง ซับไตเติล และโลโก้ พร้อมดูตัวอย่างไปด้วย" },
  { id: "results", tab: "ผลลัพธ์", caption: "ดูยอดวิว คำสั่งซื้อ และค่าคอมมิชชันของแต่ละคลิป" },
];

export const TUTORIAL_VIDEOS: TutorialVideoSpec[] = [
  {
    id: "beginner-v1.9.3",
    tabLabel: "มือใหม่เริ่มใช้ (03:39)",
    title: "มือใหม่เริ่มใช้: เปิดโปรแกรมจนโพสต์คลิปแรก",
    subtitle:
      "ทำตามได้ทีละขั้น ตั้งแต่เปิดโปรแกรม เชื่อมบัญชี สร้างคลิปแรกใน 3 ขั้น ตรวจคลิปก่อนโพสต์ ไปจนถึงขอความช่วยเหลือเมื่อติดปัญหา",
    videoSrc: `${R2_PUBLIC_URL}/showcase/beginner-v1.9.3.mp4`,
    posterSrc: "/showcase/beginner-v1.9.3-poster.jpg",
    durationLabel: "03:39 นาที · 5 บท",
    resolutionLabel: "Full HD 1080p",
    chapters: [
      {
        id: "beg-1",
        number: "01",
        title: "เปิดโปรแกรมครั้งแรก",
        timeLabel: "00:00",
        startSec: 0,
        summary: "ใส่คีย์หรือใช้สิทธิ์ทดลอง 3 วัน แล้วรู้จักหน้าแรกและเมนู 3 กลุ่ม",
      },
      {
        id: "beg-2",
        number: "02",
        title: "เชื่อม AI และบัญชี",
        timeLabel: "00:35",
        startSec: 35.97,
        summary: "ตรวจความพร้อม ใส่คีย์ Gemini ฟรี และเชื่อมบัญชีที่ใช้",
      },
      {
        id: "beg-3",
        number: "03",
        title: "สร้างคลิปแรกใน 3 ขั้น",
        timeLabel: "01:16",
        startSec: 76.27,
        summary: "วางลิงก์ Shopee เลือกแบบคลิป เลือกช่องทาง แล้วส่งเข้าคิว",
      },
      {
        id: "beg-4",
        number: "04",
        title: "ตรวจคลิปและโพสต์",
        timeLabel: "02:31",
        startSec: 151.07,
        summary: "ดูคลิปขนาดใหญ่ แก้แคปชัน อนุมัติ และดูผลการโพสต์",
      },
      {
        id: "beg-5",
        number: "05",
        title: "ติดปัญหาทำอย่างไร",
        timeLabel: "03:13",
        startSec: 193.23,
        summary: "ตรวจเครื่อง 6 รายการ และส่งข้อมูลให้ทีมงาน",
      },
    ],
  },
  {
    id: "full-manual-v1.9.3",
    tabLabel: "สอนครบทุกเมนู 12 บท (10:46)",
    title: "สอนครบทุกเมนูของ ZenFlowAI 1.9.3",
    subtitle:
      "พาดูทุกเมนูของหน้าจอใหม่ เลือกดูเฉพาะบทที่ต้องการได้ ตั้งแต่เชื่อมบัญชี หาสินค้า สร้างงาน คิวงาน Creative Studio ปฏิทินโพสต์ คอมเมนต์ ยอดขาย จนถึงการสำรองข้อมูล",
    videoSrc: `${R2_PUBLIC_URL}/showcase/tutorial-v1.9.3.mp4`,
    posterSrc: "/showcase/tutorial-v1.9.3-poster.jpg",
    durationLabel: "10:46 นาที · 12 บท",
    resolutionLabel: "Full HD 1080p",
    chapters: [
      {
        id: "ch-1",
        number: "01",
        title: "รู้จักหน้าจอ",
        timeLabel: "00:00",
        startSec: 0,
        summary: "เมนู 3 กลุ่ม ปุ่มสลับธีม หุ่นยนต์ผู้ช่วยสั่งงาน AI และค้นหาเมนูด้วย Ctrl + K",
      },
      {
        id: "ch-2",
        number: "02",
        title: "License และหน้าตาโปรแกรม",
        timeLabel: "01:03",
        startSec: 63.47,
        summary: "ดูอายุคีย์ ย้ายเครื่อง ธีมมืดหรือสว่าง และขนาดตัวอักษร",
      },
      {
        id: "ch-3",
        number: "03",
        title: "เชื่อม AI และบัญชี",
        timeLabel: "01:31",
        startSec: 91.67,
        summary: "เลือก AI หลัก ใส่คีย์ เชื่อมบัญชี และใช้เครดิต AI ที่ซื้อเพิ่ม",
      },
      {
        id: "ch-4",
        number: "04",
        title: "หาและจัดการสินค้า",
        timeLabel: "02:55",
        startSec: 175.67,
        summary: "ค้นหาสินค้า บันทึกลงคลัง และเลือกจากเว็บ Shopee Affiliate",
      },
      {
        id: "ch-5",
        number: "05",
        title: "สร้างงาน 3 ขั้น",
        timeLabel: "03:36",
        startSec: 216.9,
        summary: "สินค้า คลิปและบทพูด ช่องทาง ประหยัดเครดิตด้วย 360p และปัก Shopee Video ได้ 6 ชิ้น",
      },
      {
        id: "ch-6",
        number: "06",
        title: "หลายสินค้า และคลิปที่มีอยู่แล้ว",
        timeLabel: "05:27",
        startSec: 327.73,
        summary: "สร้างงานทั้งชุด ตั้งระยะห่าง และใช้คลิปของคุณเอง",
      },
      {
        id: "ch-7",
        number: "07",
        title: "คิวงานและคลังสื่อ",
        timeLabel: "05:57",
        startSec: 357.17,
        summary: "อนุมัติคลิป แก้งานที่ติดปัญหา ดูผลทุกช่องทาง ทำสินค้าเดิมอีกครั้ง และคลังสื่อ",
      },
      {
        id: "ch-8",
        number: "08",
        title: "ตัดต่อเองใน Creative Studio",
        timeLabel: "07:02",
        startSec: 422.17,
        summary: "รวมคลิป เสียงพากย์ ซับไตเติล สติกเกอร์ ฉากคั่น และให้ AI ตัดต่อ",
      },
      {
        id: "ch-9",
        number: "09",
        title: "ปฏิทิน ช่องทาง และคอมเมนต์",
        timeLabel: "07:52",
        startSec: 472.23,
        summary: "ปฏิทิน รอบโพสต์ TikTok Studio มือถือ และตอบคอมเมนต์",
      },
      {
        id: "ch-10",
        number: "10",
        title: "ดูยอดขายและผลการโพสต์",
        timeLabel: "08:41",
        startSec: 521.67,
        summary: "ค่าคอมมิชชัน ยอดขายแยกตามคลิปและเพจ ยอดดู และงานที่ล้มเหลว",
      },
      {
        id: "ch-11",
        number: "11",
        title: "คลังตั้งต้นและค่าเริ่มต้น",
        timeLabel: "09:21",
        startSec: 561.73,
        summary: "ชุดคำสั่ง รีวิวช็อตเดียว พรีเซนเตอร์ ค่าเริ่มต้น สำรองข้อมูล และอัปเดต",
      },
      {
        id: "ch-12",
        number: "12",
        title: "ติดปัญหาทำอย่างไร",
        timeLabel: "10:15",
        startSec: 615.07,
        summary: "ตรวจเครื่อง ส่งข้อมูลให้ทีมงาน และดูเคสของฉัน",
      },
    ],
  },
  {
    id: "live-demo-v1.9.3",
    tabLabel: "โพสต์จริงให้ดู (03:11)",
    title: "จากลิงก์สินค้า จนคลิปขึ้น TikTok, YouTube Shorts และ Shopee Video",
    subtitle:
      "ดูงานหนึ่งชิ้นตั้งแต่ต้นจนจบ ตั้งแต่เลือกสินค้า สร้างคลิป ตรวจงาน จนคลิปขึ้นจริงบน TikTok, YouTube Shorts และ Shopee Video",
    videoSrc: `${R2_PUBLIC_URL}/showcase/live-demo-v1.9.3.mp4`,
    posterSrc: "/showcase/live-demo-v1.9.3-poster.jpg",
    durationLabel: "03:11 นาที · 8 บท",
    resolutionLabel: "Full HD 1080p",
    chapters: [
      {
        id: "demo-1",
        number: "01",
        title: "งานนี้ทำอะไรบ้าง",
        timeLabel: "00:00",
        startSec: 0,
        summary: "ลิงก์สินค้าลิงก์เดียว ทำต่อจนโพสต์ครบ",
      },
      {
        id: "demo-2",
        number: "02",
        title: "ขั้นที่ 1 วางลิงก์สินค้า",
        timeLabel: "00:22",
        startSec: 22.87,
        summary: "วางลิงก์ Shopee แล้วดึงชื่อ ราคา และรูป",
      },
      {
        id: "demo-3",
        number: "03",
        title: "ขั้นที่ 2 เลือกคลิปและบทพูด",
        timeLabel: "00:36",
        startSec: 36.67,
        summary: "Google Flow 15 วินาที แบบสินค้าล้วน และบทที่เข้ากับสินค้า",
      },
      {
        id: "demo-4",
        number: "04",
        title: "ขั้นที่ 3 เลือกที่โพสต์",
        timeLabel: "01:07",
        startSec: 67.13,
        summary: "TikTok, YouTube Shorts และ Shopee Video ผ่านมือถือ Android",
      },
      {
        id: "demo-5",
        number: "05",
        title: "ดูโปรแกรมทำงานสด",
        timeLabel: "01:34",
        startSec: 94.63,
        summary: "เห็นหน้าจอการทำงานและเวลาที่เหลือ",
      },
      {
        id: "demo-6",
        number: "06",
        title: "ตรวจคลิปก่อนโพสต์",
        timeLabel: "01:49",
        startSec: 109.53,
        summary: "ตรวจภาพและเสียง อนุมัติ และดูคลิปจริง 15 วินาที",
      },
      {
        id: "demo-7",
        number: "07",
        title: "คลิปขึ้นจริงบนแพลตฟอร์ม",
        timeLabel: "02:28",
        startSec: 148.8,
        summary: "ภาพโพสต์จริงบน TikTok, YouTube, Shopee Video, Facebook และ Instagram",
      },
      {
        id: "demo-8",
        number: "08",
        title: "ดูผลหลังโพสต์",
        timeLabel: "02:51",
        startSec: 171.5,
        summary: "ดูสถานะรายช่องทางและผลการโพสต์ของวัน",
      },
    ],
  },
  {
    id: "schedule-demo-v1.9.3",
    tabLabel: "ตั้งเวลาโพสต์ (01:56)",
    title: "ตั้งเวลาโพสต์ล่วงหน้า: ทำคลิปก่อน แล้วโพสต์เองตามเวลา",
    subtitle:
      "ใส่เวลาโพสต์ให้หนึ่งคลิป ดูปฏิทินทั้งสัปดาห์ จัดการงานที่เลยเวลา และตั้งรอบประจำทุกวัน",
    videoSrc: `${R2_PUBLIC_URL}/showcase/schedule-demo-v1.9.3.mp4`,
    posterSrc: "/showcase/schedule-demo-v1.9.3-poster.jpg",
    durationLabel: "01:56 นาที · 4 บท",
    resolutionLabel: "Full HD 1080p",
    chapters: [
      {
        id: "sched-1",
        number: "01",
        title: "ตั้งเวลาให้หนึ่งคลิป",
        timeLabel: "00:00",
        startSec: 0,
        summary: "ใส่เวลาโพสต์ในขั้นที่ 3 แล้วส่งเข้าคิว",
      },
      {
        id: "sched-2",
        number: "02",
        title: "คลิปเสร็จแล้วรอเวลา",
        timeLabel: "00:27",
        startSec: 27.83,
        summary: "ดูเวลาที่จะโพสต์ แก้เวลา และปฏิทินทั้งสัปดาห์",
      },
      {
        id: "sched-3",
        number: "03",
        title: "ถึงเวลา โปรแกรมโพสต์เอง",
        timeLabel: "00:51",
        startSec: 51.8,
        summary: "โพสต์เองตามเวลา และวิธีจัดการงานที่เลยเวลา",
      },
      {
        id: "sched-4",
        number: "04",
        title: "ตั้งรอบประจำทุกวัน",
        timeLabel: "01:20",
        startSec: 80.17,
        summary: "รอบโพสต์รายวัน เวลาที่ได้ผลดี และหลายสินค้า",
      },
    ],
  },
  {
    id: "android-guide-v0.9.28",
    tabLabel: "แอป Android (03:16)",
    title: "สอนใช้แอปมือถือ Android ตั้งแต่ติดตั้งจนโพสต์",
    subtitle:
      "ติดตั้งแอปจากหน้าเว็บ เริ่มทดลองฟรี 3 วัน สร้างคลิปแรก เลือกสไตล์จากการ์ดที่ขยับให้ดูจริง แล้วโพสต์หลายช่องทางจากมือถือเครื่องเดียว",
    videoSrc: `${R2_PUBLIC_URL}/showcase/android-guide-v0.9.28.mp4`,
    posterSrc: "/showcase/android-guide-v0.9.28-poster.jpg",
    durationLabel: "03:16 นาที · 5 บท",
    resolutionLabel: "Full HD 1080p",
    chapters: [
      {
        id: "android-guide-v0.9.28-ch-1",
        number: "01",
        title: "ดาวน์โหลดและติดตั้ง",
        timeLabel: "00:00",
        startSec: 0,
        summary: "โหลดแอปจากหน้าเว็บ และทำอย่างไรเมื่อ Play Protect บล็อกการติดตั้ง",
      },
      {
        id: "android-guide-v0.9.28-ch-2",
        number: "02",
        title: "เปิดใช้งานครั้งแรก",
        timeLabel: "00:35",
        startSec: 35.43,
        summary: "ใส่คีย์แอปมือถือหรือทดลองฟรี 3 วัน เตรียม 3 ข้อแรก และวิธีปลดบล็อกสิทธิ์ช่วยโพสต์",
      },
      {
        id: "android-guide-v0.9.28-ch-3",
        number: "03",
        title: "สร้างคลิปแรก",
        timeLabel: "01:15",
        startSec: 75.67,
        summary: "วางลิงก์สินค้า เลือกสไตล์จากการ์ดที่ขยับได้ ให้ Gemini เขียนบท กดสร้างคลิป และใช้เครดิต AI ที่ซื้อเพิ่ม",
      },
      {
        id: "android-guide-v0.9.28-ch-4",
        number: "04",
        title: "เพลง ชื่อบนคลิป และคลิปของเรา",
        timeLabel: "02:07",
        startSec: 127.57,
        summary: "ใส่เพลง แก้ชื่อบนคลิป ตัดหัวท้าย หรือใช้คลิปที่ถ่ายเอง",
      },
      {
        id: "android-guide-v0.9.28-ch-5",
        number: "05",
        title: "โพสต์ และขอความช่วยเหลือ",
        timeLabel: "02:36",
        startSec: 156,
        summary: "เลือกช่องทางโพสต์ ปักสินค้าใน Shopee Video ส่งเรื่องให้ทีมงาน และรับแจ้งเตือนเมื่อมีคำตอบ",
      },
    ],
  },
  {
    id: "setup-gemini-v1.9.3",
    tabLabel: "ติดตั้ง + คีย์ Gemini ฟรี (02:32)",
    title: "ติดตั้งครั้งแรกบน Windows และขอคีย์ Gemini ฟรี",
    subtitle:
      "ตั้งแต่ดาวน์โหลด ผ่านหน้าจอสีฟ้าของ Windows ตั้งค่า 4 ขั้น ขอคีย์ Gemini ฟรี จนเชื่อม Google Flow หรือ Meta AI พร้อมทำคลิปแรก",
    videoSrc: `${R2_PUBLIC_URL}/showcase/setup-gemini-v1.9.3.mp4`,
    posterSrc: "/showcase/setup-gemini-v1.9.3-poster.jpg",
    durationLabel: "02:32 นาที · 4 บท",
    resolutionLabel: "Full HD 1080p",
    chapters: [
      {
        id: "setup-gemini-v1.9.3-ch-1",
        number: "01",
        title: "ดาวน์โหลดและติดตั้ง",
        timeLabel: "00:00",
        startSec: 0,
        summary: "ผ่านหน้าจอสีฟ้าของ Windows แล้วใส่คีย์หรือใช้รุ่นทดลอง 3 วัน",
      },
      {
        id: "setup-gemini-v1.9.3-ch-2",
        number: "02",
        title: "ตัวช่วยตั้งค่าเริ่มต้น",
        timeLabel: "00:40",
        startSec: 40.73,
        summary: "ทำตามตัวช่วย 4 ขั้น ข้อไหนเรียบร้อยแล้วจะขึ้นคำว่าพร้อม",
      },
      {
        id: "setup-gemini-v1.9.3-ch-3",
        number: "03",
        title: "ขอคีย์ Gemini ฟรี",
        timeLabel: "01:12",
        startSec: 72.8,
        summary: "ขอคีย์จากเว็บ Google วางในโปรแกรม แล้วกดบันทึก",
      },
      {
        id: "setup-gemini-v1.9.3-ch-4",
        number: "04",
        title: "เชื่อม AI สร้างคลิป และตรวจเครื่อง",
        timeLabel: "01:46",
        startSec: 106.13,
        summary: "ล็อกอิน Google Flow หรือ Meta AI เปิดใช้เครดิต AI ที่ซื้อเพิ่ม และตรวจเครื่อง 6 รายการ",
      },
    ],
  },
  {
    id: "creative-studio-v1.9.3",
    tabLabel: "Creative Studio และตัดต่อ (02:55)",
    title: "ใช้ Creative Studio ใส่เสียงพากย์ เพลง ซับ สติกเกอร์ และโลโก้",
    subtitle:
      "ใช้คลิปที่มีอยู่แล้วทำคลิปใหม่ใน 6 ขั้น ไม่ใช้เครดิตทำวิดีโอและไม่มีลายน้ำ พร้อมให้ AI ตัดต่อให้ทั้งคลิป และวิธีใช้ ZenMix",
    videoSrc: `${R2_PUBLIC_URL}/showcase/creative-studio-v1.9.3.mp4`,
    posterSrc: "/showcase/creative-studio-v1.9.3-poster.jpg",
    durationLabel: "02:55 นาที · 5 บท",
    resolutionLabel: "Full HD 1080p",
    chapters: [
      {
        id: "creative-studio-v1.9.3-ch-1",
        number: "01",
        title: "เลือกคลิปและเขียนบท",
        timeLabel: "00:00",
        startSec: 0,
        summary: "เลือกคลิปได้ 1 ถึง 10 คลิป แล้วให้ AI เขียนบทหรือเขียนเอง",
      },
      {
        id: "creative-studio-v1.9.3-ch-2",
        number: "02",
        title: "เสียงพากย์ เพลง และซับ",
        timeLabel: "00:33",
        startSec: 33.6,
        summary: "ฟังตัวอย่างเสียงก่อนเลือก ปรับเพลงคลอ และจัดซับไตเติล",
      },
      {
        id: "creative-studio-v1.9.3-ch-3",
        number: "03",
        title: "สติกเกอร์ โลโก้ และสร้างคลิป",
        timeLabel: "01:03",
        startSec: 63.87,
        summary: "ใส่สติกเกอร์ ฉากคั่น การ์ดท้ายคลิป โลโก้ แล้วสร้างคลิปหรือส่งไปโพสต์",
      },
      {
        id: "creative-studio-v1.9.3-ch-4",
        number: "04",
        title: "ให้ AI ตัดต่อให้ทั้งคลิป",
        timeLabel: "02:00",
        startSec: 120.97,
        summary: "ใส่คลิปที่ถ่ายไว้ AI เขียนบท พากย์เสียง ใส่ซับและเพลง แล้วรอให้ตรวจในคิวงาน",
      },
      {
        id: "creative-studio-v1.9.3-ch-5",
        number: "05",
        title: "ZenMix และตัดต่อในคลังสื่อ",
        timeLabel: "02:28",
        startSec: 148.23,
        summary: "สลับภาพเป็นคลิปใหม่หลายแบบ และตัดต่อคลิปที่โปรแกรมสร้างให้",
      },
    ],
  },
  {
    id: "batch-shopee-v1.9.3",
    tabLabel: "หลายสินค้า + Shopee 6 ชิ้น (01:49)",
    title: "ทำคลิปทีเดียวหลายสินค้า และปัก Shopee Video ได้ 6 ชิ้น",
    subtitle:
      "เลือกสินค้าหลายชิ้น สั่งทำทั้งชุด ตั้งเวลาให้ทยอยโพสต์ แล้วปักสินค้าใน Shopee Video ได้สูงสุด 6 ชิ้นต่อคลิป",
    videoSrc: `${R2_PUBLIC_URL}/showcase/batch-shopee-v1.9.3.mp4`,
    posterSrc: "/showcase/batch-shopee-v1.9.3-poster.jpg",
    durationLabel: "01:49 นาที · 4 บท",
    resolutionLabel: "Full HD 1080p",
    chapters: [
      {
        id: "batch-shopee-v1.9.3-ch-1",
        number: "01",
        title: "เลือกสินค้าหลายชิ้น",
        timeLabel: "00:00",
        startSec: 0,
        summary: "ค้นหาสินค้า Shopee กรองค่าคอมมิชชัน แล้วติ๊กเลือกหลายชิ้น",
      },
      {
        id: "batch-shopee-v1.9.3-ch-2",
        number: "02",
        title: "ตั้งเวลาและสั่งสร้างทั้งชุด",
        timeLabel: "00:27",
        startSec: 27.13,
        summary: "ตั้งเวลางานแรกกับระยะห่าง ตรวจช่องทาง แล้วสร้างงานพร้อมกัน",
      },
      {
        id: "batch-shopee-v1.9.3-ch-3",
        number: "03",
        title: "ปักสินค้า 6 ชิ้นใน Shopee Video",
        timeLabel: "00:57",
        startSec: 57.53,
        summary: "วางลิงก์สินค้าเพิ่มได้อีก 5 ชิ้น บรรทัดละหนึ่งลิงก์",
      },
      {
        id: "batch-shopee-v1.9.3-ch-4",
        number: "04",
        title: "มือถือที่ใช้โพสต์ และยอดขาย",
        timeLabel: "01:25",
        startSec: 85.17,
        summary: "ต่อมือถือ Android ผ่านสาย USB หรือ Wi-Fi และดูค่าคอมมิชชัน",
      },
    ],
  },
  {
    id: "license-move-v1.9.3",
    tabLabel: "ซื้อคีย์และย้ายเครื่อง (01:39)",
    title: "วิธีซื้อคีย์ เช็กวันหมดอายุ และย้ายเครื่อง",
    subtitle:
      "เลือกแพ็กเกจให้ตรงกับอุปกรณ์ จ่ายแล้วรับคีย์บนหน้าจอ ใส่คีย์ในโปรแกรม เช็กวันหมดอายุ และย้ายไปเครื่องใหม่ด้วยตัวเอง",
    videoSrc: `${R2_PUBLIC_URL}/showcase/license-move-v1.9.3.mp4`,
    posterSrc: "/showcase/license-move-v1.9.3-poster.jpg",
    durationLabel: "01:39 นาที · 4 บท",
    resolutionLabel: "Full HD 1080p",
    chapters: [
      {
        id: "license-move-v1.9.3-ch-1",
        number: "01",
        title: "เลือกแพ็กเกจและซื้อคีย์",
        timeLabel: "00:00",
        startSec: 0,
        summary: "เลือกคอมหรือมือถือ จ่ายด้วยพร้อมเพย์หรือบัตร และต่ออายุคีย์เดิม",
      },
      {
        id: "license-move-v1.9.3-ch-2",
        number: "02",
        title: "ใส่คีย์ในโปรแกรม",
        timeLabel: "00:34",
        startSec: 34.77,
        summary: "วางคีย์ตอนเปิดครั้งแรก หรือใส่คีย์ใหม่แทนรุ่นทดลอง",
      },
      {
        id: "license-move-v1.9.3-ch-3",
        number: "03",
        title: "เช็กวันหมดอายุ และลืมคีย์",
        timeLabel: "00:51",
        startSec: 51.67,
        summary: "ดูอายุคีย์ในโปรแกรมหรือบนเว็บ และขอคีย์ซ้ำทางอีเมล",
      },
      {
        id: "license-move-v1.9.3-ch-4",
        number: "04",
        title: "ย้ายไปเครื่องใหม่",
        timeLabel: "01:13",
        startSec: 73.77,
        summary: "ถอด License ที่เครื่องเก่าก่อน ย้ายเองได้ 2 ครั้งในทุก 30 วัน",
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
      "Google Flow เลือกได้ 10 และ 15 วินาที ส่วน Meta AI เลือกได้ตั้งแต่ 10, 15, 20 และ 30 วินาที สามารถปิดเสียงพูด AI ใช้เพลง BGM ล้วนได้ พร้อมโหมดสินค้าล้วน ปรับแต่งพรีเซนเตอร์ สลับบัญชีสำรองอัตโนมัติ และตรวจคลิปเทียบสินค้าจริงก่อนโพสต์",
  },
  {
    id: "channels-and-mobile",
    question: "โพสต์ลงช่องทางไหนได้บ้าง ตั้งตารางรายวันและดูยอดขายได้ไหม?",
    answer:
      "โพสต์ได้ครบ Facebook Page/Profile/Groups, TikTok Studio (ตั้งเห็นเฉพาะฉันเทสต์ก่อน + ปักตะกร้า), IG Reels, YouTube Shorts, Threads และ Shopee Video ผ่านมือถือ Android (เชื่อมต่อได้ทั้ง USB และ Wi-Fi ช่วยกันโพสต์ได้หลายเครื่อง) พร้อมรายงานยอดขายและยอดวิวในหน้าเดียว",
  },
  {
    id: "android-standalone",
    question: "ไม่มีคอมพิวเตอร์ ใช้แอปมือถือ Android อย่างเดียวทำอะไรได้บ้าง?",
    answer:
      "ทำได้ครบในมือถือ Android 8.0 ขึ้นไปเครื่องเดียว: ค้นหาสินค้า Shopee วางลิงก์ หรือนำเข้า CSV สูงสุด 20 ลิงก์/รอบ ให้ AI (รองรับ 7 ค่าย) เขียนบทและตรวจคำเสี่ยง สร้างคลิป 10–30 วิ ด้วย Google Flow / Meta AI หรือรูปโฆษณา 9:16 ตัดต่อใส่เพลง BGM แล้วจัดคิวช่วยโพสต์ 6 ช่องทาง (Shopee Video ปักหลายชิ้น + Sub ID, TikTok Showcase, Facebook Reels/กลุ่ม, IG Reels, YouTube Shorts) พร้อมเลือกหยุดให้ตรวจก่อนกดโพสต์ได้ ทดลองใช้ฟรี 3 วันไม่ต้องผูกบัตร (คีย์มือถือแยกจากคีย์ Windows)",
  },
  {
    id: "license-update",
    question: "ซื้อ/ต่ออายุหรือย้ายเครื่องเองได้ไหม และถ้าเจอปัญหาติดต่อใคร?",
    answer:
      "ซื้อคีย์ใหม่หรือต่ออายุคีย์เดิมผ่าน QR พร้อมเพย์หรือบัตรได้จากในโปรแกรมและบนหน้าเว็บ (วันคงเหลือไม่หาย) เช็กวันหมดอายุ สิทธิ์ย้ายเครื่อง หรือส่งคีย์เข้าอีเมลเองได้ตลอดเวลา ย้ายสิทธิ์เองได้ 2 ครั้งต่อ 30 วัน หากติดปัญหากดส่งข้อมูลให้ทีมงานใน 1 คลิก หรือทัก LINE @845lmspf ได้เลยครับ",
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
    limitsText: "50 เครดิต/วัน + รายเดือน 0 / 200 / 1,000 / 10,000 / 25,000 | Omni 1.2 Flash 720p: 3 เครดิต/วิ (1–10 วิ) + 6 เครดิต/วิ (11–15 วิ) | รูป 0 เครดิต",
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
    badge: "Batch 500 งาน · ผลิตหนัก",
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
