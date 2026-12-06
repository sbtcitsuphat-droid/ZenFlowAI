export const DOWNLOAD_URL =
  "https://pub-3ac1f53135e1429db9c3d3a0bd540314.r2.dev/ZenFlowAI_Trial_3Days_v1.7.31.exe";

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

export const HERO_METRICS: StatMetric[] = [
  {
    value: "4+",
    label: "ช่องทางโพสต์",
    detail: "FB Page/Profile · TikTok · Shopee",
  },
  {
    value: "10",
    label: "ค่าย AI คิดบท/แคปชั่น",
    detail: "สลับคีย์ & สำรองอัตโนมัติ",
  },
  {
    value: "2",
    label: "เอนจินสร้างวิดีโอ AI",
    detail: "Google Flow & Meta Vibes",
  },
  {
    value: "3",
    label: "เอนจินรูปโฆษณา AI",
    detail: "ChatGPT · Gemini · Muse",
  },
  {
    value: "200",
    label: "สร้างงานแบบชุดสูงสุด",
    detail: "พร้อมตั้งเวลาเหลื่อมกัน",
  },
];

export const JOB_MODES: JobModeSpec[] = [
  {
    id: "reels",
    title: "วิดีโอ Reels (9:16)",
    badge: "ยอดนิยม",
    description: "สร้างคลิปสั้นแนวตั้ง 1080×1920 พร้อมเสียงพูด/พากย์ภาษาไทยตามบท",
    bullets: [
      "เลือกได้ทั้งคลิปเดียวต่อเนื่อง 15 วินาที หรือหลายฉากตัดต่อ 4 ซีน",
      "สร้างภาพปกคลิป Reels (Cover) อัตโนมัติจากเฟรมจริง + รูปสินค้า",
      "ล็อกเสียงพากย์ไทยและบรรจุภัณฑ์สินค้าให้ตรงของจริง",
    ],
  },
  {
    id: "photo",
    title: "รูปภาพโฆษณา AI",
    badge: "Photo Post",
    description: "สร้างโปสเตอร์โฆษณาแนวตั้ง 9:16 ระดับสตูดิโอด้วย Master Prompt V4",
    bullets: [
      "รองรับทั้งโหมดสินค้า + พรีเซนเตอร์ และโหมดสินค้าล้วน",
      "แนบแยก Reference A (สินค้า) + Reference B (พรีเซนเตอร์)",
      "คิดแคปชั่นขายของพร้อมแฮชแท็กและลิงก์ Affiliate อัตโนมัติ",
    ],
  },
  {
    id: "all-in-one",
    title: "ทำทั้งสองอย่าง",
    badge: "All-in-One",
    description: "สร้างทั้งวิดีโอ Reels + ปกคลิป + รูปโฆษณา AI ในคิวงานเดียว",
    bullets: [
      "เตรียมรูปโฆษณาคู่ขนานเบื้องหลังเพื่อประหยัดเวลารวม",
      "โพสต์แยกทั้งโพสต์ Reels และโพสต์รูปภาพลงเพจได้ครบในรอบเดียว",
      "ตั้งเวลาเริ่มโพสต์ + เว้นระยะห่าง (นาที) แบบเหลื่อมเวลาอัตโนมัติ",
    ],
  },
  {
    id: "ready-media",
    title: "โหมดอัปโหลดสื่อสำเร็จรูป",
    badge: "Ready Media Mode",
    description: "อัปโหลดคลิปวิดีโอ (.mp4) หรือรูปโฆษณาที่มีอยู่แล้วได้หลายไฟล์พร้อมกัน",
    bullets: [
      "ข้ามขั้นเรนเดอร์ AI และเข้าสู่ขั้นคิดแคปชั่น/โพสต์ทันที",
      "ตั้งเวลาเริ่มต้นและระยะห่างระหว่างงาน (นาที) อัตโนมัติ",
      "ช่วยลดเวลารันงานและประหยัดเครดิต AI",
    ],
  },
];

export const AI_PROVIDERS: string[] = [
  "Gemini (Multi-Key)",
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
    badge: "Catalog · Batch 200",
    title: "ตลาดสินค้า Shopee & สร้างงานแบบชุด 200 รายการ",
    description:
      "ดึงสินค้า Shopee แบบแบ่งหน้า ค้นหาทั้งเว็บ กรองค่าคอมขั้นต่ำ (%) วางหลายลิงก์/นำเข้า CSV แปลงลิงก์สั้น s.shopee.co.th และเช็กงานซ้ำ 7 วัน",
  },
  {
    id: "ai-script-filter",
    badge: "10 ค่าย AI · ไม่สะดุด",
    title: "คัดกรองภาพ 2 ชั้น & คิดบทด้วย 10 ค่าย AI",
    description:
      "Dual-Layer Image Filter ตัดแบนเนอร์รกและครอปบรรจุภัณฑ์ (*_focus.jpg) พร้อม Multi-Key Rotation & Auto-Fallback ทันทีเมื่อเจอ 429 หรือโควต้าหมด",
  },
  {
    id: "video-multipool",
    badge: "Multi-Pool 9:16",
    title: "AI สร้างวิดีโอ Google Flow & Meta Vibes",
    description:
      "เรนเดอร์วิดีโอ 1080×1920 ล็อกเสียงไทยและบรรจุภัณฑ์ รองรับคลังหลายบัญชีสลับอัตโนมัติเมื่อเครดิตหมด และลองใหม่แบบถอดพรีเซนเตอร์เมื่อติด Safety Block",
  },
  {
    id: "image-master",
    badge: "3 Image Engines",
    title: "รูปโฆษณา Master Prompt V4 & ปกคลิป Reels",
    description:
      "สร้างภาพโฆษณา 9:16 ผ่าน ChatGPT (Web/API), Gemini และ Muse Image พร้อมคลังพรีเซนเตอร์ (นางแบบ/นายแบบ/อัปโหลดเอง) และ Reels Cover Generator",
  },
  {
    id: "ffmpeg-review",
    badge: "QC Control · FFmpeg",
    title: "Review Gate & เครื่องมือตัดต่อวิดีโอในตัว",
    description:
      "หยุดรอตรวจแก้ไขแคปชั่น/Regenerate ย้อนเวอร์ชันได้ พร้อม FFmpeg ตัดต่อสูงสุด 10 ช่วง ปรับสปีด 0.5x–2.0x Text Overlay 5 ชุด BGM Auto-Duck และจับเฟรมทำปก",
  },
  {
    id: "dashboard-security",
    badge: "Real-Time · Live View",
    title: "Dashboard 12 สัปดาห์, Live Browser View & ความปลอดภัย",
    description:
      "กราฟ Heatmap 12 สัปดาห์, Job Preflight, Pause/Resume Queue, Live Browser View, แจ้งเตือน Discord/Telegram, Auto-Update อัตโนมัติ และ Backup/Auto-Prune",
  },
];

export const PLATFORM_SPECS: PlatformSpec[] = [
  {
    id: "fb-page",
    name: "Facebook Page",
    publishMethod: "อัตโนมัติ (Reels + รูปโฆษณา)",
    productLink: "คอมเมนต์แรกลิงก์ Affiliate",
    safetyControl: "โควต้าต่อวันต่อเพจ + Jitter",
  },
  {
    id: "fb-profile",
    name: "Facebook Profile",
    publishMethod: "อัตโนมัติ (Reels + รูปโฆษณา)",
    productLink: "แคปชัน + ลิงก์ขายของ",
    safetyControl: "แยก Chrome Profile ถาวร",
  },
  {
    id: "tiktok-studio",
    name: "TikTok Studio",
    publishMethod: "อัตโนมัติ (ตั้งเวลาล่วงหน้า 10 วัน)",
    productLink: "ผูกตะกร้า TikTok Shop อัตโนมัติ",
    safetyControl: "แยก Chrome Profile ถาวร",
  },
  {
    id: "shopee-video",
    name: "Shopee Video",
    publishMethod: "โหมดเว็บ & Android USB (ADB)",
    productLink: "ผูกสินค้า Shopee Affiliate อัตโนมัติ",
    safetyControl: "คุมหน้าจอมือถือสด (ADB Screen)",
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
      "ใช้ได้ครบทุกฟีเจอร์ใน ZenFlowAI",
      "อัปเดตเวอร์ชันใหม่อัตโนมัติฟรี",
      "1 คีย์ใช้งานได้ 1 เครื่อง Windows",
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
      "ใช้ได้ครบทุกฟีเจอร์ใน ZenFlowAI",
      "ประหยัด 480 บาท เทียบ 1 เดือน",
      "ได้อัปเดตฟรีตลอดอายุแพ็กเกจ",
      "1 คีย์ใช้งานได้ 1 เครื่อง Windows",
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
      "ใช้ได้ครบทุกฟีเจอร์ใน ZenFlowAI",
      "ประหยัด 850 บาท เทียบ 1 เดือน",
      "ได้อัปเดตฟรีตลอดอายุแพ็กเกจ",
      "1 คีย์ใช้งานได้ 1 เครื่อง Windows",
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
      "1 คีย์ใช้งานได้ 1 เครื่อง Windows",
      "ย้ายเครื่องได้เมื่อเปลี่ยนคอม (ทักทีมงาน)",
    ],
  },
];

export const GUIDE_STEPS: GuideStep[] = [
  {
    id: "step-1",
    tabLabel: "STEP 1 · สินค้า",
    heading: "วางลิงก์ Shopee เลือกจากคลังสินค้า หรือกรอกข้อมูลเอง",
    summary:
      "กดปุ่มส้ม + สร้างงานใหม่ แล้ววางลิงก์สินค้า Shopee กด “ดึงข้อมูลสินค้า” ระบบจะดึงชื่อ ราคา และรูปสินค้าให้ หรือเลือกจากสินค้าที่บันทึกไว้ ส่วนสินค้านอก Shopee กรอกข้อมูลและอัปโหลดรูปเองได้",
    checklist: [
      "ค้นหาจาก Shopee Affiliate กรองค่าคอมขั้นต่ำ และซ่อนสินค้าที่สร้างแล้วใน 7 วัน เพื่อไม่ให้ทำสินค้าซ้ำ",
      "ติ๊กเลือกหลายสินค้าแล้วกดปุ่มลอย “สร้างงาน N รายการ” สร้างแบบชุดได้สูงสุด 200 งานต่อครั้ง",
      "ใส่ข้อมูลเพิ่มเติมสำหรับ AI (ไม่บังคับ) เช่น แบรนด์ วัสดุ ขนาด หรือโปรโมชันจริง เพื่อให้ AI เขียนบทแม่นขึ้น",
    ],
  },
  {
    id: "step-2",
    tabLabel: "STEP 2 · ผลลัพธ์ที่ต้องการ",
    heading: "เลือกว่าจะได้วิดีโอ Reels รูปโฆษณา หรือทั้งสองอย่าง",
    summary:
      "เลือกรูปแบบผลลัพธ์ แล้วเลือกตัวสร้าง AI (เช่น Google Flow) และวิธีโพสต์ คือ “ตรวจและอนุมัติก่อนโพสต์” (แนะนำสำหรับมือใหม่) หรือโพสต์อัตโนมัติทันทีเมื่อเสร็จ",
    checklist: [
      "วิดีโอ Reels: คลิปแนวตั้ง 9:16 ยาว 15 วินาที พร้อมเสียงพากย์ไทยและรูปปก",
      "รูปโฆษณา: รูปโฆษณา AI แนวตั้ง 9:16 หรือเลือก “วิดีโอ + รูปโฆษณา” เพื่อได้ทั้งสองอย่างในงานเดียว",
      "มีไฟล์รูปหรือวิดีโอพร้อมโพสต์อยู่แล้ว ใช้ “ใช้คลิป / รูปของฉัน” เพื่อข้ามขั้น AI (คลิปของคุณไม่ติดป้าย AI เป็นค่าเริ่มต้น) และบันทึกพรีเซ็ตได้",
    ],
  },
  {
    id: "step-3",
    tabLabel: "STEP 3 · เนื้อหาและสไตล์ (ไม่บังคับ)",
    heading: "เลือกพรีเซนเตอร์ สไตล์การเล่าเรื่อง และสั่งเพิ่มเติมให้ AI",
    summary:
      "ขั้นนี้ข้ามได้ ระบบจะใช้ค่าเริ่มต้นให้ ถ้าต้องการปรับ เลือกนายแบบหรือนางแบบที่จะปรากฏในคลิป เลือกสไตล์ และพิมพ์คำสั่งเพิ่มเติมได้",
    checklist: [
      "พรีเซนเตอร์ สไตล์ และลายน้ำที่ใช้บ่อย เก็บไว้ใช้ซ้ำได้ที่เมนู “คลังตั้งต้น”",
      "AI ตัวหลักคิดบทพากย์ สคริปต์ และแคปชันให้ รองรับ 10 ค่าย พร้อมสลับคีย์และ Auto Fallback เมื่อโควตาเต็ม",
      "ไม่ต้องตั้งอะไรเพิ่มก็สร้างงานได้ทันที ด้วยค่าเริ่มต้นของระบบ",
    ],
  },
  {
    id: "step-4",
    tabLabel: "STEP 4 · ช่องทางโพสต์และป้าย AI",
    heading: "เปิดหรือปิดช่องทางโพสต์ของงานนี้ และตรวจป้าย AI (Made with AI)",
    summary:
      "เปิดสวิตช์ช่องทางที่ต้องการสำหรับงานนี้ ป้ายสีเขียวด้านบนบอกว่าเปิดอยู่กี่ช่องทาง ถ้าปิดทุกช่องทาง ระบบจะสร้างไฟล์ไว้ให้ดาวน์โหลดไปโพสต์เอง",
    checklist: [
      "Facebook Page เลือกเพจที่จะโพสต์ ส่วน TikTok Studio ใส่ชื่อสินค้าหรือ Product ID เพื่อปักตะกร้า TikTok Shop ได้",
      "กล่อง “ป้าย AI (Made with AI)” เลือกได้ 3 แบบ (อัตโนมัติ / ติดป้าย / ไม่ติดป้าย) และระบบติดป้ายให้ตามแบบของแต่ละแพลตฟอร์ม",
      "ลิงก์ Affiliate วางในคอมเมนต์แรกให้อัตโนมัติ ช่องทางที่ยังไม่เชื่อมบัญชีจะมีแถบเตือนสีส้ม",
    ],
  },
  {
    id: "step-5",
    tabLabel: "STEP 5 · ตรวจและสร้างงาน",
    heading: "ตรวจสรุปงานอีกครั้ง แล้วกดสร้างงานและส่งเข้าคิว",
    summary:
      "ตรวจสินค้า ผลลัพธ์ โมเดล ช่องทาง และวิธีโพสต์ แล้วกด “สร้างงานและส่งเข้าคิว” งานจะเข้าไปที่ ติดตามงาน → คิวงาน ทันที ดูความคืบหน้าแบบสดได้",
    checklist: [
      "ดูความคืบหน้า Prompt → สร้างวิดีโอ → รวมคลิป → โพสต์ พร้อมแท็บ “ต้องแก้ไข” ที่บอกวิธีแก้เป็นภาษาไทยและปุ่มสลับเอนจินทันที",
      "ถ้าเลือกตรวจก่อนโพสต์ กด “ตรวจและแก้ไขงาน” เช็กวิดีโอ แก้แคปชัน หรือเปลี่ยนรูปปก แล้วกด “อนุมัติให้โพสต์”",
      "ระบบโพสต์ตามช่วงเวลา โควตาต่อวัน และ Cooldown ที่ตั้งไว้ ส่งออกรายการงานเป็นไฟล์ CSV ได้",
    ],
  },
];
export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: "windows-support",
    question: "ZenFlowAI ใช้งานบนระบบไหนได้บ้าง?",
    answer:
      "ZenFlowAI เป็นโปรแกรมสตูดิโออัตโนมัติบน Windows (Windows 10/11) ที่รวมทุกขั้นตอนไว้ในหน้าเดียว พร้อมแยก Chrome Profile ถาวรสำหรับ Google Flow, Meta AI, Shopee, Facebook, TikTok Studio และ ChatGPT",
  },
  {
    id: "multi-key",
    question: "ระบบสลับคีย์ AI (Multi-Key Rotation & Auto-Fallback) ทำงานอย่างไร?",
    answer:
      "โปรแกรมรองรับ 10 ค่าย AI ชั้นนำ (เช่น Gemini Multi-Key, OpenRouter, DeepSeek, OpenAI, Claude, Typhoon, Qwen, Grok, Cloudflare AI, KIE AI) โดยคูลดาวน์แยกตามคู่ API Key + Model และสลับคีย์หรือค่ายสำรองอัตโนมัติทันทีเมื่อเจอ 429 หรือโควต้าหมด",
  },
  {
    id: "multi-pool",
    question: "Google Flow & Meta Vibes Multi-Pool ช่วยเรื่องอะไร?",
    answer:
      "รองรับคลังหลายบัญชี (Multi-Account Pool) เพื่อสลับบัญชีอัตโนมัติเมื่อเครดิตหมด อนุมัติเครดิตอัตโนมัติ และลองใหม่แบบถอดพรีเซนเตอร์ทันทีหากติด Safety Block พร้อม Failover สลับเอนจินให้เบื้องหลัง",
  },
  {
    id: "android-usb",
    question: "การโพสต์ Shopee Video ผ่าน Android USB Automation ทำอย่างไร?",
    answer:
      "เชื่อมต่อมือถือ Android ผ่านสาย USB แล้วดูและคลิกควบคุมหน้าจอมือถือสด (ADB Screen) จากในโปรแกรมได้ทันที เพื่อผูกสินค้า Shopee Affiliate และโพสต์คลิปอัตโนมัติ",
  },
  {
    id: "license-update",
    question: "ระบบความปลอดภัย License และ Auto-Update ทำงานอย่างไร?",
    answer:
      "โปรแกรมปิดบังความลับ API Key / Token ทุกจุด ล็อกสิทธิ์ License Key ผูกเครื่อง (Trial / PRO) พร้อมระบบ Auto-Update อัปเดตเวอร์ชันใหม่อัตโนมัติ รวมถึง Backup & Auto-Prune ล้างไฟล์เก่าตามจำนวนวันที่กำหนด",
  },
];
