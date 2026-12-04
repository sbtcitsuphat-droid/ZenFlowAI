export type PromptCategoryId =
  | "all"
  | "hook"
  | "script"
  | "caption"
  | "image"
  | "video"
  | "plan";

export interface PromptCategory {
  id: PromptCategoryId;
  label: string;
}

export interface PromptItem {
  id: number;
  category: Exclude<PromptCategoryId, "all">;
  title: string;
  template: string;
  toolHint: string;
}

export const PROMPT_CATEGORIES: PromptCategory[] = [
  { id: "all", label: "ทั้งหมด" },
  { id: "hook", label: "ฮุกเปิดคลิป" },
  { id: "script", label: "สคริปต์ 15 วิ" },
  { id: "caption", label: "แคปชัน" },
  { id: "image", label: "รูปโฆษณา" },
  { id: "video", label: "คลิป AI" },
  { id: "plan", label: "คัดสินค้า/วางแผน" },
];

export const PROMPT_ITEMS: PromptItem[] = [
  {
    id: 1,
    category: "hook",
    title: "ฮุก 10 แบบ เปิดด้วยปัญหา",
    template:
      "เขียนประโยคเปิดคลิปสั้น 3 วินาที 10 แบบ สำหรับคลิปแนะนำ [สินค้า] ทุกประโยคต้องเริ่มด้วยปัญหาที่ [กลุ่มลูกค้า] เจอจริงในชีวิตประจำวัน ภาษาพูดไทย กระชับ ไม่เกิน 15 คำ ไม่ใช้คำโอ้อวดเกินจริง",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 2,
    category: "hook",
    title: "ฮุกเปิดด้วยราคา",
    template:
      "เขียนฮุกเปิดคลิป 8 แบบที่ใช้ราคา [ราคา] ของ [สินค้า] เป็นจุดดึงความสนใจ เช่น เทียบกับของที่ราคาแพงกว่า หรือเทียบกับค่าใช้จ่ายรายวัน ภาษาไทยเป็นกันเอง แต่ละอันไม่เกิน 12 คำ",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 3,
    category: "hook",
    title: "ฮุกแบบ 'ไม่รู้มาก่อนว่า...'",
    template:
      "เขียนฮุก 10 แบบ ขึ้นต้นด้วย 'ไม่รู้มาก่อนเลยว่า...' หรือ 'ทำไมไม่มีใครบอก...' เกี่ยวกับ [สินค้า] ที่มีจุดเด่น [จุดเด่น] ให้ฟังเป็นธรรมชาติเหมือนคนเล่าให้เพื่อนฟัง",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 4,
    category: "hook",
    title: "ฮุกเปรียบเทียบก่อน/หลัง",
    template:
      "เขียนฮุก 8 แบบสำหรับคลิป before/after ของ [สินค้า] บอกภาพ 'ก่อนใช้' ที่ [กลุ่มลูกค้า] คุ้นเคย แล้วตัดไป 'หลังใช้' ภาษาไทยสั้น กระชับ เหมาะกับขึ้นตัวหนังสือบนจอ",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 5,
    category: "hook",
    title: "ฮุกตั้งคำถาม",
    template:
      "เขียนคำถามเปิดคลิป 10 ข้อ ที่ทำให้ [กลุ่มลูกค้า] อยากดูต่อว่าคำตอบคืออะไร เกี่ยวกับ [สินค้า] คำถามต้องตอบได้ภายในคลิป 15 วินาที",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 6,
    category: "hook",
    title: "ฮุกตัวหนังสือบนจอ",
    template:
      "คิดข้อความขึ้นจอ 3 วินาทีแรก 10 แบบ สำหรับคลิป [สินค้า] ตัวอักษรไม่เกิน 6 คำ ต้องอ่านทันใน 2 วินาที ใช้อีโมจิได้ 1 ตัว",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 7,
    category: "hook",
    title: "ฮุกแบบ POV",
    template:
      "เขียนฮุกแบบ 'POV: ...' 8 แบบ สำหรับคลิป [สินค้า] เล่าสถานการณ์ที่ [กลุ่มลูกค้า] อินทันที ภาษาวัยรุ่นไทย ไม่หยาบ",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 8,
    category: "hook",
    title: "ฮุกเทรนด์ 3 ข้อ",
    template:
      "เขียนฮุกแบบ '3 เหตุผลที่...' หรือ '3 อย่างที่...' 6 แบบ สำหรับ [สินค้า] โดยอิงจุดเด่น [จุดเด่น] แล้วเขียนเหตุผล 3 ข้อสั้นๆ ของแต่ละแบบด้วย",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 9,
    category: "script",
    title: "สคริปต์ 15 วิ แบบปัญหา → ทางแก้",
    template:
      "เขียนสคริปต์คลิปแนวตั้ง 15 วินาที ขาย [สินค้า] ราคา [ราคา] สำหรับ [กลุ่มลูกค้า]\nโครงสร้าง: 0-3 วิ ปัญหา / 3-10 วิ สินค้าแก้ยังไง (ใช้จุดเด่น [จุดเด่น]) / 10-15 วิ ชวนกดตะกร้า\nแยกเป็นตาราง: วินาที | ภาพที่ต้องถ่าย | เสียงพูด | ตัวหนังสือบนจอ",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 10,
    category: "script",
    title: "สคริปต์ไม่โชว์หน้า",
    template:
      "เขียนสคริปต์ 15 วินาที แบบไม่ต้องโชว์หน้า ใช้แค่ภาพมือกับตัวสินค้า [สินค้า] บอกมุมกล้องทีละช็อต และเสียงพากย์ภาษาไทยสั้นๆ จบด้วยการชวนดูตะกร้า",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 11,
    category: "script",
    title: "สคริปต์ 3 แบบ ทดสอบ A/B",
    template:
      "เขียนสคริปต์ 15 วินาทีของ [สินค้า] 3 เวอร์ชัน: A เปิดด้วยปัญหา, B เปิดด้วยราคา [ราคา], C เปิดด้วยการสาธิตใช้งาน แต่ละเวอร์ชันบอกฮุก เนื้อหา และคำชวนซื้อ เพื่อเอาไปโพสต์เทียบกันว่าแบบไหนได้ผล",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 12,
    category: "script",
    title: "สคริปต์รีวิวแบบซื่อตรง",
    template:
      "เขียนสคริปต์แนะนำ [สินค้า] 20 วินาที แบบตรงไปตรงมา บอกทั้งข้อดี ([จุดเด่น]) และข้อที่ควรรู้ก่อนซื้อ 1 ข้อ เหมาะกับใคร ไม่เหมาะกับใคร ห้ามอ้างว่าเคยใช้จริง",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 13,
    category: "script",
    title: "สคริปต์เล่าเรื่องสั้น",
    template:
      "เขียนเรื่องสั้น 15 วินาทีของ [กลุ่มลูกค้า] ที่เจอปัญหาในชีวิตจริง แล้วเจอ [สินค้า] ช่วยได้ จบแบบอบอุ่นหรือขำๆ บอกฉากทีละช็อต",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 14,
    category: "script",
    title: "สคริปต์ 5 ไอเดียใช้งาน",
    template:
      "เขียนสคริปต์ 15 วินาที '5 วิธีใช้ [สินค้า] ที่หลายคนไม่รู้' แต่ละวิธีใช้ภาพ 2-3 วินาที เขียนข้อความขึ้นจอสั้นๆ ทุกช็อต",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 15,
    category: "script",
    title: "สคริปต์พากย์เสียง AI",
    template:
      "เขียนบทพากย์ภาษาไทยความยาวพูดได้ใน 15 วินาที (ประมาณ 45-55 พยางค์) สำหรับ [สินค้า] น้ำเสียงเป็นกันเอง เว้นจังหวะด้วยเครื่องหมาย … เพื่อให้ AI อ่านเป็นธรรมชาติ",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 16,
    category: "caption",
    title: "แคปชัน Facebook Reels",
    template:
      "เขียนแคปชันโพสต์ Facebook Reels ขาย [สินค้า] ราคา [ราคา] จุดเด่น [จุดเด่น] สำหรับ [กลุ่มลูกค้า]\nบรรทัดแรกดึงความสนใจ / 2-3 บรรทัดบอกประโยชน์ / บรรทัดสุดท้ายชวนกดลิงก์ในคอมเมนต์ ใส่อีโมจิพอดี และแฮชแท็กไทย 5 อัน",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 17,
    category: "caption",
    title: "แคปชัน TikTok สั้น",
    template:
      "เขียนแคปชัน TikTok สำหรับ [สินค้า] 5 แบบ แต่ละแบบไม่เกิน 100 ตัวอักษร พร้อมแฮชแท็ก 4 อัน (ผสมแท็กกว้างและแท็กเฉพาะสินค้า) ชวนกดตะกร้า",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 18,
    category: "caption",
    title: "คอมเมนต์ปักลิงก์",
    template:
      "เขียนข้อความคอมเมนต์แรกสำหรับปักลิงก์สินค้า [สินค้า] 5 แบบ สั้น ชวนกด ไม่ดูเป็นสแปม เว้นที่ใส่ลิงก์ไว้ท้ายข้อความเป็น [ลิงก์]",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 19,
    category: "caption",
    title: "ตอบคอมเมนต์ลูกค้า",
    template:
      "ลูกค้าถามใต้คลิป [สินค้า] เขียนคำตอบสุภาพ สั้น เป็นกันเอง สำหรับคำถามเหล่านี้: 'ราคาเท่าไหร่' 'ใช้ดีจริงไหม' 'ส่งเร็วไหม' 'มีโค้ดลดไหม' 'ซื้อตรงไหน' โดยไม่รับรองเกินจริง",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 20,
    category: "caption",
    title: "แฮชแท็ก 30 อัน",
    template:
      "คิดแฮชแท็กภาษาไทยและอังกฤษ 30 อันสำหรับ [สินค้า] แบ่ง 3 กลุ่ม: แท็กใหญ่ (คนค้นเยอะ), แท็กกลาง, แท็กเฉพาะ (กลุ่ม [กลุ่มลูกค้า]) แนะนำชุดละ 5 อันที่ใช้คู่กันได้",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 21,
    category: "caption",
    title: "แคปชันแบบรวมสินค้า",
    template:
      "เขียนแคปชันโพสต์ 'รวม 5 ของน่าใช้สำหรับ [กลุ่มลูกค้า]' โดยมี [สินค้า] เป็นตัวหลัก เว้นที่ใส่สินค้าอื่นอีก 4 ชิ้นเป็น [สินค้า 2] ถึง [สินค้า 5] แต่ละชิ้นบอกประโยชน์ 1 บรรทัด",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 22,
    category: "image",
    title: "รูปสินค้าในครัวจริง",
    template:
      "Product advertising photo, vertical 9:16. Use the attached photo of [สินค้า] exactly as shown — keep its shape, colors, logo and text unchanged. Place it on a clean modern Thai home kitchen counter, soft morning window light, shallow depth of field, realistic, high detail, no extra text.",
    toolHint: "ChatGPT ทำรูป / Gemini (แนบรูปสินค้า)",
  },
  {
    id: 23,
    category: "image",
    title: "รูปขาวสะอาดแบบ E-commerce",
    template:
      "Clean e-commerce hero image, vertical 9:16, pure white seamless background, soft studio lighting with gentle shadow. Keep the attached [สินค้า] exactly as in the reference photo. Leave empty space at the top for a headline. Photorealistic.",
    toolHint: "ChatGPT ทำรูป / Gemini (แนบรูปสินค้า)",
  },
  {
    id: 24,
    category: "image",
    title: "รูปมีคนกำลังใช้งาน",
    template:
      "Lifestyle advertising photo, vertical 9:16: a Thai person who looks like [กลุ่มลูกค้า] naturally using [สินค้า] at home, candid moment, warm light, product clearly visible and identical to the attached reference. Realistic photo, not illustration.",
    toolHint: "ChatGPT ทำรูป (แนบรูปสินค้า)",
  },
  {
    id: 25,
    category: "image",
    title: "รูปปกคลิปมีพาดหัว",
    template:
      "Vertical 9:16 video cover. The attached [สินค้า] large in the center, bold Thai headline at the top that reads \"[สินค้า] ราคา [ราคา]\", bright energetic background in orange tones, clean layout, high contrast, easy to read on a phone.",
    toolHint: "ChatGPT ทำรูป (แนบรูปสินค้า)",
  },
  {
    id: 26,
    category: "image",
    title: "รูป Before / After",
    template:
      "Split vertical 9:16 image, left side labeled \"ก่อน\" showing the everyday problem that [สินค้า] solves, right side labeled \"หลัง\" showing the result using the attached [สินค้า]. Realistic photography, consistent lighting, Thai labels only.",
    toolHint: "ChatGPT ทำรูป (แนบรูปสินค้า)",
  },
  {
    id: 27,
    category: "image",
    title: "รูปโชว์จุดเด่น 3 ข้อ",
    template:
      "Vertical 9:16 infographic ad: the attached [สินค้า] on the right, three short Thai callouts with simple icons on the left describing: [จุดเด่น]. Modern minimal style, white and orange palette, legible Thai text.",
    toolHint: "ChatGPT ทำรูป (แนบรูปสินค้า)",
  },
  {
    id: 28,
    category: "image",
    title: "รูปแฟลตเลย์บนโต๊ะ",
    template:
      "Top-down flat lay photo, vertical 9:16, the attached [สินค้า] arranged with a few related everyday props on a light wooden table, natural daylight, styled like a Thai lifestyle magazine, product unchanged from reference.",
    toolHint: "ChatGPT ทำรูป / Gemini (แนบรูปสินค้า)",
  },
  {
    id: 29,
    category: "image",
    title: "รูปบรรยากาศเทศกาล",
    template:
      "Seasonal promotion image, vertical 9:16, the attached [สินค้า] in a festive Thai setting (change the season to fit: New Year, Songkran, 11.11), tasteful decorations, product sharp and unchanged, space at the bottom for price \"[ราคา]\".",
    toolHint: "ChatGPT ทำรูป (แนบรูปสินค้า)",
  },
  {
    id: 30,
    category: "image",
    title: "แก้รูปสินค้าให้สวยขึ้น",
    template:
      "Improve this product photo for advertising: keep the [สินค้า] itself exactly the same, remove clutter from the background, fix lighting and white balance, make it look professional, output vertical 9:16.",
    toolHint: "ChatGPT ทำรูป (แนบรูปสินค้า)",
  },
  {
    id: 31,
    category: "image",
    title: "รูปเทียบขนาดกับมือ",
    template:
      "Realistic vertical 9:16 photo of a hand holding the attached [สินค้า] to show its real size, neutral background, soft light, product identical to the reference, no text.",
    toolHint: "ChatGPT ทำรูป (แนบรูปสินค้า)",
  },
  {
    id: 32,
    category: "video",
    title: "คลิปสินค้าหมุนโชว์",
    template:
      "Vertical 9:16 video, 8 seconds. Slow 360° turntable rotation of the [สินค้า] from the reference image on a clean studio surface, soft reflections, cinematic lighting, smooth camera, product shape and colors unchanged.",
    toolHint: "Google Flow / Veo (แนบรูปสินค้า)",
  },
  {
    id: 33,
    category: "video",
    title: "คลิปมือหยิบใช้งาน",
    template:
      "Vertical 9:16 video, 8 seconds, realistic. A hand picks up the [สินค้า] from a kitchen counter and demonstrates its main use: [จุดเด่น]. Natural motion, close-up shots, warm home lighting, no text, product identical to reference.",
    toolHint: "Google Flow / Veo (แนบรูปสินค้า)",
  },
  {
    id: 34,
    category: "video",
    title: "คลิปเปิดกล่อง",
    template:
      "Vertical 9:16 unboxing video, 8 seconds: hands open a simple box and reveal the [สินค้า], camera pushes in slowly, satisfying sound-design feel, bright clean table, realistic.",
    toolHint: "Google Flow / Veo (แนบรูปสินค้า)",
  },
  {
    id: 35,
    category: "video",
    title: "คลิป Before/After",
    template:
      "Vertical 9:16 video, 8 seconds. First 3 seconds: an everyday frustration that [สินค้า] solves. Quick transition. Last 5 seconds: the same scene solved using the [สินค้า], relieved happy reaction. Realistic Thai home setting.",
    toolHint: "Google Flow / Veo",
  },
  {
    id: 36,
    category: "video",
    title: "คลิปซูมรายละเอียด",
    template:
      "Vertical 9:16 macro video, 8 seconds, slow sliding camera across the [สินค้า] showing material, texture and details, shallow depth of field, premium commercial look, unchanged from reference.",
    toolHint: "Google Flow / Veo (แนบรูปสินค้า)",
  },
  {
    id: 37,
    category: "video",
    title: "คลิปไลฟ์สไตล์กลางแจ้ง",
    template:
      "Vertical 9:16 lifestyle video, 8 seconds, a Thai [กลุ่มลูกค้า] using the [สินค้า] outdoors in golden hour light, natural movement, handheld feel, realistic, product clearly visible.",
    toolHint: "Google Flow / Veo (แนบรูปสินค้า)",
  },
  {
    id: 38,
    category: "video",
    title: "คลิปต่อ 2 ช็อต",
    template:
      "Write two 8-second shot prompts for a 16-second vertical ad of [สินค้า]: shot 1 shows the problem, shot 2 shows the product solving it with [จุดเด่น]. Keep the same character, location and lighting in both shots so they cut together smoothly.",
    toolHint: "ChatGPT / Gemini → ไปใช้ใน Flow",
  },
  {
    id: 39,
    category: "video",
    title: "แปลงสคริปต์เป็นพรอมต์คลิป",
    template:
      "แปลงสคริปต์คลิปนี้เป็นพรอมต์ภาษาอังกฤษสำหรับ Google Flow/Veo ทีละช็อต ช็อตละไม่เกิน 8 วินาที บอกมุมกล้อง แสง การเคลื่อนไหว และย้ำให้สินค้า [สินค้า] เหมือนรูปต้นฉบับ:\n[วางสคริปต์ที่นี่]",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 40,
    category: "plan",
    title: "ประเมินสินค้าน่าทำไหม",
    template:
      "ช่วยประเมินว่า [สินค้า] ราคา [ราคา] น่าทำคลิป Affiliate ไหม สำหรับ [กลุ่มลูกค้า] ให้คะแนน 1-10 ในด้าน: ความต้องการ, ทำคลิปง่ายไหม, เห็นผลในคลิปชัดไหม, คู่แข่งเยอะไหม แล้วสรุปว่าควรทำหรือข้าม พร้อมเหตุผล",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 41,
    category: "plan",
    title: "มุมขาย 10 มุม",
    template:
      "คิดมุมการขาย (angle) 10 มุมสำหรับ [สินค้า] เช่น ประหยัดเวลา ประหยัดเงิน ของขวัญ ฯลฯ แต่ละมุมบอกกลุ่มคนที่เหมาะ และไอเดียคลิป 1 ประโยค",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 42,
    category: "plan",
    title: "แผนโพสต์ 7 วัน",
    template:
      "วางแผนโพสต์ 7 วันสำหรับเพจป้ายยาที่ขาย [สินค้า] และสินค้าใกล้เคียง วันละ 2 คลิป บอกหัวข้อคลิป เวลาโพสต์ที่เหมาะกับ [กลุ่มลูกค้า] และรูปแบบคลิป (รีวิว/สาธิต/เล่าเรื่อง) ทำเป็นตาราง",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 43,
    category: "plan",
    title: "หาสินค้าคู่ขาย",
    template:
      "[สินค้า] ขายให้ [กลุ่มลูกค้า] แนะนำสินค้าอื่น 10 อย่างที่คนกลุ่มนี้น่าจะซื้อคู่กัน เอาไว้ทำคลิปชุด 'ของที่ต้องมี' บอกเหตุผลสั้นๆ",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 44,
    category: "plan",
    title: "วิเคราะห์ว่าทำไมคลิปไม่ปัง",
    template:
      "คลิปขาย [สินค้า] ของฉันได้ยอดวิวต่ำ ฮุกที่ใช้คือ: [วางฮุก] ความยาว [กี่วินาที] วิ ช่วยวิเคราะห์ว่าน่าจะพลาดตรงไหน แล้วเสนอฮุกใหม่ 5 แบบ และวิธีปรับ 3 ข้อ",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 45,
    category: "plan",
    title: "ตั้งชื่อเพจป้ายยา",
    template:
      "คิดชื่อเพจ Facebook/TikTok สายป้ายยา 15 ชื่อ สำหรับเพจที่เน้น [กลุ่มลูกค้า] จำง่าย ภาษาไทยหรือผสม ไม่ซ้ำแบรนด์ดัง พร้อมคำอธิบายเพจ 1 ประโยคของ 3 ชื่อที่ดีที่สุด",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 46,
    category: "plan",
    title: "คำนวณเป้ารายได้",
    template:
      "ถ้าค่าคอมเฉลี่ยต่อชิ้นของ [สินค้า] คือ [ค่าคอมต่อชิ้น] บาท และอยากได้ค่าคอมวันละ [เป้าหมาย] บาท ช่วยคำนวณว่าต้องขายกี่ชิ้นต่อวัน และถ้าอัตราคนกดซื้อจากคนดูประมาณ 0.5-2% ต้องมีคนดูคลิปวันละเท่าไหร่ อธิบายแบบเข้าใจง่าย",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 47,
    category: "plan",
    title: "ไอเดียคลิปจากรีวิวลูกค้า",
    template:
      "นี่คือรีวิวจริงของลูกค้าที่ซื้อ [สินค้า]: [วางรีวิว] ช่วยสรุปว่าคนชอบอะไร บ่นอะไร แล้วแปลงเป็นไอเดียคลิป 5 คลิปที่ตอบสิ่งที่คนสนใจจริง (ไม่แต่งรีวิวขึ้นเอง)",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 48,
    category: "plan",
    title: "เช็กคำโฆษณาเกินจริง",
    template:
      "ตรวจข้อความโฆษณานี้ว่ามีคำที่เกินจริงหรือเสี่ยงโดนแพลตฟอร์มลบไหม (เช่น รักษาโรค ได้ผล 100% ถูกที่สุดในโลก) แล้วเขียนใหม่ให้ปลอดภัยแต่ยังน่าซื้อ:\n[วางข้อความ]",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 49,
    category: "plan",
    title: "สคริปต์ไลฟ์ขาย 5 นาที",
    template:
      "เขียนบทไลฟ์ขาย [สินค้า] 5 นาที: เปิดไลฟ์ทักคนดู / โชว์ปัญหา / สาธิตจุดเด่น [จุดเด่น] / ตอบข้อสงสัยที่พบบ่อย / ปิดการขายด้วยราคา [ราคา] ภาษาพูดเป็นกันเอง",
    toolHint: "ChatGPT / Gemini",
  },
  {
    id: 50,
    category: "plan",
    title: "คำถามที่ลูกค้าสงสัย",
    template:
      "ลิสต์คำถาม 15 ข้อที่ [กลุ่มลูกค้า] น่าจะสงสัยก่อนซื้อ [สินค้า] และเสนอว่าแต่ละคำถามทำเป็นคลิปสั้นตอบได้ยังไง",
    toolHint: "ChatGPT / Gemini",
  },
];
