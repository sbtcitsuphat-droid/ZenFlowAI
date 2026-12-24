// Built by scripts/build-manual-data.py from ZenFlowAI_User_Manual_TH.html (v1.8.2). Do not edit by hand.
export type InlineRun =
  | { t: 'text'; v: string }
  | { t: 'k'; v: string }
  | { t: 'bold'; v: string }
  | { t: 'ui'; v: string; o: boolean }
  | { t: 'path'; v: string }
  | { t: 'mono'; v: string }
  | { t: 'badge'; v: string }
  | { t: 'ver'; v: string }
  | { t: 'link'; v: string; href: string };

export interface ManualFigure {
  src: string;
  w: number;
  h: number;
  alt: string;
  caption: string;
  sizeMode: 'full' | 'mid' | 'narrow';
}

export type ManualBlock =
  | { kind: 'h3'; runs: InlineRun[] }
  | { kind: 'h4'; runs: InlineRun[]; faq: boolean }
  | { kind: 'p'; runs: InlineRun[] }
  | { kind: 'list'; ordered: boolean; steps: boolean; items: InlineRun[][] }
  | { kind: 'figure'; img: ManualFigure }
  | { kind: 'table'; headers: string[]; rows: { tone: 'ok' | 'muted' | 'normal'; runs: InlineRun[] }[][] }
  | { kind: 'box'; tone: 'tip' | 'warn' | 'note'; title: string; blocks: ManualBlock[] }
  | { kind: 'flow'; items: { num: string; title: string; desc: string }[] }
  | { kind: 'wizard'; items: { num: string; label: string }[] }
  | { kind: 'chips'; items: string[] }
  | { kind: 'menumap'; items: { title: string; runs: InlineRun[] }[] }
  | { kind: 'news'; cards: { title: string; items: InlineRun[][] }[] }
  | { kind: 'grid'; variant: 'two' | 'side'; cols: ManualBlock[][] }
  | { kind: 'end'; title: string; paragraphs: InlineRun[][] };

export interface ManualChapter {
  id: string;
  no: string;
  title: string;
  summary: string;
  blocks: ManualBlock[];
}

export const MANUAL_OVERVIEW_IMAGE: ManualFigure = {
  "src": "/manual/overview.jpg",
  "w": 1100,
  "h": 756,
  "alt": "หน้าแรกของ ZenFlowAI",
  "caption": "",
  "sizeMode": "full"
};

export const MANUAL_CHAPTERS: ManualChapter[] = [
  {
    "id": "about",
    "no": "00",
    "title": "เกี่ยวกับ ZenFlowAI",
    "summary": "ผู้ช่วยทำคอนเทนต์ขายของแบบ Affiliate ที่ทำงานบนคอมพิวเตอร์ของคุณ",
    "blocks": [
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "ZenFlowAI ทำอะไรให้คุณ"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ZenFlowAI รวมงานซ้ำ ๆ ของนักขาย Affiliate ไว้ในโปรแกรมเดียว คุณเลือกสินค้า แล้วโปรแกรมจะให้ AI เขียนบทพากย์และแคปชัน สร้างคลิปวิดีโอแนวตั้งหรือรูปโฆษณา ทำรูปปก แล้วโพสต์ลงช่องทางต่าง ๆ พร้อมลิงก์ค่าคอมมิชชันให้เอง ทำได้ทีละชิ้นหรือทีละหลายสิบชิ้น และตั้งเวลาโพสต์ล่วงหน้าได้"
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "ขั้นตอนการทำงานตั้งแต่ต้นจนจบ"
          }
        ]
      },
      {
        "kind": "flow",
        "items": [
          {
            "num": "1",
            "title": "เลือกสินค้า",
            "desc": "วางลิงก์ Shopee ค้นหาสินค้าค่าคอมสูง หรือใช้สินค้า TikTok Shop จากโชว์เคส"
          },
          {
            "num": "2",
            "title": "AI เขียนบท",
            "desc": "Gemini หรือ AI ค่ายอื่นคิดบทพากย์ไทย และแคปชันขายของ ไม่ใช้คำซ้ำ"
          },
          {
            "num": "3",
            "title": "AI สร้างสื่อ",
            "desc": "คลิป 10 / 15 วิ (Google Flow) หรือ 10 / 15 / 20 / 30 วิ (Meta AI) พร้อมโหมดปิดเสียงพูดใช้เพลง BGM โหมดสินค้าล้วน รูปปก และรูปโฆษณา"
          },
          {
            "num": "4",
            "title": "ตรวจ (ถ้าต้องการ)",
            "desc": "เปิดโหมดตรวจคลิปเทียบรูปสินค้าจริง แก้แคปชัน เปลี่ยนปก แล้วอนุมัติ หรือให้โพสต์อัตโนมัติ"
          },
          {
            "num": "5",
            "title": "โพสต์และวัดผล",
            "desc": "โพสต์ทันทีหรือทยอยตามตารางเวลา ลงทุกช่องทาง พร้อมรายงานยอดดู ออเดอร์ และค่าคอมในโปรแกรม"
          }
        ]
      },
      {
        "kind": "grid",
        "variant": "two",
        "cols": [
          [
            {
              "kind": "h4",
              "runs": [
                {
                  "t": "text",
                  "v": "แหล่งสินค้า"
                }
              ],
              "faq": false
            },
            {
              "kind": "chips",
              "items": [
                "Shopee Affiliate",
                "Shopee Open API",
                "TikTok Shop (Showcase)",
                "สินค้ากรอกเอง"
              ]
            },
            {
              "kind": "h4",
              "runs": [
                {
                  "t": "text",
                  "v": "เครื่องมือ AI ที่ใช้"
                }
              ],
              "faq": false
            },
            {
              "kind": "list",
              "ordered": false,
              "steps": false,
              "items": [
                [
                  {
                    "t": "bold",
                    "v": "เขียนบทและแคปชัน"
                  },
                  {
                    "t": "text",
                    "v": " Gemini (แนะนำ) หรือ OpenAI, Claude, DeepSeek, Typhoon, Qwen, Grok, OpenRouter ฯลฯ"
                  }
                ],
                [
                  {
                    "t": "bold",
                    "v": "สร้างวิดีโอ"
                  },
                  {
                    "t": "text",
                    "v": " Google Flow หรือ Meta AI ถ้าล็อกอินไว้ตัวเดียว ระบบเลือกตัวที่ล็อกอินให้เอง"
                  }
                ],
                [
                  {
                    "t": "bold",
                    "v": "รูปปกและรูปโฆษณา"
                  },
                  {
                    "t": "text",
                    "v": " ChatGPT (บัญชีเว็บหรือคีย์ OpenAI) หรือ Muse Image"
                  }
                ]
              ]
            }
          ],
          [
            {
              "kind": "h4",
              "runs": [
                {
                  "t": "text",
                  "v": "ช่องทางโพสต์"
                }
              ],
              "faq": false
            },
            {
              "kind": "chips",
              "items": [
                "Facebook Page",
                "Facebook Profile",
                "Facebook Groups",
                "TikTok Studio",
                "Instagram Reels",
                "YouTube Shorts",
                "Threads",
                "Shopee Video (ผ่านมือถือ)"
              ]
            },
            {
              "kind": "h4",
              "runs": [
                {
                  "t": "text",
                  "v": "ลิงก์ค่าคอมและป้าย AI"
                }
              ],
              "faq": false
            },
            {
              "kind": "p",
              "runs": [
                {
                  "t": "text",
                  "v": "ระบบสร้างลิงก์ Affiliate แบบสั้นให้ วางในคอมเมนต์แรกหรือคำอธิบายตามแบบของแต่ละช่องทาง และติดป้าย “สร้างด้วย AI” ตามนโยบายของแพลตฟอร์ม (บทที่ 8)"
                }
              ]
            }
          ]
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "รุ่น PRO และรุ่นทดลอง (Trial)"
          }
        ]
      },
      {
        "kind": "table",
        "headers": [
          "หัวข้อ",
          "Trial 3 วัน",
          "PRO"
        ],
        "rows": [
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "การเปิดใช้งาน"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "อัตโนมัติตอนเปิดครั้งแรก ไม่ต้องใส่คีย์"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ใส่ License Key ที่ซื้อ (ขึ้นต้นด้วย REELS-)"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "จำนวนงานต่อวัน"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "สูงสุด 5 งาน"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ไม่จำกัดตามโปรแกรม (ขึ้นกับเครดิตของบัญชี AI)"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ดึงสินค้า Shopee"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "10 รายการ"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "เลือกได้ถึงครั้งละ 1,000 รายการ (จำนวนจริงขึ้นกับที่ Shopee ส่งให้ ราว 500 ต่อหมวด)"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "บัญชี"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "เพจ Facebook 1 · Google Flow 1 · Meta 1"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "เพิ่มเพจและบัญชีสำรองได้หลายบัญชี"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "สรุปผลรายวันเข้ามือถือ"
                }
              ]
            },
            {
              "tone": "muted",
              "runs": [
                {
                  "t": "text",
                  "v": "ไม่มี"
                }
              ]
            },
            {
              "tone": "ok",
              "runs": [
                {
                  "t": "text",
                  "v": "มี"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ย้ายเครื่อง"
                }
              ]
            },
            {
              "tone": "muted",
              "runs": [
                {
                  "t": "text",
                  "v": "ย้ายไม่ได้ (ผูกกับเครื่อง)"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ย้ายเองได้ 2 ครั้งต่อ 30 วัน (บทที่ 2)"
                }
              ]
            }
          ]
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ทั้งสองรุ่นเป็นโปรแกรมเดียวกัน ซื้อคีย์ PRO ทีหลังได้โดยไม่ต้องติดตั้งใหม่"
          }
        ]
      },
      {
        "kind": "grid",
        "variant": "two",
        "cols": [
          [
            {
              "kind": "box",
              "tone": "tip",
              "title": "ความต้องการของเครื่อง",
              "blocks": [
                {
                  "kind": "list",
                  "ordered": false,
                  "steps": false,
                  "items": [
                    [
                      {
                        "t": "text",
                        "v": "Windows 10 หรือ 11 แบบ 64-bit"
                      }
                    ],
                    [
                      {
                        "t": "text",
                        "v": "Google Chrome หรือ Microsoft Edge (ถ้าเปิดไม่ได้ โปรแกรมดาวน์โหลดเบราว์เซอร์สำรองให้เอง)"
                      }
                    ],
                    [
                      {
                        "t": "text",
                        "v": "อินเทอร์เน็ตที่เสถียร พื้นที่ว่าง 5 GB ขึ้นไปสำหรับวิดีโอ"
                      }
                    ],
                    [
                      {
                        "t": "text",
                        "v": "บัญชี Google (สำหรับ Google Flow) หรือบัญชี Meta AI และบัญชี Shopee Affiliate"
                      }
                    ],
                    [
                      {
                        "t": "text",
                        "v": "มือถือ Android เฉพาะเมื่อโพสต์ Shopee Video"
                      }
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "kind": "box",
              "tone": "note",
              "title": "ข้อมูลของคุณอยู่ในเครื่องคุณ",
              "blocks": [
                {
                  "kind": "p",
                  "runs": [
                    {
                      "t": "text",
                      "v": "ZenFlowAI ทำงานบนเครื่องของคุณ หน้าโปรแกรมเปิดได้จากเครื่องนี้เท่านั้น คีย์ AI โทเคนเพจ Facebook และ Secret ของ Shopee Open API ถูก "
                    },
                    {
                      "t": "bold",
                      "v": "เข้ารหัส"
                    },
                    {
                      "t": "text",
                      "v": " เก็บไว้ในเครื่อง ไฟล์อัปเดตมีลายเซ็นดิจิทัลที่โปรแกรมตรวจก่อนติดตั้งทุกครั้ง"
                    }
                  ]
                }
              ]
            }
          ]
        ]
      }
    ]
  },
  {
    "id": "whats-new",
    "no": "✦",
    "title": "มีอะไรใหม่ใน v1.8.0 – v1.8.2",
    "summary": "หน้าตาใหม่ทั้งโปรแกรม ใช้งานง่ายขึ้น งาน บัญชี และการตั้งค่าเดิมอยู่ครบ",
    "blocks": [
      {
        "kind": "grid",
        "variant": "two",
        "cols": [
          [
            {
              "kind": "figure",
              "img": {
                "src": "/manual/appearance_light.jpg",
                "w": 1100,
                "h": 716,
                "alt": "หน้าตาโปรแกรมแบบสว่าง",
                "caption": "ธีมสว่าง",
                "sizeMode": "full"
              }
            }
          ],
          [
            {
              "kind": "figure",
              "img": {
                "src": "/manual/appearance_dark.jpg",
                "w": 1100,
                "h": 716,
                "alt": "หน้าตาโปรแกรมแบบมืด",
                "caption": "ธีมมืด (ค่าเริ่มต้น)",
                "sizeMode": "full"
              }
            }
          ]
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "สิ่งที่เปลี่ยน"
          }
        ]
      },
      {
        "kind": "table",
        "headers": [
          "เรื่อง",
          "เปลี่ยนอย่างไร"
        ],
        "rows": [
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "สร้างงานใหม่"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "เหลือ "
                },
                {
                  "t": "bold",
                  "v": "3 ขั้น"
                },
                {
                  "t": "text",
                  "v": " (เดิม 5 ขั้น) คือ สินค้า · คลิปและบทพูด · โพสต์ที่ไหน เมื่อไร เลือกสินค้าแล้วกด "
                },
                {
                  "t": "ui",
                  "v": "สร้างงานเลย",
                  "o": true
                },
                {
                  "t": "text",
                  "v": " ได้ทันทีถ้าใช้ค่าเริ่มต้น (บทที่ 5)"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "เมนูซ้าย"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "จัดใหม่เป็น 3 กลุ่ม: ทำคลิป · โพสต์และผลลัพธ์ · ตั้งต้น (บทที่ 3)"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ดูสด"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ดูหน้าจอที่โปรแกรมกำลังทำงาน ขั้นที่ทำอยู่ และเวลาที่เหลือโดยประมาณ (บทที่ 7)"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "คิวงาน"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "รายการงานอยู่ซ้าย คลิปขนาดใหญ่และรายละเอียดอยู่ขวา ตรวจและอนุมัติได้ในหน้าเดียว ไม่มีหน้าต่างลอย (บทที่ 7)"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ปฏิทินโพสต์"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "เห็นทั้งสัปดาห์ว่าคลิปไหนโพสต์วันไหน และรอบไหนยังว่าง (บทที่ 8)"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "Creative Studio"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ตัวอย่างคลิปใหญ่ขึ้น เห็นซับไตเติลและโลโก้ระหว่างตั้งค่า (บทที่ 5)"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ฉากหลังตามสินค้า"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "คลิปจัดสถานที่ให้ตรงกับสินค้าเอง เช่น กระทะอยู่ในครัว แปรงขัดอยู่ในห้องน้ำ (บทที่ 5)"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ตรวจภาพและเสียงทั้งคลิป"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "หามือผิดรูป สินค้าเพี้ยน ภาพค้าง หรือคลิปไม่มีเสียง แล้วถามก่อนทำใหม่ (บทที่ 7)"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ยอดขายแยกตามคลิป"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ลิงก์ Shopee มี Sub ID ของแต่ละคลิปและเพจ รายงานจึงบอกได้ว่าออเดอร์มาจากคลิปไหน (บทที่ 7)"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "YouTube และ Instagram"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "เข้าสู่ระบบครั้งเดียวแล้วโพสต์ได้ ไม่ต้องใส่โทเคน (หัวข้อ 4.4)"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "หน้าตาโปรแกรม"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "เลือกธีมมืด สว่าง หรือตามเครื่อง ปรับขนาดตัวอักษร และลดการเคลื่อนไหวได้ (หัวข้อ 4.7)"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "บัญชี · ตั้งค่า · คลังตั้งต้น"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "บัญชีรวมอยู่หน้าเดียวพร้อมป้ายสถานะ ตั้งค่าแบ่งหมวดไว้ทางซ้าย และรูปในคลังตั้งต้นใหญ่ขึ้น (บทที่ 4)"
                }
              ]
            }
          ]
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "เพิ่มใน v1.8.2"
          }
        ]
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "bold",
              "v": "สินค้าจากรายการ Shopee ตรงกับที่เลือก"
            },
            {
              "t": "text",
              "v": " บางลิงก์เคยได้หน้าเข้าสู่ระบบของ Shopee มาแทนสินค้า ตอนนี้โปรแกรมใช้ชื่อและรูปของสินค้าที่คุณเลือก งานเก่าที่ข้อมูลผิดจะหยุดและบอกให้สร้างใหม่"
            }
          ],
          [
            {
              "t": "bold",
              "v": "สลับ AI ได้ในหน้าสร้างงาน"
            },
            {
              "t": "text",
              "v": " คลิปเลือก Google Flow หรือ Meta AI ส่วนรูปโฆษณาเลือก ChatGPT, Gemini หรือ Muse Image ตัวที่ยังไม่พร้อมจะเป็นสีเทาและบอกสาเหตุ (บทที่ 5)"
            }
          ],
          [
            {
              "t": "bold",
              "v": "เตือนเมื่อบทพูดสั้นไป"
            },
            {
              "t": "text",
              "v": " ตัวนับใต้ช่องเขียนบทเองบอกว่าควรเพิ่มกี่พยางค์ เพื่อไม่ให้ท้ายคลิปเงียบ (บทที่ 5)"
            }
          ],
          [
            {
              "t": "bold",
              "v": "หมวดสินค้า Shopee เพิ่ม 4 หมวด"
            },
            {
              "t": "text",
              "v": " ไอที · มือถือและอุปกรณ์เสริม · อุปกรณ์รถยนต์ · ของแม่และเด็ก (บทที่ 6)"
            }
          ],
          [
            {
              "t": "bold",
              "v": "คอมเมนต์ลิงก์บน Facebook"
            },
            {
              "t": "text",
              "v": " โปรแกรมตรวจว่าเป็นคลิปของคุณก่อนคอมเมนต์ทุกครั้ง ถ้าไม่แน่ใจจะไม่คอมเมนต์ และแจ้งไว้ที่การ์ดงาน"
            }
          ]
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "เมนูเดิมย้ายไปอยู่ตรงไหน"
          }
        ]
      },
      {
        "kind": "table",
        "headers": [
          "เดิม",
          "ตอนนี้"
        ],
        "rows": [
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "สินค้า TikTok · สินค้า Shopee"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "path",
                  "v": "สินค้า"
                },
                {
                  "t": "text",
                  "v": " แล้วเลือกแท็บ Shopee · TikTok Shop · ค้นหาสินค้าใหม่"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "สร้างงานแบบชุด"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "path",
                  "v": "+ สร้างงานใหม่ → หลายสินค้าพร้อมกัน"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "โพสต์คลิป/รูปที่มีแล้ว"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "path",
                  "v": "+ สร้างงานใหม่ → ใช้คลิปที่มีแล้ว"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "รายงานยอดขาย"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "path",
                  "v": "ผลลัพธ์ → ยอดขายและยอดดู"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "สรุปผลโพสต์"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "path",
                  "v": "ผลลัพธ์ → ผลการโพสต์"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ช่องทางโพสต์ (ตารางโพสต์)"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "path",
                  "v": "โพสต์ → ปฏิทินและรอบโพสต์"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "มือถือสำหรับโพสต์ · TikTok Studio"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "path",
                  "v": "โพสต์ → มือถือ"
                },
                {
                  "t": "text",
                  "v": " · "
                },
                {
                  "t": "path",
                  "v": "โพสต์ → TikTok Studio"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ชุด Prompt"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "path",
                  "v": "คลังตั้งต้น → ชุดคำสั่ง"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "LLM และคีย์ AI · เพจ Facebook · License"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "อยู่ในรายการหมวดทางซ้ายของหน้า "
                },
                {
                  "t": "path",
                  "v": "ตั้งค่า"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ตรวจเครื่อง / ช่วยเหลือ"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "path",
                  "v": "ช่วยเหลือ"
                }
              ]
            }
          ]
        ]
      },
      {
        "kind": "box",
        "tone": "tip",
        "title": "หาไม่เจอ กด Ctrl + K",
        "blocks": [
          {
            "kind": "p",
            "runs": [
              {
                "t": "text",
                "v": "พิมพ์ชื่อเมนูหรือชื่อค่าที่ต้องการ โปรแกรมพาไปหน้านั้นให้ทันที รายการอัปเดตของรุ่นก่อน ๆ อยู่ท้ายเล่ม"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "install",
    "no": "01",
    "title": "ติดตั้งโปรแกรม",
    "summary": "ใช้เวลาประมาณ 5 นาที ไม่ต้องติดตั้ง Python หรือโปรแกรมอื่นเพิ่ม",
    "blocks": [
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "ไฟล์ติดตั้งมี 2 แบบ"
          }
        ]
      },
      {
        "kind": "table",
        "headers": [
          "ไฟล์",
          "ใช้เมื่อ"
        ],
        "rows": [
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "mono",
                  "v": "ZenFlowAI_Trial_3Days_v1.8.2.exe"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "อยากลองใช้ก่อน รุ่นนี้เปิดสิทธิ์ทดลอง 3 วันให้อัตโนมัติ ไม่ต้องใส่คีย์"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "mono",
                  "v": "Setup_Shopee_Affiliate_Automation_v1.8.2.exe"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ซื้อ License PRO แล้ว ใส่คีย์ที่ได้รับ (จากหน้าเว็บหลังจ่ายเงิน อีเมล หรือผู้ขาย) ตอนเปิดโปรแกรมครั้งแรก"
                }
              ]
            }
          ]
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ทั้งสองแบบคือโปรแกรมเดียวกัน ถ้าเริ่มจากรุ่นทดลองแล้วซื้อคีย์ทีหลัง "
          },
          {
            "t": "bold",
            "v": "ไม่ต้องติดตั้งใหม่"
          },
          {
            "t": "text",
            "v": " แค่ใส่คีย์ในโปรแกรม (ดูบทที่ 2)"
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "ขั้นตอนการติดตั้ง"
          }
        ]
      },
      {
        "kind": "list",
        "ordered": true,
        "steps": true,
        "items": [
          [
            {
              "t": "text",
              "v": "ดับเบิลคลิกไฟล์ "
            },
            {
              "t": "mono",
              "v": ".exe"
            },
            {
              "t": "text",
              "v": " ที่ได้รับ ถ้า Windows ขึ้นหน้าต่างเตือนสีฟ้า ให้กด "
            },
            {
              "t": "ui",
              "v": "More info",
              "o": false
            },
            {
              "t": "text",
              "v": " แล้วกด "
            },
            {
              "t": "ui",
              "v": "Run anyway",
              "o": false
            }
          ],
          [
            {
              "t": "text",
              "v": "กด "
            },
            {
              "t": "ui",
              "v": "ถัดไป",
              "o": false
            },
            {
              "t": "text",
              "v": " ไปตามขั้นตอน (หน้าต่างตัวติดตั้งเป็นภาษาไทยทุกขั้นตอน) แนะนำให้ติ๊ก "
            },
            {
              "t": "bold",
              "v": "สร้างไอคอนบนเดสก์ท็อป"
            },
            {
              "t": "text",
              "v": " ไว้ด้วย แล้วกด "
            },
            {
              "t": "ui",
              "v": "ติดตั้ง",
              "o": false
            }
          ],
          [
            {
              "t": "text",
              "v": "เมื่อติดตั้งเสร็จ หน้าต่าง ZenFlowAI จะเปิดขึ้นมาเอง (ที่อยู่ "
            },
            {
              "t": "mono",
              "v": "http://127.0.0.1:8765"
            },
            {
              "t": "text",
              "v": ") ครั้งถัดไปให้เปิดจากไอคอน "
            },
            {
              "t": "bold",
              "v": "ZenFlowAI"
            },
            {
              "t": "text",
              "v": " บนเดสก์ท็อปหรือเมนู Start ถ้าพอร์ต 8765 ถูกโปรแกรมอื่นใช้อยู่ ระบบจะ "
            },
            {
              "t": "bold",
              "v": "ย้ายไปใช้พอร์ตอื่นให้เอง"
            },
            {
              "t": "text",
              "v": " ไม่ต้องแก้อะไร"
            }
          ],
          [
            {
              "t": "text",
              "v": "ครั้งแรกโปรแกรมจะแนะนำการทำงานสั้น ๆ 4 หน้า (กด "
            },
            {
              "t": "ui",
              "v": "ข้าม",
              "o": false
            },
            {
              "t": "text",
              "v": " ได้ และเปิดดูซ้ำได้ที่ "
            },
            {
              "t": "path",
              "v": "ช่วยเหลือ"
            },
            {
              "t": "text",
              "v": " ปุ่ม "
            },
            {
              "t": "ui",
              "v": "ดูหน้าแนะนำโปรแกรม",
              "o": false
            },
            {
              "t": "text",
              "v": ") แล้วให้อ่านและยอมรับ "
            },
            {
              "t": "bold",
              "v": "License Agreement"
            },
            {
              "t": "text",
              "v": " ติ๊กยอมรับแล้วกดเริ่มใช้งาน"
            }
          ]
        ]
      },
      {
        "kind": "grid",
        "variant": "two",
        "cols": [
          [
            {
              "kind": "figure",
              "img": {
                "src": "/manual/welcome.jpg",
                "w": 1100,
                "h": 786,
                "alt": "หน้าแนะนำฟีเจอร์",
                "caption": "หน้าแนะนำโปรแกรมตอนเปิดครั้งแรก",
                "sizeMode": "full"
              }
            }
          ],
          [
            {
              "kind": "box",
              "tone": "note",
              "title": "ข้อมูลอยู่ในเครื่องคุณเท่านั้น",
              "blocks": [
                {
                  "kind": "p",
                  "runs": [
                    {
                      "t": "text",
                      "v": "ZenFlowAI ทำงานบนเครื่องของคุณ หน้าเว็บที่เห็นเปิดได้จากเครื่องนี้เท่านั้น คีย์ AI โทเคน และงานทั้งหมดถูกเก็บและเข้ารหัสไว้ในเครื่อง"
                    }
                  ]
                }
              ]
            }
          ]
        ]
      },
      {
        "kind": "grid",
        "variant": "two",
        "cols": [
          [
            {
              "kind": "box",
              "tone": "tip",
              "title": "ความต้องการของเครื่อง",
              "blocks": [
                {
                  "kind": "list",
                  "ordered": false,
                  "steps": false,
                  "items": [
                    [
                      {
                        "t": "text",
                        "v": "Windows 10 หรือ 11 (64-bit)"
                      }
                    ],
                    [
                      {
                        "t": "text",
                        "v": "มี Google Chrome หรือ Microsoft Edge (ถ้าเปิดไม่ได้ โปรแกรมจะดาวน์โหลดเบราว์เซอร์สำรองให้เอง)"
                      }
                    ],
                    [
                      {
                        "t": "text",
                        "v": "อินเทอร์เน็ตที่เสถียร"
                      }
                    ],
                    [
                      {
                        "t": "text",
                        "v": "พื้นที่ว่างแนะนำ 5 GB ขึ้นไปสำหรับไฟล์วิดีโอ"
                      }
                    ]
                  ]
                }
              ]
            }
          ],
          [
            {
              "kind": "box",
              "tone": "note",
              "title": "ติดตั้งทับเวอร์ชันเดิมได้เลย",
              "blocks": [
                {
                  "kind": "p",
                  "runs": [
                    {
                      "t": "text",
                      "v": "ตอนอัปเดต ให้ติดตั้งไฟล์ใหม่ทับได้ทันที งาน บัญชี และการตั้งค่าเดิมจะอยู่ครบ ถ้า ZenFlowAI ยังเปิดค้างอยู่ ตัวติดตั้ง (และตัวถอนการติดตั้ง) จะถามเป็นภาษาไทยแล้ว "
                    },
                    {
                      "t": "bold",
                      "v": "ปิดโปรแกรมให้ก่อน"
                    },
                    {
                      "t": "text",
                      "v": " ไม่ต้องไปปิดเองใน Task Manager"
                    }
                  ]
                }
              ]
            },
            {
              "kind": "box",
              "tone": "tip",
              "title": "ปิดหน้าต่าง = ปิดโปรแกรม",
              "blocks": [
                {
                  "kind": "p",
                  "runs": [
                    {
                      "t": "text",
                      "v": "เมื่อปิดหน้าต่าง ZenFlowAI ระบบจะหยุดการทำงานเบื้องหลังให้เอง ถ้ามีงานกำลังทำอยู่ จะถามก่อนว่าจะหยุดทันที หรือรอให้งานเสร็จแล้วค่อยปิด"
                    }
                  ]
                }
              ]
            }
          ]
        ]
      }
    ]
  },
  {
    "id": "license",
    "no": "02",
    "title": "License และเครื่องที่ใช้งาน",
    "summary": "รุ่นทดลองเริ่มเองอัตโนมัติ รุ่น PRO ใช้คีย์ 1 คีย์ต่อ 1 เครื่อง",
    "blocks": [
      {
        "kind": "grid",
        "variant": "side",
        "cols": [
          [
            {
              "kind": "figure",
              "img": {
                "src": "/manual/license_gate.jpg",
                "w": 729,
                "h": 902,
                "alt": "หน้าเปิดใช้งาน License",
                "caption": "หน้าเปิดใช้งาน License",
                "sizeMode": "narrow"
              }
            }
          ],
          [
            {
              "kind": "h3",
              "runs": [
                {
                  "t": "text",
                  "v": "รุ่นทดลอง 3 วัน (Trial)"
                }
              ]
            },
            {
              "kind": "p",
              "runs": [
                {
                  "t": "text",
                  "v": "ถ้าติดตั้งจากไฟล์ "
                },
                {
                  "t": "mono",
                  "v": "ZenFlowAI_Trial_3Days"
                },
                {
                  "t": "text",
                  "v": " โปรแกรมจะ "
                },
                {
                  "t": "bold",
                  "v": "เปิดสิทธิ์ทดลอง 3 วันให้อัตโนมัติ"
                },
                {
                  "t": "text",
                  "v": " ตอนเปิดครั้งแรก ไม่ต้องกรอกคีย์ใด ๆ แค่รอสักครู่จนเข้าหน้าโปรแกรม (ต้องต่ออินเทอร์เน็ต)"
                }
              ]
            },
            {
              "kind": "p",
              "runs": [
                {
                  "t": "text",
                  "v": "ถ้ามีปุ่ม "
                },
                {
                  "t": "ui",
                  "v": "ทดลองใช้งานฟรี 3 วัน (เปิดใช้งานทันที)",
                  "o": true
                },
                {
                  "t": "text",
                  "v": " ขึ้นมา ให้กดปุ่มนี้ได้เลย"
                }
              ]
            },
            {
              "kind": "p",
              "runs": [
                {
                  "t": "bold",
                  "v": "สิทธิ์ของรุ่นทดลอง"
                }
              ]
            },
            {
              "kind": "list",
              "ordered": false,
              "steps": false,
              "items": [
                [
                  {
                    "t": "text",
                    "v": "สร้างได้สูงสุด 5 งานต่อวัน"
                  }
                ],
                [
                  {
                    "t": "text",
                    "v": "ดึงสินค้า Shopee ได้ 10 รายการ"
                  }
                ],
                [
                  {
                    "t": "text",
                    "v": "เพจ Facebook 1 เพจ บัญชี Google Flow 1 บัญชี และ Meta 1 บัญชี"
                  }
                ]
              ]
            },
            {
              "kind": "box",
              "tone": "note",
              "title": "สิทธิ์ทดลองผูกกับเครื่อง",
              "blocks": [
                {
                  "kind": "p",
                  "runs": [
                    {
                      "t": "text",
                      "v": "ถอนแล้วติดตั้งใหม่ จะได้ช่วง 3 วันเดิม ไม่ได้เริ่มนับใหม่ เมื่อหมดเวลาทดลอง ให้ใส่คีย์ PRO เพื่อใช้งานต่อ"
                    }
                  ]
                }
              ]
            }
          ]
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "ใส่คีย์ PRO"
          }
        ]
      },
      {
        "kind": "list",
        "ordered": true,
        "steps": true,
        "items": [
          [
            {
              "t": "text",
              "v": "ในหน้าเปิดใช้งาน วางคีย์ที่ได้รับ (ขึ้นต้นด้วย "
            },
            {
              "t": "mono",
              "v": "REELS-"
            },
            {
              "t": "text",
              "v": ") ในช่อง "
            },
            {
              "t": "bold",
              "v": "License Key"
            },
            {
              "t": "text",
              "v": " แล้วกด "
            },
            {
              "t": "ui",
              "v": "Activate Product",
              "o": true
            }
          ],
          [
            {
              "t": "text",
              "v": "ถ้าใช้รุ่นทดลองอยู่แล้วและเพิ่งซื้อคีย์ ไปที่ "
            },
            {
              "t": "path",
              "v": "ตั้งค่า → License และเครื่อง"
            },
            {
              "t": "text",
              "v": " แล้วกด "
            },
            {
              "t": "ui",
              "v": "ใส่คีย์ใหม่ / อัปเกรด",
              "o": false
            }
          ],
          [
            {
              "t": "text",
              "v": "ตรวจสถานะได้ที่ป้ายสีส้มมุมขวาบน เช่น "
            },
            {
              "t": "ui",
              "v": "PRO · ใช้ได้ถึง 5 ธ.ค. 70",
              "o": true
            },
            {
              "t": "text",
              "v": " เมื่อเหลือไม่เกิน 7 วัน ป้ายจะเปลี่ยนเป็น "
            },
            {
              "t": "bold",
              "v": "“เหลือ N วัน”"
            },
            {
              "t": "text",
              "v": " และโปรแกรมจะเตือนวันละครั้งพร้อมปุ่ม "
            },
            {
              "t": "ui",
              "v": "ต่ออายุ",
              "o": true
            }
          ]
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "ซื้อหรือต่ออายุ License ในโปรแกรม"
          }
        ]
      },
      {
        "kind": "grid",
        "variant": "two",
        "cols": [
          [
            {
              "kind": "figure",
              "img": {
                "src": "/manual/license_buy.jpg",
                "w": 1100,
                "h": 945,
                "alt": "หน้าต่างซื้อ / ต่ออายุ License",
                "caption": "หน้าต่าง “ซื้อ / ต่ออายุ License” (ภาพถ่ายเดือนธันวาคม 2569 แบบตลอดชีพ ฿999 ถึง 11 ม.ค. 2570 และ ฿1,490 ตั้งแต่ 12 ม.ค. 2570)",
                "sizeMode": "full"
              }
            }
          ],
          [
            {
              "kind": "p",
              "runs": [
                {
                  "t": "text",
                  "v": "ซื้อคีย์ PRO หรือต่ออายุคีย์เดิมได้เองในโปรแกรม จ่ายด้วยบัตรหรือ "
                },
                {
                  "t": "bold",
                  "v": "PromptPay"
                },
                {
                  "t": "text",
                  "v": " ผ่าน Stripe ไม่ต้องรอทีมงาน"
                }
              ]
            },
            {
              "kind": "list",
              "ordered": true,
              "steps": true,
              "items": [
                [
                  {
                    "t": "text",
                    "v": "กด "
                  },
                  {
                    "t": "ui",
                    "v": "ซื้อ / ต่ออายุ",
                    "o": true
                  },
                  {
                    "t": "text",
                    "v": " ที่ "
                  },
                  {
                    "t": "path",
                    "v": "ตั้งค่า → License และเครื่อง"
                  },
                  {
                    "t": "text",
                    "v": " หรือที่หน้าเปิดใช้งาน กด "
                  },
                  {
                    "t": "ui",
                    "v": "ยังไม่มีคีย์ / คีย์หมดอายุ? ซื้อหรือต่ออายุ",
                    "o": false
                  }
                ],
                [
                  {
                    "t": "text",
                    "v": "เลือกโหมดด้านบนให้ตรงความต้องการ: "
                  },
                  {
                    "t": "bold",
                    "v": "ต่ออายุคีย์เครื่องนี้"
                  },
                  {
                    "t": "text",
                    "v": " (สำหรับต่ออายุคีย์ PRO ที่ใช้อยู่) หรือ "
                  },
                  {
                    "t": "bold",
                    "v": "ซื้อคีย์ใหม่ (สำหรับอีกเครื่อง)"
                  },
                  {
                    "t": "text",
                    "v": " จากนั้นเลือกแพ็กเกจ (1 เดือน / 3 เดือน / 6 เดือน / ขายขาดตลอดชีพ) โปรแกรมจะเปิดหน้าชำระเงินใน "
                  },
                  {
                    "t": "bold",
                    "v": "Google Chrome"
                  },
                  {
                    "t": "text",
                    "v": " ให้อัตโนมัติ (ถ้าหน้าไม่ขึ้น กด "
                  },
                  {
                    "t": "ui",
                    "v": "เปิดหน้าชำระเงินอีกครั้ง",
                    "o": false
                  },
                  {
                    "t": "text",
                    "v": ")"
                  }
                ],
                [
                  {
                    "t": "bold",
                    "v": "ต่ออายุคีย์เดิม:"
                  },
                  {
                    "t": "text",
                    "v": " จ่ายเสร็จแล้วกลับมากด "
                  },
                  {
                    "t": "ui",
                    "v": "ตรวจสอบการต่ออายุ",
                    "o": true
                  },
                  {
                    "t": "text",
                    "v": " หากคีย์ยังไม่หมดอายุ วันใหม่จะบวกต่อจากวันหมดอายุเดิม (วันที่เหลือไม่หาย) หากคีย์หมดอายุแล้วจะเริ่มนับวันใหม่ตั้งแต่วันที่ชำระเงิน ไม่ต้องเปลี่ยนคีย์"
                  }
                ],
                [
                  {
                    "t": "bold",
                    "v": "ซื้อคีย์ใหม่ (หรืออัปเกรดจากคีย์ทดลอง 3 วัน):"
                  },
                  {
                    "t": "text",
                    "v": " หลังจ่ายเงิน คีย์จะขึ้นบนหน้าเว็บ และส่งไปที่อีเมลที่กรอกตอนจ่ายเงิน (ถ้าไม่เห็นให้ดูในจดหมายขยะ) คัดลอกมาวางในช่อง "
                  },
                  {
                    "t": "bold",
                    "v": "License Key"
                  },
                  {
                    "t": "text",
                    "v": " แล้วกดเปิดใช้งาน"
                  }
                ]
              ]
            },
            {
              "kind": "box",
              "tone": "note",
              "title": "จะซื้อคีย์ให้อีกเครื่อง",
              "blocks": [
                {
                  "kind": "p",
                  "runs": [
                    {
                      "t": "text",
                      "v": "ถ้าเครื่องนี้มีคีย์ PRO อยู่แล้ว หน้าต่างจะตั้งเป็นโหมด "
                    },
                    {
                      "t": "bold",
                      "v": "ต่ออายุคีย์เครื่องนี้"
                    },
                    {
                      "t": "text",
                      "v": " ให้อัตโนมัติ กดแท็บ "
                    },
                    {
                      "t": "bold",
                      "v": "ซื้อคีย์ใหม่ (สำหรับอีกเครื่อง)"
                    },
                    {
                      "t": "text",
                      "v": " ถ้าต้องการคีย์ใหม่ 1 คีย์ใช้ได้ 1 เครื่อง จ่ายด้วย PromptPay แล้วยังไม่เข้า ให้รอสักครู่แล้วกดตรวจสอบอีกครั้ง ติดปัญหาทัก LINE "
                    },
                    {
                      "t": "bold",
                      "v": "@845lmspf"
                    }
                  ]
                }
              ]
            }
          ]
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/license.jpg",
          "w": 1100,
          "h": 481,
          "alt": "หน้า License และเครื่อง",
          "caption": "ตั้งค่า → License และเครื่อง: อายุคีย์ จำนวนเครื่อง สถานะการซิงก์ และ Device ID",
          "sizeMode": "full"
        }
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "1 คีย์ ใช้ได้ 1 เครื่อง"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "คีย์จะผูกกับเครื่องที่เปิดใช้งานครั้งแรกโดยอัตโนมัติ ถ้านำคีย์เดียวกันไปใส่อีกเครื่อง จะขึ้นข้อความว่า "
          },
          {
            "t": "bold",
            "v": "“License Key นี้ผูกกับเครื่องอื่นแล้ว”"
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "ย้ายคีย์ไปเครื่องใหม่ด้วยตัวเอง"
          }
        ]
      },
      {
        "kind": "list",
        "ordered": true,
        "steps": true,
        "items": [
          [
            {
              "t": "text",
              "v": "ที่ "
            },
            {
              "t": "bold",
              "v": "เครื่องเดิม"
            },
            {
              "t": "text",
              "v": " ไปที่ "
            },
            {
              "t": "path",
              "v": "ตั้งค่า → License และเครื่อง"
            },
            {
              "t": "text",
              "v": " แล้วกด "
            },
            {
              "t": "ui",
              "v": "ถอด License / ย้ายเครื่อง",
              "o": false
            },
            {
              "t": "text",
              "v": " (มุมขวาบนของกล่อง)"
            }
          ],
          [
            {
              "t": "text",
              "v": "อ่านข้อความยืนยันแล้วกดยืนยัน โปรแกรมจะ "
            },
            {
              "t": "bold",
              "v": "ปล่อยคีย์ออกจากเครื่องนี้"
            },
            {
              "t": "text",
              "v": " และบอกว่าเหลือสิทธิ์ย้ายเองอีกกี่ครั้ง"
            }
          ],
          [
            {
              "t": "text",
              "v": "ที่ "
            },
            {
              "t": "bold",
              "v": "เครื่องใหม่"
            },
            {
              "t": "text",
              "v": " ติดตั้ง ZenFlowAI แล้วใส่ License Key เดิมในหน้าเปิดใช้งาน กด "
            },
            {
              "t": "ui",
              "v": "Activate Product",
              "o": true
            }
          ]
        ]
      },
      {
        "kind": "box",
        "tone": "warn",
        "title": "ย้ายเองได้ 2 ครั้งต่อ 30 วัน",
        "blocks": [
          {
            "kind": "list",
            "ordered": false,
            "steps": false,
            "items": [
              [
                {
                  "t": "text",
                  "v": "ถ้าเกินสิทธิ์ ระบบจะแจ้งเป็นภาษาไทยและ "
                },
                {
                  "t": "bold",
                  "v": "เครื่องเดิมยังใช้งานต่อได้ตามปกติ"
                },
                {
                  "t": "text",
                  "v": " ให้ติดต่อทีมงานทาง LINE "
                },
                {
                  "t": "bold",
                  "v": "@845lmspf"
                },
                {
                  "t": "text",
                  "v": " พร้อมคีย์และ Device ID ของเครื่องใหม่ (กด "
                },
                {
                  "t": "ui",
                  "v": "คัดลอก",
                  "o": false
                },
                {
                  "t": "text",
                  "v": " ที่ช่อง Device ID เครื่องนี้)"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "เครื่องเดิมเสียหรือเปิดไม่ได้แล้ว ก็ติดต่อทีมงานทาง LINE เช่นกัน"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "ถ้าต้องการย้ายคีย์ไปเครื่องอื่น ให้ใช้ปุ่ม "
                },
                {
                  "t": "ui",
                  "v": "ถอด License / ย้ายเครื่อง",
                  "o": false
                },
                {
                  "t": "text",
                  "v": " ในหน้า "
                },
                {
                  "t": "path",
                  "v": "ตั้งค่า → License และเครื่อง"
                },
                {
                  "t": "text",
                  "v": " เท่านั้น (ส่วนปุ่มออกจากระบบบัญชีต่าง ๆ เช่น Facebook, TikTok, Flow อยู่ในหน้า "
                },
                {
                  "t": "bold",
                  "v": "บัญชี"
                },
                {
                  "t": "text",
                  "v": " แยกตามแต่ละบัญชี)"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "คีย์ทดลอง (Trial) ย้ายเครื่องไม่ได้"
                }
              ]
            ]
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ตั้งชื่อเครื่องให้จำง่ายได้ที่ช่อง "
          },
          {
            "t": "bold",
            "v": "ชื่อเครื่องนี้"
          },
          {
            "t": "text",
            "v": " แล้วกด "
          },
          {
            "t": "ui",
            "v": "บันทึกชื่อ",
            "o": false
          },
          {
            "t": "text",
            "v": " โปรแกรมจะซิงก์ License กับเซิร์ฟเวอร์เป็นระยะ ถ้าขาดอินเทอร์เน็ตนานเกิน 24 ชั่วโมง ให้ต่อเน็ตแล้วกด "
          },
          {
            "t": "ui",
            "v": "ซิงก์ License",
            "o": false
          },
          {
            "t": "text",
            "v": " (คีย์ตลอดชีพก็ต้องต่อเน็ตซิงก์อย่างน้อยทุก 7 วัน)"
          }
        ]
      }
    ]
  },
  {
    "id": "menu",
    "no": "03",
    "title": "รู้จักหน้าจอ เมนู และตัวช่วยตั้งค่า",
    "summary": "เมนูซ้ายเรียงตามลำดับการทำงาน อ่านจากบนลงล่าง พร้อมตัวช่วยตั้งค่าเริ่มต้น 4 ขั้น",
    "blocks": [
      {
        "kind": "grid",
        "variant": "side",
        "cols": [
          [
            {
              "kind": "figure",
              "img": {
                "src": "/manual/sidebar.jpg",
                "w": 279,
                "h": 1100,
                "alt": "เมนูซ้าย",
                "caption": "เมนูซ้าย แบ่งเป็น 3 กลุ่ม",
                "sizeMode": "narrow"
              }
            }
          ],
          [
            {
              "kind": "h3",
              "runs": [
                {
                  "t": "text",
                  "v": "ปุ่มส้ม "
                },
                {
                  "t": "ui",
                  "v": "+ สร้างงานใหม่",
                  "o": true
                }
              ]
            },
            {
              "kind": "p",
              "runs": [
                {
                  "t": "text",
                  "v": "ปุ่มบนสุดของเมนู กดเมื่อไรก็พาไปเริ่มสร้างงานใหม่ทีละขั้นได้ทันที ไม่ว่าจะอยู่หน้าไหน"
                }
              ]
            },
            {
              "kind": "h3",
              "runs": [
                {
                  "t": "text",
                  "v": "เมนู 3 กลุ่ม"
                }
              ]
            },
            {
              "kind": "menumap",
              "items": [
                {
                  "title": "หน้าแรก",
                  "runs": [
                    {
                      "t": "text",
                      "v": "งานที่กำลังทำ จำนวนงานแต่ละสถานะ และปุ่มลัดเริ่มงาน"
                    }
                  ]
                },
                {
                  "title": "ทำคลิป",
                  "runs": [
                    {
                      "t": "bold",
                      "v": "ดูสด"
                    },
                    {
                      "t": "text",
                      "v": " · "
                    },
                    {
                      "t": "bold",
                      "v": "สินค้า"
                    },
                    {
                      "t": "text",
                      "v": " (Shopee · TikTok Shop · ค้นหาสินค้าใหม่) · "
                    },
                    {
                      "t": "bold",
                      "v": "คิวงาน"
                    },
                    {
                      "t": "text",
                      "v": " · "
                    },
                    {
                      "t": "bold",
                      "v": "คลังสื่อ"
                    },
                    {
                      "t": "text",
                      "v": " · "
                    },
                    {
                      "t": "bold",
                      "v": "Creative Studio"
                    }
                  ]
                },
                {
                  "title": "โพสต์และผลลัพธ์",
                  "runs": [
                    {
                      "t": "bold",
                      "v": "โพสต์"
                    },
                    {
                      "t": "text",
                      "v": " (ปฏิทินและรอบโพสต์ · ช่องทาง · TikTok Studio · มือถือ) · "
                    },
                    {
                      "t": "bold",
                      "v": "คอมเมนต์"
                    },
                    {
                      "t": "text",
                      "v": " · "
                    },
                    {
                      "t": "bold",
                      "v": "ผลลัพธ์"
                    },
                    {
                      "t": "text",
                      "v": " (ยอดขายและยอดดู · ผลการโพสต์)"
                    }
                  ]
                },
                {
                  "title": "ตั้งต้น",
                  "runs": [
                    {
                      "t": "bold",
                      "v": "คลังตั้งต้น"
                    },
                    {
                      "t": "text",
                      "v": " (พรีเซนเตอร์ · สไตล์ · บทพูด · ชุดคำสั่ง · ลายน้ำ) · "
                    },
                    {
                      "t": "bold",
                      "v": "บัญชี"
                    },
                    {
                      "t": "text",
                      "v": " · "
                    },
                    {
                      "t": "bold",
                      "v": "ตั้งค่า"
                    },
                    {
                      "t": "text",
                      "v": " · "
                    },
                    {
                      "t": "bold",
                      "v": "ช่วยเหลือ"
                    }
                  ]
                }
              ]
            },
            {
              "kind": "p",
              "runs": [
                {
                  "t": "text",
                  "v": "ตัวเลขสีแดงข้าง "
                },
                {
                  "t": "bold",
                  "v": "ดูสด"
                },
                {
                  "t": "text",
                  "v": " คือจำนวนงานที่กำลังทำอยู่"
                }
              ]
            },
            {
              "kind": "h3",
              "runs": [
                {
                  "t": "text",
                  "v": "แถบด้านบน"
                }
              ]
            },
            {
              "kind": "list",
              "ordered": false,
              "steps": false,
              "items": [
                [
                  {
                    "t": "bold",
                    "v": "ค้นหาเมนูและการตั้งค่า"
                  },
                  {
                    "t": "text",
                    "v": " กด "
                  },
                  {
                    "t": "ui",
                    "v": "Ctrl",
                    "o": false
                  },
                  {
                    "t": "text",
                    "v": " + "
                  },
                  {
                    "t": "ui",
                    "v": "K",
                    "o": false
                  },
                  {
                    "t": "text",
                    "v": " (หรือช่องค้นหาด้านบน) แล้วพิมพ์ เช่น “คิว”, “Gemini”, “Telegram” หรือ “License” ได้จากทุกหน้า (ดูภาพด้านล่าง)"
                  }
                ],
                [
                  {
                    "t": "bold",
                    "v": "ป้าย License"
                  },
                  {
                    "t": "text",
                    "v": " บอกแพ็กเกจและวันหมดอายุ เช่น “PRO · ใช้ได้ถึง 5 ธ.ค. 70”"
                  }
                ],
                [
                  {
                    "t": "bold",
                    "v": "บัญชีพร้อม 6/6"
                  },
                  {
                    "t": "text",
                    "v": " บอกว่าเชื่อมบัญชีครบกี่รายการ กดเพื่อไปเชื่อมส่วนที่ขาด"
                  }
                ],
                [
                  {
                    "t": "bold",
                    "v": "สั่งงาน AI"
                  },
                  {
                    "t": "text",
                    "v": " ("
                  },
                  {
                    "t": "ui",
                    "v": "Ctrl",
                    "o": false
                  },
                  {
                    "t": "text",
                    "v": " + "
                  },
                  {
                    "t": "ui",
                    "v": ".",
                    "o": false
                  },
                  {
                    "t": "text",
                    "v": ") พิมพ์สั่งเป็นภาษาไทย เช่น เช็กงานพัง หรือสรุปยอดโพสต์ คำสั่งที่มีผลต่อคิวจะให้กดยืนยันก่อนเสมอ"
                  }
                ],
                [
                  {
                    "t": "bold",
                    "v": "ระบบพร้อมทำงาน"
                  },
                  {
                    "t": "text",
                    "v": " จุดสีเขียวแปลว่าคิวงานทำงานปกติ"
                  }
                ],
                [
                  {
                    "t": "text",
                    "v": "ปุ่ม "
                  },
                  {
                    "t": "ui",
                    "v": "‹",
                    "o": false
                  },
                  {
                    "t": "text",
                    "v": " ข้างโลโก้ใช้ย่อหรือขยายเมนูซ้าย"
                  }
                ]
              ]
            }
          ]
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "ค้นหาเมนูและช่องตั้งค่าด้วย Ctrl + K"
          }
        ]
      },
      {
        "kind": "grid",
        "variant": "side",
        "cols": [
          [
            {
              "kind": "figure",
              "img": {
                "src": "/manual/search.jpg",
                "w": 690,
                "h": 740,
                "alt": "ค้นหาเมนูและการตั้งค่า",
                "caption": "พิมพ์ “Gemini” แล้วเจอทั้งเมนูและช่องตั้งค่า",
                "sizeMode": "full"
              }
            }
          ],
          [
            {
              "kind": "p",
              "runs": [
                {
                  "t": "text",
                  "v": "ผลค้นหาบอกด้วยว่าช่องนั้นอยู่ที่ไหน เช่น "
                },
                {
                  "t": "path",
                  "v": "ตั้งค่า › LLM และคีย์ AI › คีย์ของแต่ละค่าย"
                },
                {
                  "t": "text",
                  "v": " กดผลลัพธ์ (หรือกด Enter) โปรแกรมจะพาไปที่ช่องนั้นทันที และเปิดกล่องที่พับไว้ให้เองถ้าจำเป็น"
                }
              ]
            },
            {
              "kind": "p",
              "runs": [
                {
                  "t": "text",
                  "v": "เหมาะเมื่อจำไม่ได้ว่าการตั้งค่าอยู่เมนูไหน เช่น โทเคน Telegram, Instagram หรือเวลาส่งสรุปรายวัน"
                }
              ]
            }
          ]
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "หน้าแรก: เริ่มใช้งาน 4 ขั้น และตัวช่วยตั้งค่าเริ่มต้น"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/onboarding.jpg",
          "w": 1100,
          "h": 365,
          "alt": "เริ่มใช้งาน 4 ขั้น",
          "caption": "รายการเริ่มใช้งานบนหน้าแรก บอกว่าทำไปแล้วกี่ขั้น พร้อมปุ่ม “ตัวช่วยตั้งค่า”",
          "sizeMode": "full"
        }
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "มือใหม่ให้ทำตามรายการนี้จากบนลงล่าง กดปุ่มสีส้มด้านขวาของข้อที่ยังไม่เสร็จเพื่อไปทำขั้นนั้นได้ทันที ขั้นที่ทำแล้วจะขึ้นเครื่องหมาย ✓ สีเขียวเอง ครบ 4 ขั้นแล้ว หรือไม่อยากเห็นรายการนี้ กด "
          },
          {
            "t": "ui",
            "v": "ซ่อน",
            "o": false
          },
          {
            "t": "text",
            "v": " มุมขวาบนได้"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "ตัวช่วยตั้งค่าเริ่มต้น (Setup Wizard 4 ขั้น)"
          }
        ],
        "faq": false
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/setup_wizard.jpg",
          "w": 960,
          "h": 723,
          "alt": "ตัวช่วยตั้งค่าเริ่มต้น 4 ขั้น",
          "caption": "หน้าต่างตั้งค่าเริ่มต้นใช้งาน พาตรวจสถานะครบทั้ง 4 ขั้นตอน",
          "sizeMode": "mid"
        }
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "เมื่อเปิดใช้งานครั้งแรก (หรือกดปุ่ม "
          },
          {
            "t": "ui",
            "v": "ตัวช่วยตั้งค่า",
            "o": true
          },
          {
            "t": "text",
            "v": " บนหน้าแรก / ปุ่ม "
          },
          {
            "t": "ui",
            "v": "เปิดตัวช่วยตั้งค่าเริ่มต้น",
            "o": false
          },
          {
            "t": "text",
            "v": " ในหน้า "
          },
          {
            "t": "path",
            "v": "ช่วยเหลือ"
          },
          {
            "t": "text",
            "v": ") โปรแกรมจะเปิดหน้าต่างช่วยตั้งค่า 4 ขั้นให้ทำตามลำดับ"
          }
        ]
      },
      {
        "kind": "list",
        "ordered": true,
        "steps": true,
        "items": [
          [
            {
              "t": "bold",
              "v": "ตรวจสอบ License"
            },
            {
              "t": "text",
              "v": " ยืนยันสิทธิ์ทดลอง 3 วันหรือคีย์ PRO ของเครื่องนี้"
            }
          ],
          [
            {
              "t": "bold",
              "v": "เชื่อม AI สร้างคลิป"
            },
            {
              "t": "text",
              "v": " เช็กสถานะ "
            },
            {
              "t": "bold",
              "v": "Google Flow"
            },
            {
              "t": "text",
              "v": " หรือ "
            },
            {
              "t": "bold",
              "v": "Meta AI"
            },
            {
              "t": "text",
              "v": " (อย่างใดอย่างหนึ่ง) และ "
            },
            {
              "t": "bold",
              "v": "คีย์ Gemini"
            },
            {
              "t": "text",
              "v": " สำหรับเขียนบทและแคปชัน"
            }
          ],
          [
            {
              "t": "bold",
              "v": "เชื่อมช่องทางโพสต์"
            },
            {
              "t": "text",
              "v": " เลือกเชื่อมเพจ Facebook, TikTok Studio, Shopee Affiliate หรือช่องทางอื่นที่ใช้ประจำ"
            }
          ],
          [
            {
              "t": "bold",
              "v": "พร้อมใช้งาน"
            },
            {
              "t": "text",
              "v": " สรุปความพร้อมและพาไปเริ่มสร้างคลิปแรกได้ทันที"
            }
          ]
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "แต่ละขั้นสามารถกด "
          },
          {
            "t": "ui",
            "v": "ตรวจอีกครั้ง",
            "o": false
          },
          {
            "t": "text",
            "v": " เพื่ออัปเดตป้ายสถานะสีเขียว “พร้อม” แบบสด หรือกด "
          },
          {
            "t": "ui",
            "v": "ข้ามขั้นนี้",
            "o": false
          },
          {
            "t": "text",
            "v": " เพื่อตั้งค่าทีหลังได้ตลอดเวลา"
          }
        ]
      }
    ]
  },
  {
    "id": "setup",
    "no": "04",
    "title": "ตั้งค่าครั้งแรก",
    "summary": "ทำครั้งเดียว แล้วใช้กับทุกงาน",
    "blocks": [
      {
        "kind": "h3",
        "runs": [
          {
            "t": "k",
            "v": "4.1"
          },
          {
            "t": "text",
            "v": "LLM และคีย์ AI"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "AI ตัวหลักใช้คิดบทพากย์ สคริปต์ และแคปชันขายของให้ทุกงาน ไปที่เมนู "
          },
          {
            "t": "path",
            "v": "ตั้งค่า → LLM และคีย์ AI"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/gemini.jpg",
          "w": 1100,
          "h": 803,
          "alt": "หน้า LLM และคีย์ AI",
          "caption": "ข้อ 1 AI ตัวหลัก · ข้อ 2 กดชื่อค่ายทางซ้ายเพื่อใส่คีย์ของค่ายนั้นทางขวา",
          "sizeMode": "full"
        }
      },
      {
        "kind": "list",
        "ordered": true,
        "steps": true,
        "items": [
          [
            {
              "t": "text",
              "v": "ในข้อ "
            },
            {
              "t": "bold",
              "v": "1. AI ตัวหลัก"
            },
            {
              "t": "text",
              "v": " เลือกที่ช่อง "
            },
            {
              "t": "bold",
              "v": "ค่ายที่ใช้เป็นตัวหลัก"
            },
            {
              "t": "text",
              "v": " แนะนำ "
            },
            {
              "t": "bold",
              "v": "Gemini"
            },
            {
              "t": "text",
              "v": " เพราะมีโควตาฟรีและราคาถูก"
            }
          ],
          [
            {
              "t": "text",
              "v": "ในข้อ "
            },
            {
              "t": "bold",
              "v": "2. คีย์ของแต่ละค่าย"
            },
            {
              "t": "text",
              "v": " กดชื่อค่ายในรายการซ้าย แล้วกด "
            },
            {
              "t": "ui",
              "v": "ขอคีย์ฟรี ↗",
              "o": false
            },
            {
              "t": "text",
              "v": " เพื่อเปิดหน้าขอคีย์ คัดลอกคีย์มาวางในช่อง "
            },
            {
              "t": "bold",
              "v": "API Key"
            },
            {
              "t": "text",
              "v": " ใส่ได้หลายคีย์ คนละบรรทัด ระบบจะสลับคีย์ให้เองเมื่อคีย์ใดโควตาเต็ม และเลือก "
            },
            {
              "t": "bold",
              "v": "โมเดล"
            },
            {
              "t": "text",
              "v": " ได้ด้านล่าง สำหรับ Gemini รายการโมเดล "
            },
            {
              "t": "bold",
              "v": "อ่านสดจากคีย์ของคุณ"
            },
            {
              "t": "text",
              "v": " จึงมีรุ่นล่าสุดเสมอ (เช่น Gemini 4 และ Gemini 3.x Flash) โมเดลรุ่นเก่าที่ปิดรับผู้ใช้ใหม่แล้วจะถูกเปลี่ยนเป็นรุ่นปัจจุบันให้เอง"
            }
          ],
          [
            {
              "t": "text",
              "v": "กด "
            },
            {
              "t": "ui",
              "v": "ทดสอบคีย์ของค่ายนี้",
              "o": false
            },
            {
              "t": "text",
              "v": " (หรือ "
            },
            {
              "t": "ui",
              "v": "ทดสอบคีย์ทั้งหมด",
              "o": false
            },
            {
              "t": "text",
              "v": " มุมขวาบน) แล้วกดบันทึก ค่ายที่มีคีย์แล้วจะขึ้น “มีคีย์แล้ว” พร้อมจุดสีเขียว ค่ายที่เป็นตัวหลักจะมีป้าย "
            },
            {
              "t": "ui",
              "v": "หลัก",
              "o": true
            }
          ],
          [
            {
              "t": "text",
              "v": "ติ๊ก "
            },
            {
              "t": "bold",
              "v": "สลับไปตัวสำรองอัตโนมัติเมื่อ Error"
            },
            {
              "t": "text",
              "v": " ไว้ ถ้าค่ายหลักเรียกไม่สำเร็จ ระบบจะสลับไปใช้ค่ายอื่นที่มีคีย์ให้เอง"
            }
          ]
        ]
      },
      {
        "kind": "box",
        "tone": "note",
        "title": "การกดชื่อค่ายในข้อ 2 ไม่ได้เปลี่ยน AI ตัวหลัก",
        "blocks": [
          {
            "kind": "p",
            "runs": [
              {
                "t": "text",
                "v": "ข้อ 2 ใช้กรอกหรือแก้คีย์เท่านั้น ถ้าจะเปลี่ยนค่ายหลัก ให้เปลี่ยนที่ช่อง "
              },
              {
                "t": "bold",
                "v": "ค่ายที่ใช้เป็นตัวหลัก"
              },
              {
                "t": "text",
                "v": " ในข้อ 1 คีย์ที่บันทึกแล้วจะแสดงแบบปิดบังบางส่วน และเข้ารหัสเก็บไว้ในเครื่องนี้"
              }
            ]
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "รองรับ Gemini, KIE, DeepSeek, Typhoon, Cloudflare, OpenAI, Claude, Qwen, Grok และ OpenRouter ส่วน "
          },
          {
            "t": "bold",
            "v": "3. คีย์สร้างรูป (Muse Image)"
          },
          {
            "t": "text",
            "v": " ด้านล่างใช้เฉพาะเมื่อเลือกโมเดลรูปโฆษณาเป็น Muse Image และข้อ "
          },
          {
            "t": "bold",
            "v": "5. คีย์เสียงพากย์ & โคลนเสียง"
          },
          {
            "t": "text",
            "v": " มีปุ่มไปใส่คีย์ ElevenLabs / Fish Audio ใน Creative Studio (ไม่บังคับ)"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "ให้ AI ช่วยหาปุ่มเมื่อเว็บเปลี่ยนหน้าตา"
          }
        ],
        "faq": false
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/selector_heal.jpg",
          "w": 1100,
          "h": 382,
          "alt": "ให้ AI ช่วยหาปุ่มเมื่อเว็บเปลี่ยนหน้าตา",
          "caption": "ข้อ 1 AI ตัวหลัก: ช่อง “ให้ AI ช่วยหาปุ่มเมื่อเว็บเปลี่ยนหน้าตา”",
          "sizeMode": "full"
        }
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "Google Flow, Meta AI, ChatGPT และ Gemini ปรับหน้าเว็บบ่อย ถ้าระบบหาช่องพิมพ์หรือปุ่มเตรียมงานไม่เจอ AI ตัวหลักของคุณจะช่วยหาให้ งานจึงไม่ล้มกลางทาง เมื่อ AI ช่วยหาปุ่มในงานไหน การ์ดงานจะมีหมายเหตุบอกไว้"
          }
        ]
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "bold",
              "v": "เปิด (แนะนำ)"
            },
            {
              "t": "text",
              "v": " เป็นค่าเริ่มต้น · "
            },
            {
              "t": "bold",
              "v": "บันทึกอย่างเดียว"
            },
            {
              "t": "text",
              "v": " AI ตอบแต่ระบบไม่ใช้คำตอบ · "
            },
            {
              "t": "bold",
              "v": "ปิด"
            }
          ],
          [
            {
              "t": "text",
              "v": "ระบบส่งไปแค่ชื่อปุ่มบนหน้าเว็บ (ตัดอีเมล เบอร์โทร และชื่อบัญชีออกแล้ว) ไปยัง AI ที่คุณใส่คีย์ไว้ ใช้ไม่เกิน 30 ครั้งต่อวัน"
            }
          ],
          [
            {
              "t": "text",
              "v": "AI "
            },
            {
              "t": "bold",
              "v": "ไม่กดปุ่มโพสต์ แชร์ ลบ ซื้อ หรือปุ่มที่ใช้เครดิต"
            },
            {
              "t": "text",
              "v": " เด็ดขาด"
            }
          ]
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "k",
            "v": "4.2"
          },
          {
            "t": "text",
            "v": "Shopee Open API (ดึงสินค้าโดยไม่เปิดเบราว์เซอร์)"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ข้อ "
          },
          {
            "t": "bold",
            "v": "4"
          },
          {
            "t": "text",
            "v": " ในหน้าเดียวกัน ("
          },
          {
            "t": "path",
            "v": "ตั้งค่า → LLM และคีย์ AI"
          },
          {
            "t": "text",
            "v": ") ช่วยให้ดึงสินค้า ค่าคอม และสร้างลิงก์ "
          },
          {
            "t": "mono",
            "v": "s.shopee.co.th"
          },
          {
            "t": "text",
            "v": " ได้เร็วขึ้น โดยไม่ต้องเปิดหน้าต่าง Chrome (ไม่บังคับ)"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/open_api.jpg",
          "w": 1100,
          "h": 288,
          "alt": "Shopee Affiliate Open API",
          "caption": "ข้อ 4 ในหน้า LLM และคีย์ AI",
          "sizeMode": "full"
        }
      },
      {
        "kind": "list",
        "ordered": true,
        "steps": true,
        "items": [
          [
            {
              "t": "text",
              "v": "กด "
            },
            {
              "t": "ui",
              "v": "ขอ AppID / Secret",
              "o": false
            },
            {
              "t": "text",
              "v": " เพื่อเปิดหน้า Open API ในบัญชี Shopee Affiliate ของคุณ แล้วคัดลอก "
            },
            {
              "t": "bold",
              "v": "AppID"
            },
            {
              "t": "text",
              "v": " และ "
            },
            {
              "t": "bold",
              "v": "Secret"
            },
            {
              "t": "text",
              "v": " มา"
            }
          ],
          [
            {
              "t": "text",
              "v": "วางในช่อง AppID และ Secret แล้วกด "
            },
            {
              "t": "ui",
              "v": "ทดสอบการเชื่อมต่อ",
              "o": false
            },
            {
              "t": "text",
              "v": " จากนั้นกดบันทึก"
            }
          ],
          [
            {
              "t": "text",
              "v": "ถ้าต้องการเลิกใช้ ติ๊ก "
            },
            {
              "t": "bold",
              "v": "ลบ AppID และ Secret ที่บันทึกไว้"
            },
            {
              "t": "text",
              "v": " แล้วบันทึก"
            }
          ]
        ]
      },
      {
        "kind": "box",
        "tone": "tip",
        "title": "ไม่ใส่ก็ใช้งานได้",
        "blocks": [
          {
            "kind": "p",
            "runs": [
              {
                "t": "text",
                "v": "ถ้าเว้นว่าง หรือ Open API ใช้ไม่ได้ชั่วคราว โปรแกรมจะกลับไปดึงสินค้าด้วยการเปิดเบราว์เซอร์แบบเดิมให้เอง (ต้องเข้าสู่ระบบ Shopee Affiliate ในหน้าบัญชีไว้) Secret ที่บันทึกแล้วจะแสดงแบบปิดบัง"
              }
            ]
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "k",
            "v": "4.3"
          },
          {
            "t": "text",
            "v": "บัญชี"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ไปที่ "
          },
          {
            "t": "path",
            "v": "บัญชี"
          },
          {
            "t": "text",
            "v": " แล้วกดปุ่มใต้ชื่อบริการเพื่อเปิดหน้าต่างล็อกอิน ล็อกอินให้เสร็จแล้วปิดหน้าต่างนั้น ป้ายจะเปลี่ยนเป็น “เชื่อมต่อแล้ว” สีเขียวเอง เชื่อมเฉพาะบริการที่ใช้ก็พอ"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/accounts.jpg",
          "w": 1100,
          "h": 1580,
          "alt": "หน้าบัญชี",
          "caption": "ซ้าย: บัญชีที่ใช้สร้างคลิปและรูป · ขวา: สินค้าและช่องทางโพสต์ · ล่าง: โควตาโพสต์ต่อบัญชี",
          "sizeMode": "mid"
        }
      },
      {
        "kind": "table",
        "headers": [
          "บริการ",
          "ใช้ทำอะไร"
        ],
        "rows": [
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "Google Flow"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "สร้างวิดีโอ AI ยาว "
                },
                {
                  "t": "bold",
                  "v": "10 หรือ 15 วินาที"
                },
                {
                  "t": "text",
                  "v": " (ค่าเริ่มต้น 15) กด "
                },
                {
                  "t": "ui",
                  "v": "จัดการบัญชี",
                  "o": false
                },
                {
                  "t": "text",
                  "v": " เพื่อเพิ่มบัญชีสำรองหลายบัญชี และกด "
                },
                {
                  "t": "ui",
                  "v": "อ่านเครดิต",
                  "o": false
                },
                {
                  "t": "text",
                  "v": " เพื่อดูเครดิตคงเหลือ (ไม่เสียเครดิต) ใช้โมเดล "
                },
                {
                  "t": "bold",
                  "v": "Omni 1.2 Flash"
                },
                {
                  "t": "text",
                  "v": " ระบบสลับโมเดลและกดยอมรับหน้าต่าง “Rights to use this image” ให้เอง หากบัญชีใดเครดิตไม่พอ ระบบจะ "
                },
                {
                  "t": "bold",
                  "v": "แจ้งทันทีและสลับไปบัญชีสำรองให้อัตโนมัติ"
                },
                {
                  "t": "text",
                  "v": " โดยไม่ค้างรอนาน 10 นาที การ์ดบัญชีมีป้ายแดง "
                },
                {
                  "t": "bold",
                  "v": "“ยังไม่ได้ล็อกอิน”"
                },
                {
                  "t": "text",
                  "v": " หรือ "
                },
                {
                  "t": "bold",
                  "v": "“หลุดจากระบบ ต้องล็อกอินใหม่”"
                },
                {
                  "t": "text",
                  "v": " เมื่อบัญชีนั้นใช้งานไม่ได้ ให้กด "
                },
                {
                  "t": "ui",
                  "v": "เปิด Chrome ล็อกอิน",
                  "o": true
                },
                {
                  "t": "text",
                  "v": " แล้วล็อกอิน Google ใหม่"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "Meta Vibes (Meta AI)"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "เอนจินสร้างวิดีโอ AI อีกตัวเลือก เลือกความยาวคลิป "
                },
                {
                  "t": "bold",
                  "v": "10, 15, 20 หรือ 30 วินาที"
                },
                {
                  "t": "text",
                  "v": " เป็นค่าเริ่มต้นในหน้าตั้งค่า และเปลี่ยนทีละงานได้ในหน้าสร้างงาน (10 วิเป็นคลิปเดียว · 15 วิสร้างแบบ 10+5 วิ · 20 วิสร้าง 10+10 วิ · 30 วิสร้าง 3 ท่อน 10+10+10 วิ ตรงความยาวไม่ตัดจบกลางเสียง และรูปสินค้าหลายสีจะตัดโฟกัสใช้แค่ 1 สีให้ตรงสินค้าจริงมากขึ้น)"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ChatGPT"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "สร้างรูปปกคลิปและรูปโฆษณา (ใช้บัญชี ChatGPT บนเว็บ หรือคีย์ OpenAI) ถ้าหน้า ChatGPT เปิดไม่ขึ้นภายใน 60 วินาที ระบบจะสลับไปทำรูปด้วย "
                },
                {
                  "t": "bold",
                  "v": "Gemini"
                },
                {
                  "t": "text",
                  "v": " แทนให้เอง"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "Shopee"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ดึงสินค้า ค่าคอมมิชชัน และลิงก์ Affiliate"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "Facebook"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "โพสต์ลงเพจ โปรไฟล์ส่วนตัว และ "
                },
                {
                  "t": "bold",
                  "v": "กลุ่ม Facebook"
                },
                {
                  "t": "text",
                  "v": " (ไม่จำกัดกลุ่ม สลับโพสต์ในนามโปรไฟล์หรือเพจได้ พร้อมพรีวิวจอสด) กด "
                },
                {
                  "t": "ui",
                  "v": "จัดการเพจ Facebook",
                  "o": false
                },
                {
                  "t": "text",
                  "v": " เพื่อเลือกเพจ หรือจัดการกลุ่มและชุดกลุ่มได้จากหน้าบัญชี/ตั้งค่า"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "TikTok Studio"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "โพสต์หรือตั้งเวลาโพสต์ลง TikTok"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "Instagram Reels · YouTube Shorts"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "เข้าสู่ระบบครั้งเดียวแล้วโพสต์ได้ ดูหัวข้อ 4.4 ก่อนใช้"
                }
              ]
            }
          ]
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "หน้าบัญชีมีปุ่ม "
          },
          {
            "t": "ui",
            "v": "ตรวจสถานะจริง",
            "o": false
          },
          {
            "t": "text",
            "v": " สำหรับเช็กคุกกี้และวันหมดอายุจริงของบัญชี (ป้องกันสถานะขึ้นเขียวแต่ล็อกอินหมดอายุ) และปุ่ม "
          },
          {
            "t": "ui",
            "v": "ออกจากระบบบัญชีนี้",
            "o": false
          },
          {
            "t": "text",
            "v": " แยกตามแต่ละบัญชีเพื่อสลับบัญชีใหม่ได้อย่างปลอดภัยโดยไม่กระทบ License ของเครื่อง"
          }
        ]
      },
      {
        "kind": "box",
        "tone": "tip",
        "title": "ล็อกอินเครื่องมือสร้างวิดีโอแค่ตัวเดียวก็ได้",
        "blocks": [
          {
            "kind": "p",
            "runs": [
              {
                "t": "text",
                "v": "ถ้าล็อกอินไว้แค่ Google Flow หรือแค่ Meta AI งานทุกงานจะใช้ตัวที่ล็อกอินไว้ให้เอง แม้งานนั้นจะตั้งไว้เป็นอีกตัว ถ้าล็อกอินทั้งสองตัว จะใช้ "
              },
              {
                "t": "bold",
                "v": "โมเดลวิดีโอ"
              },
              {
                "t": "text",
                "v": " ที่ตั้งไว้ (ค่าเริ่มต้นคือ Google Flow) เปลี่ยนได้ที่ "
              },
              {
                "t": "path",
                "v": "ตั้งค่า → การสร้างคลิป → โมเดลวิดีโอ"
              }
            ]
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "เพิ่มเพจ Facebook ที่จะโพสต์"
          }
        ],
        "faq": false
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/fb_settings.jpg",
          "w": 1100,
          "h": 524,
          "alt": "ค้นหาเพจ Facebook ของฉัน",
          "caption": "ตั้งค่า → เพจและกลุ่ม Facebook",
          "sizeMode": "full"
        }
      },
      {
        "kind": "list",
        "ordered": true,
        "steps": true,
        "items": [
          [
            {
              "t": "text",
              "v": "ไปที่ "
            },
            {
              "t": "path",
              "v": "ตั้งค่า → เพจและกลุ่ม Facebook"
            }
          ],
          [
            {
              "t": "text",
              "v": "ถ้ายังไม่เคยล็อกอิน กด "
            },
            {
              "t": "ui",
              "v": "ยังไม่ได้ล็อกอิน? เข้าสู่ระบบ Facebook",
              "o": false
            },
            {
              "t": "text",
              "v": " ระบบจะเปิดหน้าต่าง Chrome ให้ล็อกอิน Facebook เสร็จแล้วปิดหน้าต่างนั้น"
            }
          ],
          [
            {
              "t": "text",
              "v": "กด "
            },
            {
              "t": "ui",
              "v": "ค้นหาเพจของฉัน",
              "o": true
            },
            {
              "t": "text",
              "v": " ระบบจะดึงรายชื่อเพจที่คุณดูแลอยู่มาให้ เลือกเพจที่จะใช้โพสต์ เพจที่เพิ่มแล้วจะอยู่ในกล่อง "
            },
            {
              "t": "bold",
              "v": "รายการเพจที่เชื่อมต่อแล้ว"
            }
          ]
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "k",
            "v": "4.4"
          },
          {
            "t": "text",
            "v": "ค่าเริ่มต้น ป้าย AI และบัญชี Instagram / YouTube / Threads"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ไปที่ "
          },
          {
            "t": "path",
            "v": "ตั้งค่า"
          },
          {
            "t": "text",
            "v": " แล้วเลือกหมวดทางซ้าย เช่น "
          },
          {
            "t": "bold",
            "v": "การสร้างคลิป"
          },
          {
            "t": "text",
            "v": " · "
          },
          {
            "t": "bold",
            "v": "ช่องทางโพสต์"
          },
          {
            "t": "text",
            "v": " · "
          },
          {
            "t": "bold",
            "v": "กฎการโพสต์และแจ้งเตือน"
          },
          {
            "t": "text",
            "v": " · "
          },
          {
            "t": "bold",
            "v": "สำรองและอัปเดต"
          },
          {
            "t": "text",
            "v": " แก้แล้วกด "
          },
          {
            "t": "ui",
            "v": "บันทึกการตั้งค่าระบบ",
            "o": true
          },
          {
            "t": "text",
            "v": " ด้านล่าง ถ้าอยากเห็นทุกอย่างรวมกัน เลือก "
          },
          {
            "t": "bold",
            "v": "ดูทุกค่าในหน้าเดียว"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/settings_simple.jpg",
          "w": 1100,
          "h": 803,
          "alt": "ตั้งค่าเริ่มต้นและโพสต์ แบบง่าย",
          "caption": "หมวดอยู่ทางซ้าย มุมมอง แบบง่าย แสดงเฉพาะค่าที่ใช้บ่อย ปุ่มบันทึกอยู่ด้านล่างเสมอ",
          "sizeMode": "full"
        }
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "ui",
              "v": "แบบง่าย",
              "o": true
            },
            {
              "t": "text",
              "v": " (ค่าเริ่มต้น) แสดงเฉพาะค่าที่ใช้บ่อย เช่น โมเดลวิดีโอ "
            },
            {
              "t": "bold",
              "v": "ความยาวคลิป Google Flow"
            },
            {
              "t": "text",
              "v": " "
            },
            {
              "t": "bold",
              "v": "ความยาวคลิป Meta AI"
            },
            {
              "t": "text",
              "v": " โมเดลรูปโฆษณา วิธีโพสต์ ป้าย AI สวิตช์ช่องทาง (รวม "
            },
            {
              "t": "bold",
              "v": "Facebook กลุ่ม"
            },
            {
              "t": "text",
              "v": ") และกฎการโพสต์หลัก พร้อมกล่องพับ "
            },
            {
              "t": "bold",
              "v": "ตัวเลือกเสริมวิดีโอ เสียง และประหยัดเครดิต Google Flow (Thrift Mode)"
            }
          ],
          [
            {
              "t": "bold",
              "v": "ความยาวคลิป Google Flow (10 / 15 วินาที)"
            },
            {
              "t": "text",
              "v": " เลือกได้ในกล่อง "
            },
            {
              "t": "bold",
              "v": "1. ค่าเริ่มต้นสร้างคอนเทนต์"
            },
            {
              "t": "text",
              "v": " — ค่าเริ่มต้น "
            },
            {
              "t": "bold",
              "v": "15 วินาที"
            },
            {
              "t": "text",
              "v": " หรือเลือก "
            },
            {
              "t": "bold",
              "v": "10 วินาที"
            },
            {
              "t": "text",
              "v": " เมื่ออยากได้คลิปสั้นกระชับ ทำเป็นคลิปเดียวต่อเนื่อง (ใช้โมเดล Omni)"
            }
          ],
          [
            {
              "t": "bold",
              "v": "ความยาวคลิป Meta AI (10 / 15 / 20 / 30 วินาที)"
            },
            {
              "t": "text",
              "v": " อยู่ในกล่องเดียวกัน — "
            },
            {
              "t": "bold",
              "v": "10 วินาที"
            },
            {
              "t": "text",
              "v": " เป็นคลิปเดียวของ Meta AI ไม่ต้องต่อ ค่าเริ่มต้น "
            },
            {
              "t": "bold",
              "v": "15 วินาที"
            },
            {
              "t": "text",
              "v": " (สร้าง 2 ท่อน 10 + 5 วิ) "
            },
            {
              "t": "bold",
              "v": "20 วินาที"
            },
            {
              "t": "text",
              "v": " (10 + 10 วิ) หรือเลือก "
            },
            {
              "t": "bold",
              "v": "30 วินาที"
            },
            {
              "t": "text",
              "v": " (3 ท่อน 10 + 10 + 10 วิ) เมื่ออยากได้คลิปรีวิวยาวเต็มอิ่ม พร้อมตัวเลือก "
            },
            {
              "t": "bold",
              "v": "ปิดเสียงพูด AI (ใช้เพลง BGM ล้วน)"
            },
            {
              "t": "text",
              "v": " ทั้งสองช่องเป็นค่าเริ่มต้น เปลี่ยนทีละงานได้ในขั้นที่ 2 ของการสร้างงาน (บทที่ 5)"
            }
          ],
          [
            {
              "t": "ui",
              "v": "ขั้นสูง",
              "o": false
            },
            {
              "t": "text",
              "v": " แสดงทุกค่า รวมถึง "
            },
            {
              "t": "bold",
              "v": "บัญชี Instagram / YouTube / Threads"
            },
            {
              "t": "text",
              "v": " และ "
            },
            {
              "t": "bold",
              "v": "การแจ้งเตือนเข้ามือถือ"
            },
            {
              "t": "text",
              "v": " (หัวข้อ 4.5)"
            }
          ],
          [
            {
              "t": "text",
              "v": "ค่าที่ซ่อนอยู่ในแบบง่ายยังทำงานตามที่ตั้งไว้เดิม การสลับมุมมองไม่ได้ลบหรือเปลี่ยนค่าใด ๆ"
            }
          ]
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "Instagram Reels และ YouTube Shorts เชื่อมได้ 2 วิธี คือ "
          },
          {
            "t": "bold",
            "v": "เข้าสู่ระบบ"
          },
          {
            "t": "text",
            "v": " ในหน้าบัญชี หรือ "
          },
          {
            "t": "bold",
            "v": "ใส่โทเคน"
          },
          {
            "t": "text",
            "v": " แบบเดิม ส่วน Threads ใช้โทเคนอย่างเดียว ปุ่มเข้าสู่ระบบและการมองเห็นคลิปอยู่ในกล่อง "
          },
          {
            "t": "bold",
            "v": "บัญชีโพสต์ Instagram / YouTube / Threads"
          },
          {
            "t": "text",
            "v": " ใต้สวิตช์ช่องทาง ช่องใส่โทเคนพับอยู่ใต้หัวข้อ "
          },
          {
            "t": "bold",
            "v": "ขั้นสูง: ใช้โทเคนแทนการเข้าสู่ระบบ"
          },
          {
            "t": "text",
            "v": " ส่วนกล่อง Threads ต้องสลับหน้าตั้งค่าเป็น "
          },
          {
            "t": "ui",
            "v": "ขั้นสูง",
            "o": false
          },
          {
            "t": "text",
            "v": " ก่อนจึงจะเห็น"
          }
        ]
      },
      {
        "kind": "grid",
        "variant": "two",
        "cols": [
          [
            {
              "kind": "figure",
              "img": {
                "src": "/manual/defaults.jpg",
                "w": 1100,
                "h": 803,
                "alt": "ค่าเริ่มต้นและสวิตช์ช่องทาง",
                "caption": "มุมมองขั้นสูง: โมเดลเริ่มต้น การโพสต์ ป้าย AI และสวิตช์ช่องทาง",
                "sizeMode": "full"
              }
            }
          ],
          [
            {
              "kind": "figure",
              "img": {
                "src": "/manual/social.jpg",
                "w": 1200,
                "h": 1219,
                "alt": "บัญชีโพสต์ Instagram YouTube Threads",
                "caption": "เข้าสู่ระบบ Instagram / YouTube และช่องกรอกข้อมูล Threads",
                "sizeMode": "full"
              }
            }
          ]
        ]
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "bold",
              "v": "ค่าเริ่มต้นช่องทางการโพสต์อัตโนมัติ"
            },
            {
              "t": "text",
              "v": " เปิดสวิตช์ช่องทางที่ใช้ประจำ งานใหม่ทุกงานจะเปิดช่องทางเหล่านี้ไว้ให้ ถ้าปิดทั้งหมด ระบบจะสร้างไฟล์ไว้ให้ดาวน์โหลดอย่างเดียว"
            }
          ],
          [
            {
              "t": "bold",
              "v": "Instagram Reels (แบบโทเคน)"
            },
            {
              "t": "text",
              "v": " ใส่ Instagram User ID (ตัวเลข) และ Access Token"
            }
          ],
          [
            {
              "t": "bold",
              "v": "YouTube Shorts (แบบโทเคน)"
            },
            {
              "t": "text",
              "v": " ใส่ OAuth Client ID, Client Secret และ Refresh Token"
            }
          ],
          [
            {
              "t": "bold",
              "v": "การมองเห็นคลิปของ YouTube"
            },
            {
              "t": "text",
              "v": " เลือก ส่วนตัว / ไม่เป็นสาธารณะ / สาธารณะ ใช้กับทั้งแบบเข้าสู่ระบบและแบบโทเคน"
            }
          ],
          [
            {
              "t": "bold",
              "v": "Threads"
            },
            {
              "t": "text",
              "v": " ใส่ Threads User ID และ Access Token และต้องมี bucket ของ Cloudflare R2 สำหรับพักไฟล์วิดีโอชั่วคราวระหว่างอัปโหลด"
            }
          ],
          [
            {
              "t": "text",
              "v": "ช่องทางที่ยังไม่พร้อมจะมีแถบเตือนสีส้ม “ยังไม่ได้เชื่อมบัญชี” ในหน้าสร้างงานและหน้าช่องทางโพสต์ เมื่อเชื่อมเสร็จแถบจะหายไปเอง"
            }
          ],
          [
            {
              "t": "text",
              "v": "มุมขวาของกล่อง Instagram และ YouTube บอกว่า "
            },
            {
              "t": "bold",
              "v": "เข้าสู่ระบบแล้วหรือยัง"
            },
            {
              "t": "text",
              "v": " ส่วนกล่อง Threads บอกว่ายังขาดอะไร คีย์ที่บันทึกแล้วจะแสดงแบบปิดบัง เว้นช่องว่างไว้เพื่อใช้ค่าเดิม หรือกด "
            },
            {
              "t": "ui",
              "v": "ล้างค่านี้",
              "o": false
            },
            {
              "t": "text",
              "v": " แล้วบันทึกเพื่อลบออก"
            }
          ]
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "เข้าสู่ระบบ YouTube และ Instagram โดยไม่ใช้โทเคน"
          }
        ],
        "faq": false
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/web_login.jpg",
          "w": 609,
          "h": 705,
          "alt": "การ์ด Instagram Reels และ YouTube Shorts ในหน้าบัญชี",
          "caption": "บัญชี → Instagram Reels และ YouTube Shorts",
          "sizeMode": "mid"
        }
      },
      {
        "kind": "list",
        "ordered": true,
        "steps": true,
        "items": [
          [
            {
              "t": "text",
              "v": "ไปที่ "
            },
            {
              "t": "path",
              "v": "บัญชี"
            },
            {
              "t": "text",
              "v": " กด "
            },
            {
              "t": "ui",
              "v": "เข้าสู่ระบบ YouTube",
              "o": false
            },
            {
              "t": "text",
              "v": " หรือ "
            },
            {
              "t": "ui",
              "v": "เข้าสู่ระบบ Instagram",
              "o": false
            }
          ],
          [
            {
              "t": "text",
              "v": "ล็อกอินในหน้าต่างที่เปิดขึ้น YouTube ให้เข้าจนเห็นหน้า YouTube Studio ส่วน Instagram ให้เข้าจนเห็นหน้าฟีด แล้วปิดหน้าต่างนั้น"
            }
          ],
          [
            {
              "t": "text",
              "v": "ป้ายบนการ์ดจะเปลี่ยนเป็น “พร้อมโพสต์” จากนั้นเปิดช่องทางนั้นในงานได้เลย"
            }
          ]
        ]
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "text",
              "v": "YouTube โพสต์คลิปเป็น "
            },
            {
              "t": "bold",
              "v": "สาธารณะ"
            },
            {
              "t": "text",
              "v": " ถ้ายังไม่เคยตั้งค่าไว้ ถ้าค่าที่บันทึกไว้เป็นส่วนตัว การ์ดจะบอกและมีปุ่ม "
            },
            {
              "t": "ui",
              "v": "เปลี่ยนเป็นสาธารณะ",
              "o": false
            },
            {
              "t": "text",
              "v": " เปลี่ยนได้ที่ "
            },
            {
              "t": "ui",
              "v": "เพิ่มเติม ▾",
              "o": false
            },
            {
              "t": "text",
              "v": " → "
            },
            {
              "t": "bold",
              "v": "การมองเห็นคลิปและโทเคน"
            }
          ],
          [
            {
              "t": "text",
              "v": "ถ้างานขึ้น "
            },
            {
              "t": "bold",
              "v": "รอยืนยันผล"
            },
            {
              "t": "text",
              "v": " แปลว่าโปรแกรมกดโพสต์แล้วแต่อ่านผลกลับมาไม่ได้ ให้เปิดดูในบัญชีว่าคลิปขึ้นหรือยัง ถ้าสั่งงานซ้ำ โปรแกรมจะข้ามช่องทางนั้นเพื่อไม่ให้โพสต์ซ้ำ"
            }
          ]
        ]
      },
      {
        "kind": "box",
        "tone": "warn",
        "title": "อ่านก่อนใช้กับ Instagram",
        "blocks": [
          {
            "kind": "p",
            "runs": [
              {
                "t": "text",
                "v": "วิธีนี้ให้โปรแกรมทำงานบนหน้าเว็บแทนคุณ แต่ Instagram ห้ามใช้ระบบอัตโนมัติที่ไม่ได้รับอนุญาต บัญชีอาจถูกจำกัดได้ ควรลองกับบัญชีที่ไม่ใช่บัญชีหลักก่อน และเริ่มจากวันละไม่กี่คลิป"
              }
            ]
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "k",
            "v": "4.5"
          },
          {
            "t": "text",
            "v": "แจ้งเตือนและสรุปผลประจำวันเข้ามือถือ"
          }
        ]
      },
      {
        "kind": "grid",
        "variant": "side",
        "cols": [
          [
            {
              "kind": "figure",
              "img": {
                "src": "/manual/notify.jpg",
                "w": 1100,
                "h": 405,
                "alt": "แจ้งเตือนเข้ามือถือและสรุปผลประจำวัน",
                "caption": "กล่องแจ้งเตือนเข้ามือถือ (มุมมองขั้นสูง)",
                "sizeMode": "full"
              }
            }
          ],
          [
            {
              "kind": "p",
              "runs": [
                {
                  "t": "text",
                  "v": "ส่งข้อความเข้า "
                },
                {
                  "t": "bold",
                  "v": "Telegram"
                },
                {
                  "t": "text",
                  "v": " หรือ "
                },
                {
                  "t": "bold",
                  "v": "Discord"
                },
                {
                  "t": "text",
                  "v": " ได้ อยู่ใน "
                },
                {
                  "t": "path",
                  "v": "ตั้งค่า → กฎการโพสต์และแจ้งเตือน"
                },
                {
                  "t": "text",
                  "v": " (กด "
                },
                {
                  "t": "ui",
                  "v": "ขั้นสูง",
                  "o": false
                },
                {
                  "t": "text",
                  "v": " ก่อน)"
                }
              ]
            },
            {
              "kind": "list",
              "ordered": true,
              "steps": true,
              "items": [
                [
                  {
                    "t": "text",
                    "v": "ใส่ "
                  },
                  {
                    "t": "bold",
                    "v": "Discord / Webhook URL"
                  },
                  {
                    "t": "text",
                    "v": " หรือ "
                  },
                  {
                    "t": "bold",
                    "v": "Telegram Bot Token"
                  },
                  {
                    "t": "text",
                    "v": " กับ "
                  },
                  {
                    "t": "bold",
                    "v": "Telegram Chat ID"
                  }
                ],
                [
                  {
                    "t": "text",
                    "v": "ติ๊กเหตุการณ์ที่อยากรู้: เซสชันหมดอายุ งานล้มเหลว หรือโพสต์สำเร็จ แล้วกด "
                  },
                  {
                    "t": "ui",
                    "v": "ทดสอบส่งแจ้งเตือน",
                    "o": false
                  }
                ],
                [
                  {
                    "t": "text",
                    "v": "ติ๊ก "
                  },
                  {
                    "t": "bold",
                    "v": "ส่งสรุปผลประจำวัน"
                  },
                  {
                    "t": "text",
                    "v": " แล้วตั้ง "
                  },
                  {
                    "t": "bold",
                    "v": "เวลาส่ง"
                  },
                  {
                    "t": "text",
                    "v": " (ค่าเริ่มต้น 21:00 ตามนาฬิกาเครื่องนี้) ระบบจะสรุปจำนวนโพสต์สำเร็จ ล้มเหลว และงานที่รอคุณตรวจของวันนั้นส่งให้วันละครั้ง"
                  }
                ],
                [
                  {
                    "t": "text",
                    "v": "กด "
                  },
                  {
                    "t": "ui",
                    "v": "ดูตัวอย่างสรุป",
                    "o": false
                  },
                  {
                    "t": "text",
                    "v": " เพื่อดูข้อความก่อน หรือ "
                  },
                  {
                    "t": "ui",
                    "v": "ส่งสรุปตอนนี้",
                    "o": false
                  },
                  {
                    "t": "text",
                    "v": " เพื่อลองส่งจริง แล้วกดบันทึก"
                  }
                ]
              ]
            },
            {
              "kind": "box",
              "tone": "note",
              "title": "ต้องเปิดโปรแกรมไว้",
              "blocks": [
                {
                  "kind": "p",
                  "runs": [
                    {
                      "t": "text",
                      "v": "สรุปประจำวันส่งจากเครื่องนี้ ถึงเวลาส่งแล้วโปรแกรมต้องเปิดอยู่ ใช้ได้ในรุ่น PRO"
                    }
                  ]
                }
              ]
            }
          ]
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "k",
            "v": "4.6"
          },
          {
            "t": "text",
            "v": "คลังตั้งต้น: พรีเซนเตอร์ สไตล์ บทพูด ชุดคำสั่ง และลายน้ำ"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ค่าที่ใช้ซ้ำทุกงานอยู่ที่เมนู "
          },
          {
            "t": "path",
            "v": "คลังตั้งต้น"
          },
          {
            "t": "text",
            "v": " ในเมนูซ้าย มี "
          },
          {
            "t": "bold",
            "v": "5 หน้า"
          },
          {
            "t": "text",
            "v": " (สลับได้ด้วยแท็บด้านบน)"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/presets_presenter.jpg",
          "w": 1100,
          "h": 923,
          "alt": "คลังตั้งต้น พรีเซนเตอร์",
          "caption": "คลังตั้งต้น → พรีเซนเตอร์",
          "sizeMode": "full"
        }
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "bold",
              "v": "พรีเซนเตอร์"
            },
            {
              "t": "text",
              "v": " นายแบบ / นางแบบที่ปรากฏในคลิป มีแบบตั้งต้นให้ 2 คน กด "
            },
            {
              "t": "ui",
              "v": "เพิ่มพรีเซนเตอร์",
              "o": true
            },
            {
              "t": "text",
              "v": " เพื่อเพิ่มรูปของคุณเอง แล้วเลือก "
            },
            {
              "t": "bold",
              "v": "เพศพรีเซนเตอร์"
            },
            {
              "t": "text",
              "v": " (ให้ระบบดูจากรูป / ผู้ชาย / ผู้หญิง) เพื่อให้คนในคลิปและเสียงพูดตรงกัน กด "
            },
            {
              "t": "ui",
              "v": "ปรับแต่ง",
              "o": false
            },
            {
              "t": "text",
              "v": " เพื่อตั้งค่าเพศ ส่วนสูง รูปร่าง บุคลิก คำลงท้าย และชุดเสื้อผ้า (ส่งผลถึงรูปโฆษณา AI ด้วย) พร้อมปุ่มเจนรูปพรีเซนเตอร์ใหม่ในคลิกเดียว และคลิกดูรูปขนาดใหญ่ได้ กด "
            },
            {
              "t": "ui",
              "v": "ใช้สร้างงานใหม่",
              "o": false
            },
            {
              "t": "text",
              "v": " เพื่อเริ่มงานด้วยพรีเซนเตอร์คนนั้น (หรือเลือกโหมด “สินค้าล้วน” ในหน้าสร้างงาน)"
            }
          ],
          [
            {
              "t": "bold",
              "v": "สไตล์"
            },
            {
              "t": "text",
              "v": " เลือก "
            },
            {
              "t": "bold",
              "v": "รูปแบบวิดีโอ"
            },
            {
              "t": "text",
              "v": " (คลิปเดียวต่อเนื่อง แนะนำ ยาวตามที่ตั้งไว้ 10 / 15 / 20 / 30 วินาที · หรือหลายฉากตัดต่อ 4 ซีน 15 วินาที) และ "
            },
            {
              "t": "bold",
              "v": "โทนการนำเสนอ"
            },
            {
              "t": "text",
              "v": " (ตื่นเต้น · บรรยาย · สนุก · พรีเมียม) แล้วกด "
            },
            {
              "t": "ui",
              "v": "บันทึกสไตล์เริ่มต้น",
              "o": false
            },
            {
              "t": "text",
              "v": " งานใหม่จะใช้โทนนี้ เว้นแต่คุณเลือกโทนอื่นในงานนั้น"
            }
          ],
          [
            {
              "t": "bold",
              "v": "บทพูด (สไตล์บทพากย์ไทย)"
            },
            {
              "t": "text",
              "v": " เขียนคำสั่งสั้น ๆ ให้ AI เขียนบทพากย์ตามสไตล์ช่องของคุณ เช่น คำทักทาย คำลงท้าย น้ำเสียง หรือคำที่ห้ามพูด (สร้างเก็บไว้ได้สูงสุด 20 สไตล์) กด "
            },
            {
              "t": "ui",
              "v": "เพิ่มสไตล์",
              "o": true
            },
            {
              "t": "text",
              "v": " เพื่อสร้างใหม่ และกด "
            },
            {
              "t": "ui",
              "v": "ใช้เป็นค่าเริ่มต้น",
              "o": true
            },
            {
              "t": "text",
              "v": " เพื่อใช้กับทุกงานอัตโนมัติ"
            }
          ],
          [
            {
              "t": "bold",
              "v": "ชุดคำสั่ง (วิดีโอ + รูปโฆษณา)"
            },
            {
              "t": "text",
              "v": " เก็บคำสั่งที่ส่งให้ AIทั้งภาพ บทพูด และรูปโฆษณาไว้เรียกใช้ซ้ำทั้งในหน้าสร้างงานเดี่ยวและสร้างงานหลายรายการ ใส่ตัวแปร "
            },
            {
              "t": "mono",
              "v": "{ชื่อสินค้า}"
            },
            {
              "t": "text",
              "v": " ตรงตำแหน่งที่อยากให้ระบบแทนชื่อสินค้าของงานนั้นให้อัตโนมัติ มี "
            },
            {
              "t": "bold",
              "v": "ชุดสำเร็จรูป 16 แบบ"
            },
            {
              "t": "text",
              "v": ", ปุ่มให้ "
            },
            {
              "t": "bold",
              "v": "AI ช่วยร่างจากไอเดียสั้น ๆ"
            },
            {
              "t": "text",
              "v": " และปุ่ม "
            },
            {
              "t": "bold",
              "v": "ส่งออก / นำเข้าไฟล์ JSON"
            },
            {
              "t": "text",
              "v": " สำหรับแชร์หรือสำรองชุดคำสั่ง"
            }
          ],
          [
            {
              "t": "bold",
              "v": "ลายน้ำ / ชื่อช่อง"
            },
            {
              "t": "text",
              "v": " ข้อความ (ไม่เกิน 40 ตัวอักษร) ที่ใส่ให้อัตโนมัติกับคลิปที่คุณอัปโหลดเอง เป็นตัวหนังสือสีขาวด้านล่างคลิป เว้นว่างหรือกด "
            },
            {
              "t": "ui",
              "v": "ไม่ใช้ลายน้ำ",
              "o": false
            },
            {
              "t": "text",
              "v": " ถ้าไม่ต้องการ"
            }
          ]
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/presets_prompts.jpg",
          "w": 1100,
          "h": 820,
          "alt": "คลังตั้งต้น ชุดคำสั่ง",
          "caption": "คลังตั้งต้น → ชุดคำสั่ง: เก็บคำสั่งวิดีโอและรูปโฆษณา พร้อมตัวแปร {ชื่อสินค้า} และส่งออก/นำเข้า JSON",
          "sizeMode": "full"
        }
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/presets_script.jpg",
          "w": 1100,
          "h": 757,
          "alt": "คลังตั้งต้น บทพูด",
          "caption": "คลังตั้งต้น → บทพูด: สร้างและเลือกสไตล์บทพากย์เริ่มต้นสำหรับ AI",
          "sizeMode": "full"
        }
      },
      {
        "kind": "grid",
        "variant": "two",
        "cols": [
          [
            {
              "kind": "figure",
              "img": {
                "src": "/manual/presets_style.jpg",
                "w": 1100,
                "h": 697,
                "alt": "คลังตั้งต้น สไตล์",
                "caption": "สไตล์และโทนโฆษณาเริ่มต้น",
                "sizeMode": "full"
              }
            }
          ],
          [
            {
              "kind": "figure",
              "img": {
                "src": "/manual/presets_watermark.jpg",
                "w": 1100,
                "h": 710,
                "alt": "คลังตั้งต้น ลายน้ำ",
                "caption": "ลายน้ำเริ่มต้น",
                "sizeMode": "full"
              }
            }
          ]
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "k",
            "v": "4.7"
          },
          {
            "t": "text",
            "v": "หน้าตาโปรแกรม: ธีม ขนาดตัวอักษร และการเคลื่อนไหว "
          },
          {
            "t": "badge",
            "v": "NEW"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ไปที่ "
          },
          {
            "t": "path",
            "v": "ตั้งค่า → หน้าตาโปรแกรม"
          },
          {
            "t": "text",
            "v": " เลือกแล้วเปลี่ยนทันที ไม่ต้องกดบันทึก และจำไว้เฉพาะเครื่องนี้"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/appearance_light.jpg",
          "w": 1100,
          "h": 716,
          "alt": "หน้าตาโปรแกรม",
          "caption": "ตั้งค่า → หน้าตาโปรแกรม (ตัวอย่างธีมสว่าง)",
          "sizeMode": "mid"
        }
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "bold",
              "v": "ธีมสี"
            },
            {
              "t": "text",
              "v": " มืด (สบายตาในที่แสงน้อย) · สว่าง (อ่านง่ายในห้องที่สว่าง) · ตามเครื่อง (เปลี่ยนตามธีมของ Windows)"
            }
          ],
          [
            {
              "t": "bold",
              "v": "ขนาดตัวอักษร"
            },
            {
              "t": "text",
              "v": " เล็ก · ปกติ · ใหญ่ (ใหญ่กว่าปกติ 12%) · ใหญ่มาก (ใหญ่กว่าปกติ 25%)"
            }
          ],
          [
            {
              "t": "bold",
              "v": "การเคลื่อนไหว"
            },
            {
              "t": "text",
              "v": " ปกติ หรือ ลดการเคลื่อนไหว ให้หน้าจอเปลี่ยนทันทีโดยไม่มีภาพขยับ"
            }
          ]
        ]
      }
    ]
  },
  {
    "id": "create",
    "no": "05",
    "title": "สร้างงานใหม่ทีละชิ้น (3 ขั้น)",
    "summary": "กดปุ่มส้ม + สร้างงานใหม่ แล้วทำตามแถบขั้นตอนด้านบน",
    "blocks": [
      {
        "kind": "wizard",
        "items": [
          {
            "num": "1",
            "label": "สินค้า"
          },
          {
            "num": "2",
            "label": "คลิปและบทพูด"
          },
          {
            "num": "3",
            "label": "โพสต์ที่ไหน เมื่อไร"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ด้านบนมี 3 แท็บ: "
          },
          {
            "t": "bold",
            "v": "ทีละสินค้า"
          },
          {
            "t": "text",
            "v": " (บทนี้) · "
          },
          {
            "t": "bold",
            "v": "หลายสินค้าพร้อมกัน"
          },
          {
            "t": "text",
            "v": " (บทที่ 6) · "
          },
          {
            "t": "bold",
            "v": "ใช้คลิปที่มีแล้ว"
          },
          {
            "t": "text",
            "v": " (ท้ายบทนี้)"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "กล่อง "
          },
          {
            "t": "bold",
            "v": "สรุปงานนี้"
          },
          {
            "t": "text",
            "v": " ด้านขวาบอกตลอดว่าเลือกอะไรไปแล้ว กดหัวข้อในกล่อง หรือกดขั้นในแถบด้านบน เพื่อกลับไปแก้ขั้นไหนก็ได้ โปรแกรมบันทึกร่างให้อัตโนมัติ"
          }
        ]
      },
      {
        "kind": "box",
        "tone": "tip",
        "title": "ทางลัด: เลือกสินค้าแล้วกด “สร้างงานเลย”",
        "blocks": [
          {
            "kind": "p",
            "runs": [
              {
                "t": "text",
                "v": "พรีเซนเตอร์ ความยาวคลิป และช่องทาง มีค่าเริ่มต้นตั้งไว้ให้แล้ว ถ้ากล่อง "
              },
              {
                "t": "bold",
                "v": "สรุปงานนี้"
              },
              {
                "t": "text",
                "v": " ถูกต้อง กด "
              },
              {
                "t": "ui",
                "v": "สร้างงานเลย",
                "o": true
              },
              {
                "t": "text",
                "v": " ได้ตั้งแต่ขั้นที่ 1 ไม่ต้องกดไล่ให้ครบ 3 ขั้น"
              }
            ]
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "k",
            "v": "ขั้นที่ 1"
          },
          {
            "t": "text",
            "v": "สินค้า"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/wiz1.jpg",
          "w": 1100,
          "h": 1020,
          "alt": "ขั้นที่ 1 เลือกสินค้า",
          "caption": "วางลิงก์ Shopee หรือกดเลือกจากสินค้าที่บันทึกไว้ สรุปงานอยู่ด้านขวา",
          "sizeMode": "full"
        }
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "bold",
              "v": "ใช้สินค้า Shopee"
            },
            {
              "t": "text",
              "v": " วางลิงก์สินค้า (เช่น "
            },
            {
              "t": "mono",
              "v": "https://s.shopee.co.th/..."
            },
            {
              "t": "text",
              "v": ") แล้วกด "
            },
            {
              "t": "ui",
              "v": "ดึงข้อมูลสินค้า",
              "o": true
            },
            {
              "t": "text",
              "v": " ระบบจะดึงชื่อ ราคา และรูปสินค้าให้"
            }
          ],
          [
            {
              "t": "text",
              "v": "หรือกดเลือกจาก "
            },
            {
              "t": "bold",
              "v": "สินค้าที่บันทึกไว้"
            },
            {
              "t": "text",
              "v": " ถ้ายังไม่มี กด "
            },
            {
              "t": "ui",
              "v": "ค้นหาสินค้า Shopee",
              "o": false
            },
            {
              "t": "text",
              "v": " แล้วกดสินค้าที่ต้องการ 1 รายการ หรือกด "
            },
            {
              "t": "ui",
              "v": "เลือกจาก TikTok Showcase",
              "o": false
            },
            {
              "t": "text",
              "v": " เพื่อใช้สินค้า TikTok Shop"
            }
          ],
          [
            {
              "t": "bold",
              "v": "กรอกข้อมูลเอง"
            },
            {
              "t": "text",
              "v": " ใช้กับสินค้าที่ไม่ได้อยู่บน Shopee โดยอัปโหลดรูปและพิมพ์รายละเอียดเอง"
            }
          ],
          [
            {
              "t": "bold",
              "v": "ลองกับสินค้าตัวอย่าง"
            },
            {
              "t": "text",
              "v": " ใช้ลองทำคลิปแรกโดยไม่ต้องเชื่อม Shopee หรือเพจ ได้คลิปไว้ดาวน์โหลด ไม่โพสต์ที่ไหน"
            }
          ],
          [
            {
              "t": "bold",
              "v": "รูปสินค้า"
            },
            {
              "t": "text",
              "v": " กด "
            },
            {
              "t": "ui",
              "v": "×",
              "o": false
            },
            {
              "t": "text",
              "v": " ที่มุมรูปเพื่อลบทีละรูป หรือกด "
            },
            {
              "t": "ui",
              "v": "+ เพิ่มรูป",
              "o": false
            },
            {
              "t": "text",
              "v": " เพื่อเพิ่มรูป"
            }
          ],
          [
            {
              "t": "bold",
              "v": "ข้อมูลสินค้าเพิ่มเติมสำหรับ AI"
            },
            {
              "t": "text",
              "v": " (ไม่บังคับ) ใส่แบรนด์ วัสดุ ขนาด หรือโปรโมชันจริง เพื่อให้ AI เขียนบทได้แม่นขึ้นโดยไม่แต่งข้อมูลเอง"
            }
          ]
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "k",
            "v": "ขั้นที่ 2"
          },
          {
            "t": "text",
            "v": "คลิปและบทพูด"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/wiz2.jpg",
          "w": 1100,
          "h": 1020,
          "alt": "ขั้นที่ 2 คลิปและบทพูด",
          "caption": "ค่าเริ่มต้นตั้งไว้ให้แล้ว เปลี่ยนเฉพาะที่ต้องการ หรือกดถัดไปได้เลย",
          "sizeMode": "full"
        }
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "อยากได้อะไร"
          }
        ],
        "faq": false
      },
      {
        "kind": "table",
        "headers": [
          "รูปแบบ",
          "ได้อะไร"
        ],
        "rows": [
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "วิดีโอ Reels"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "คลิปแนวตั้ง 9:16 พร้อมเสียงพากย์ไทยและรูปปก"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "รูปโฆษณา"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "รูปโฆษณา AI แนวตั้ง 9:16 สำหรับโพสต์รูป"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "วิดีโอ + รูปโฆษณา"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ได้ทั้งคลิปและรูปจากสินค้าเดียวในงานเดียว"
                }
              ]
            }
          ]
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "ให้ AI ตัวไหนสร้าง และคลิปยาวเท่าไร"
          }
        ],
        "faq": false
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/meta_length_job.jpg",
          "w": 1016,
          "h": 521,
          "alt": "เลือกตัวสร้างวิดีโอและความยาวคลิป",
          "caption": "กดสลับเป็น Meta AI แล้วเลือกความยาวคลิปของงานนี้ได้ข้าง ๆ",
          "sizeMode": "mid"
        }
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "text",
              "v": "กดปุ่มสลับที่ "
            },
            {
              "t": "bold",
              "v": "สร้างคลิป"
            },
            {
              "t": "text",
              "v": " เพื่อเลือก "
            },
            {
              "t": "bold",
              "v": "Google Flow"
            },
            {
              "t": "text",
              "v": " หรือ "
            },
            {
              "t": "bold",
              "v": "Meta AI"
            },
            {
              "t": "text",
              "v": " สำหรับงานนี้"
            }
          ],
          [
            {
              "t": "bold",
              "v": "Google Flow"
            },
            {
              "t": "text",
              "v": " ทำคลิป "
            },
            {
              "t": "bold",
              "v": "10"
            },
            {
              "t": "text",
              "v": " หรือ "
            },
            {
              "t": "bold",
              "v": "15 วินาที"
            },
            {
              "t": "text",
              "v": " ส่วน "
            },
            {
              "t": "bold",
              "v": "Meta AI"
            },
            {
              "t": "text",
              "v": " ทำได้ "
            },
            {
              "t": "bold",
              "v": "10"
            },
            {
              "t": "text",
              "v": ", "
            },
            {
              "t": "bold",
              "v": "15"
            },
            {
              "t": "text",
              "v": ", "
            },
            {
              "t": "bold",
              "v": "20"
            },
            {
              "t": "text",
              "v": " หรือ "
            },
            {
              "t": "bold",
              "v": "30 วินาที"
            }
          ],
          [
            {
              "t": "text",
              "v": "ถ้าไม่ได้เปลี่ยน จะใช้ "
            },
            {
              "t": "bold",
              "v": "ค่าเริ่มต้น"
            },
            {
              "t": "text",
              "v": " ตามหน้าตั้งค่า (หัวข้อ 4.4) แบบ "
            },
            {
              "t": "bold",
              "v": "หลายฉากตัดต่อ"
            },
            {
              "t": "text",
              "v": " ยาว 15 วินาทีเสมอ"
            }
          ],
          [
            {
              "t": "text",
              "v": "ตัวที่เป็น"
            },
            {
              "t": "bold",
              "v": "สีเทา"
            },
            {
              "t": "text",
              "v": "และขึ้นว่า "
            },
            {
              "t": "bold",
              "v": "ไม่พร้อมใช้งาน"
            },
            {
              "t": "text",
              "v": " กดเพื่อดูสาเหตุ เช่น ยังไม่ได้เข้าสู่ระบบ หรือเครดิตหมด แล้วกดปุ่มแก้ได้ทันที หรือกด "
            },
            {
              "t": "ui",
              "v": "เลือก … ไว้ก่อน",
              "o": false
            },
            {
              "t": "text",
              "v": " แล้วค่อยไปแก้ทีหลัง"
            }
          ],
          [
            {
              "t": "text",
              "v": "ถ้ามีคลิปหรือรูปที่ถ่ายเองแล้ว เปิด "
            },
            {
              "t": "bold",
              "v": "มีคลิปหรือรูปอยู่แล้ว"
            },
            {
              "t": "text",
              "v": " เพื่อใช้ไฟล์ของคุณแทนการให้ AI สร้าง"
            }
          ]
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/image_engine_job.jpg",
          "w": 1016,
          "h": 398,
          "alt": "เลือกตัวสร้างรูปโฆษณา",
          "caption": "งานที่มีรูปโฆษณา เลือกตัวสร้างรูปได้: ChatGPT (แนะนำ) · Gemini · Muse Image",
          "sizeMode": "mid"
        }
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "ฉากหลังตรงกับสินค้า "
          },
          {
            "t": "badge",
            "v": "NEW"
          }
        ],
        "faq": false
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ระบบเลือกสถานที่ให้ตรงกับประเภทสินค้าเอง ทั้ง Google Flow และ Meta AI เช่น เครื่องครัวอยู่ในครัว ของใช้ในห้องน้ำอยู่ในห้องน้ำ อุปกรณ์รถอยู่ที่รถ และของสัตว์เลี้ยงอยู่ในมุมสัตว์เลี้ยง"
          }
        ]
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "text",
              "v": "ทำคลิปสินค้าเดิมหลายครั้ง แนวคลิปเปลี่ยนได้ แต่สถานที่ยังตรงกับสินค้า"
            }
          ],
          [
            {
              "t": "text",
              "v": "ถ้าคุณเขียนฉากเองไว้ในคำสั่ง หรือเลือกชุดคำสั่งที่มีฉากของตัวเอง ระบบใช้ฉากนั้น"
            }
          ],
          [
            {
              "t": "text",
              "v": "AI อาจวาดฉากหรือเติมของที่ไม่มีจริงได้บางครั้ง ควรดูคลิปก่อนโพสต์"
            }
          ]
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "พรีเซนเตอร์และบทพูด"
          }
        ],
        "faq": false
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/wiz3.jpg",
          "w": 750,
          "h": 1124,
          "alt": "ขั้นที่ 2 ส่วนพรีเซนเตอร์และบทพูด",
          "caption": "พรีเซนเตอร์ และกล่อง “เขียนบทเอง” เมื่อกดเปิด",
          "sizeMode": "mid"
        }
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "bold",
              "v": "พรีเซนเตอร์"
            },
            {
              "t": "text",
              "v": " กด "
            },
            {
              "t": "ui",
              "v": "เปลี่ยน",
              "o": false
            },
            {
              "t": "text",
              "v": " เพื่อเลือกคนอื่นจากคลัง หรือกด "
            },
            {
              "t": "ui",
              "v": "อัปโหลดรูปใหม่",
              "o": false
            }
          ],
          [
            {
              "t": "bold",
              "v": "เขียนบทเอง"
            },
            {
              "t": "text",
              "v": " เว้นว่างได้ ระบบจะเขียนบทจากข้อมูลสินค้าให้ ถ้าอยากเห็นก่อน กด "
            },
            {
              "t": "ui",
              "v": "ให้ AI ร่างบทให้ดูก่อน",
              "o": false
            },
            {
              "t": "text",
              "v": " ถ้าอยากได้แนวอื่น กด "
            },
            {
              "t": "ui",
              "v": "เปลี่ยนแนว",
              "o": false
            },
            {
              "t": "text",
              "v": " ตัวนับใต้ช่องบอกว่าบทพูดพอดีกับความยาวคลิปหรือไม่ ถ้ายาวไปเสียงท้ายอาจขาด ถ้าสั้นไปช่วงท้ายจะเงียบ และบอกจำนวนพยางค์ที่ควรตัดหรือเพิ่ม"
            }
          ],
          [
            {
              "t": "bold",
              "v": "ปรับเพิ่มเติม"
            },
            {
              "t": "text",
              "v": " (ไม่บังคับ) ท่าจับสินค้า เพลง โทน สไตล์บทพูด และแคปชัน"
            }
          ],
          [
            {
              "t": "text",
              "v": "ค่าที่ใช้บ่อย เก็บไว้ได้ที่ "
            },
            {
              "t": "path",
              "v": "คลังตั้งต้น"
            },
            {
              "t": "text",
              "v": " (หัวข้อ 4.6)"
            }
          ]
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "ไม่ใช้พรีเซนเตอร์ (สินค้าล้วน)"
          }
        ],
        "faq": false
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/product_only.jpg",
          "w": 1016,
          "h": 665,
          "alt": "โหมดสินค้าล้วน ไม่ใช้พรีเซนเตอร์",
          "caption": "กด “ไม่ใช้พรีเซนเตอร์ (สินค้าล้วน)” เพื่อโชว์เฉพาะสินค้า",
          "sizeMode": "mid"
        }
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ถ้าอยากให้คลิปโชว์เฉพาะตัวสินค้า กด "
          },
          {
            "t": "ui",
            "v": "ไม่ใช้พรีเซนเตอร์ (สินค้าล้วน)",
            "o": true
          },
          {
            "t": "text",
            "v": " ระบบจะไม่ใส่คนลงในคลิป ใช้ได้ทั้ง Google Flow และ Meta AI"
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "k",
            "v": "ขั้นที่ 3"
          },
          {
            "t": "text",
            "v": "โพสต์ที่ไหน เมื่อไร"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/wiz4_channels.jpg",
          "w": 371,
          "h": 738,
          "alt": "ขั้นที่ 3 โพสต์ที่ไหน เมื่อไร",
          "caption": "เปิดช่องทาง เลือกป้าย AI และตั้งเวลา ในหน้าเดียว",
          "sizeMode": "narrow"
        }
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "text",
              "v": "เปิดหรือปิดสวิตช์ของแต่ละช่องทางสำหรับงานนี้ ป้ายสีเขียวด้านบนบอกว่าเปิดอยู่กี่ช่องทาง ปิดทุกช่องทาง = ได้ไฟล์ไว้ดาวน์โหลดไปโพสต์เอง"
            }
          ],
          [
            {
              "t": "bold",
              "v": "Facebook Page"
            },
            {
              "t": "text",
              "v": " ติ๊กเพจที่จะโพสต์ ถ้ายังไม่มีเพจ กด "
            },
            {
              "t": "ui",
              "v": "จัดการเพจ",
              "o": false
            }
          ],
          [
            {
              "t": "bold",
              "v": "TikTok Studio"
            },
            {
              "t": "text",
              "v": " กด "
            },
            {
              "t": "ui",
              "v": "เลือกจาก Showcase",
              "o": false
            },
            {
              "t": "text",
              "v": " หรือ "
            },
            {
              "t": "ui",
              "v": "ซิงก์ Showcase",
              "o": false
            },
            {
              "t": "text",
              "v": " เพื่อเลือกสินค้า "
            },
            {
              "t": "bold",
              "v": "TikTok Shop"
            },
            {
              "t": "text",
              "v": " ที่จะปักตะกร้าในคลิป (ไม่บังคับ)"
            }
          ],
          [
            {
              "t": "text",
              "v": "ช่องทาง เพจ และป้าย AI ของงานล่าสุดจะถูกจำไว้ งานถัดไปเปิดมาเป็นค่าเดิม"
            }
          ]
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/ai_note.jpg",
          "w": 1016,
          "h": 246,
          "alt": "เลือกป้าย AI ของงานนี้",
          "caption": "ป้าย AI ของงานนี้ เลือกได้ 3 แบบ: อัตโนมัติ · ติดป้าย · ไม่ติดป้าย",
          "sizeMode": "mid"
        }
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "ตั้งเวลา ตรวจข้อมูล แล้วส่งเข้าคิว"
          }
        ],
        "faq": false
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/wiz5.jpg",
          "w": 1016,
          "h": 917,
          "alt": "ตั้งเวลาและตรวจข้อมูลก่อนส่งเข้าคิว",
          "caption": "ส่วนล่างของขั้นที่ 3",
          "sizeMode": "mid"
        }
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "bold",
              "v": "เวลาโพสต์"
            },
            {
              "t": "text",
              "v": ": โปรแกรมทำคลิปให้เสร็จก่อน แล้วรอโพสต์ตามเวลานี้ ถ้าว่าง คลิปเสร็จแล้วโพสต์เลย (หรือรอรอบของ "
            },
            {
              "t": "bold",
              "v": "ตารางโพสต์รายวัน"
            },
            {
              "t": "text",
              "v": " ถ้าเปิดไว้ บทที่ 8)"
            }
          ],
          [
            {
              "t": "bold",
              "v": "เริ่มทำคลิป"
            },
            {
              "t": "text",
              "v": ": เวลาที่โปรแกรมจะเริ่มทำคลิปงานนี้ ปกติปล่อยว่างไว้ให้ทำทันที ใช้เมื่ออยากเลื่อนออกไป เช่น รอให้เครดิตรีเซ็ต"
            }
          ],
          [
            {
              "t": "text",
              "v": "ดู "
            },
            {
              "t": "bold",
              "v": "ตรวจข้อมูลก่อนส่งเข้าคิว"
            },
            {
              "t": "text",
              "v": " อีกครั้ง แล้วกด "
            },
            {
              "t": "ui",
              "v": "สร้างงานและส่งเข้าคิว",
              "o": true
            },
            {
              "t": "text",
              "v": " งานจะไปอยู่ที่ "
            },
            {
              "t": "path",
              "v": "คิวงาน"
            },
            {
              "t": "text",
              "v": " ทันที"
            }
          ]
        ]
      },
      {
        "kind": "box",
        "tone": "tip",
        "title": "อยากโพสต์ 20:30 ให้ใส่ที่ช่อง “เวลาโพสต์”",
        "blocks": [
          {
            "kind": "p",
            "runs": [
              {
                "t": "text",
                "v": "ถ้าใส่ 20:30 ในช่อง "
              },
              {
                "t": "bold",
                "v": "เริ่มทำคลิป"
              },
              {
                "t": "text",
                "v": " โปรแกรมจะเพิ่งเริ่มทำคลิปตอน 20:30 และโพสต์หลังจากนั้นราว 10-20 นาที ช่องเวลาโพสต์ต้องหลังเวลาเริ่มทำคลิปเสมอ"
              }
            ]
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "มีคลิปหรือรูปอยู่แล้ว: แท็บ “ใช้คลิปที่มีแล้ว”"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/post_media.jpg",
          "w": 1100,
          "h": 1020,
          "alt": "ใช้คลิปหรือรูปที่มีแล้ว",
          "caption": "+ สร้างงานใหม่ → ใช้คลิปที่มีแล้ว: เลือกไฟล์ ใส่ข้อมูลสินค้า แล้วเลือกช่องทาง ในหน้าเดียว",
          "sizeMode": "full"
        }
      },
      {
        "kind": "list",
        "ordered": true,
        "steps": true,
        "items": [
          [
            {
              "t": "bold",
              "v": "เลือกไฟล์คลิปหรือรูปของคุณ"
            },
            {
              "t": "text",
              "v": " เลือกคลิป รูปภาพโฆษณา หรือคลิป + รูปคู่กัน เลือกพร้อมกันได้หลายไฟล์ ("
            },
            {
              "t": "bold",
              "v": "1 ไฟล์ = 1 งาน"
            },
            {
              "t": "text",
              "v": " รุ่นทดลองส่งได้ทีละ 1 ไฟล์) ป้าย AI ตั้งต้นไว้เป็น “ไม่ติดป้าย” สำหรับคลิปหรือรูปจริง"
            }
          ],
          [
            {
              "t": "bold",
              "v": "ข้อมูลสินค้าและแคปชัน"
            },
            {
              "t": "text",
              "v": " วางลิงก์ Shopee แล้วกด "
            },
            {
              "t": "ui",
              "v": "ดึงชื่อสินค้า",
              "o": false
            },
            {
              "t": "text",
              "v": " หรือพิมพ์ชื่อและแคปชันเอง ถ้าเว้นแคปชันไว้ ระบบช่วยเขียนจากชื่อสินค้าให้"
            }
          ],
          [
            {
              "t": "bold",
              "v": "เลือกช่องทางโพสต์และตั้งเวลา"
            },
            {
              "t": "text",
              "v": " ติ๊กช่องทางที่ต้องการ แล้วส่งเข้าคิว"
            }
          ]
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "Creative Studio: ตัดต่อคลิปที่มีอยู่แล้วเอง 6 ขั้น"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "หน้าสร้างงานใหม่เหมาะกับการให้ AI ทำคลิปให้ทั้งหมด ถ้ามีคลิปอยู่แล้วและอยากตัดต่อเอง ใช้เมนู "
          },
          {
            "t": "path",
            "v": "Creative Studio"
          },
          {
            "t": "text",
            "v": " ซึ่งทำงานบนเครื่องของคุณ ไม่มีลายน้ำ"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/creative_studio.jpg",
          "w": 1100,
          "h": 758,
          "alt": "ZenFlow Creative Studio",
          "caption": "แถบ 6 ขั้นด้านบน ตั้งค่าทางซ้าย และดูตัวอย่างคลิปขนาดใหญ่ทางขวา",
          "sizeMode": "full"
        }
      },
      {
        "kind": "list",
        "ordered": true,
        "steps": true,
        "items": [
          [
            {
              "t": "bold",
              "v": "เลือกคลิป"
            },
            {
              "t": "text",
              "v": " อัปโหลด 1–10 คลิป (.mp4 .mov .webm) ความยาวรวมไม่เกิน 90 วินาที เลือกแนวตั้ง 9:16 หรือแนวนอน 16:9"
            }
          ],
          [
            {
              "t": "bold",
              "v": "บทพูด"
            },
            {
              "t": "text",
              "v": " พิมพ์เอง หรือให้ AI ช่วยเขียนจากข้อมูลสินค้า"
            }
          ],
          [
            {
              "t": "bold",
              "v": "เสียงและเพลง"
            },
            {
              "t": "text",
              "v": " เลือกเสียงพากย์ ความเร็วพูด และเพลงพื้นหลัง กดปุ่มเล่นเพื่อฟังตัวอย่างก่อนได้"
            }
          ],
          [
            {
              "t": "bold",
              "v": "ซับไตเติล"
            },
            {
              "t": "text",
              "v": " เลือกฟอนต์ ขนาด ตำแหน่ง หรือลบซับเดิมในคลิป"
            }
          ],
          [
            {
              "t": "bold",
              "v": "แบรนด์"
            },
            {
              "t": "text",
              "v": " ใส่โลโก้และภาพปิดท้าย"
            }
          ],
          [
            {
              "t": "bold",
              "v": "สร้างคลิป"
            },
            {
              "t": "text",
              "v": " ได้คลิป 1080p เก็บไว้ที่แท็บ "
            },
            {
              "t": "ui",
              "v": "คลังผลงาน",
              "o": false
            },
            {
              "t": "text",
              "v": " แล้วส่งเข้าคิวโพสต์ได้"
            }
          ]
        ]
      },
      {
        "kind": "grid",
        "variant": "two",
        "cols": [
          [
            {
              "kind": "figure",
              "img": {
                "src": "/manual/creative_studio_voice.jpg",
                "w": 1100,
                "h": 758,
                "alt": "Creative Studio ขั้นเสียงและเพลง",
                "caption": "ขั้นที่ 3 เสียงและเพลง",
                "sizeMode": "full"
              }
            }
          ],
          [
            {
              "kind": "figure",
              "img": {
                "src": "/manual/creative_studio_subtitle.jpg",
                "w": 1100,
                "h": 758,
                "alt": "Creative Studio ขั้นซับไตเติล",
                "caption": "ขั้นที่ 4 ซับไตเติล เห็นตำแหน่งจริงบนคลิป",
                "sizeMode": "full"
              }
            }
          ]
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "แท็บ "
          },
          {
            "t": "ui",
            "v": "ZenMix รีมิกซ์",
            "o": false
          },
          {
            "t": "text",
            "v": " ใช้เพิ่ม 2–20 คลิป แล้วให้โปรแกรมสลับมุมและผสมเป็นคลิปใหม่"
          }
        ]
      }
    ]
  },
  {
    "id": "batch",
    "no": "06",
    "title": "สินค้า และสร้างหลายชิ้นพร้อมกัน",
    "summary": "เก็บสินค้าของแต่ละแพลตฟอร์มไว้ที่เดียว แล้วสร้างงานทีละหลายชิ้นในคลิกเดียว",
    "blocks": [
      {
        "kind": "h3",
        "runs": [
          {
            "t": "k",
            "v": "6.1"
          },
          {
            "t": "text",
            "v": "หน้าสินค้า Shopee และสินค้า TikTok"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "เมนู "
          },
          {
            "t": "path",
            "v": "สินค้า"
          },
          {
            "t": "text",
            "v": " มี 3 แท็บ: "
          },
          {
            "t": "bold",
            "v": "Shopee"
          },
          {
            "t": "text",
            "v": " · "
          },
          {
            "t": "bold",
            "v": "TikTok Shop"
          },
          {
            "t": "text",
            "v": " · "
          },
          {
            "t": "bold",
            "v": "ค้นหาสินค้าใหม่"
          },
          {
            "t": "text",
            "v": " สินค้าของ Shopee และ TikTok "
          },
          {
            "t": "bold",
            "v": "แยกรายการกัน ไม่ปนกัน"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/catalog_shopee.jpg",
          "w": 1100,
          "h": 893,
          "alt": "สินค้า Shopee",
          "caption": "สินค้า → Shopee: แท็บสถานะพร้อมจำนวน และป้ายจำนวนคลิปกับรูปที่ทำแล้วบนการ์ด",
          "sizeMode": "full"
        }
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "bold",
              "v": "แท็บสถานะ"
            },
            {
              "t": "text",
              "v": " ทั้งหมด · สร้างคลิปแล้ว · สร้างรูปแล้ว (เฉพาะ Shopee) · รอสร้าง ช่วยให้เห็นว่าสินค้าไหนยังไม่ได้ทำคอนเทนต์"
            }
          ],
          [
            {
              "t": "text",
              "v": "กด "
            },
            {
              "t": "ui",
              "v": "+ เพิ่มสินค้า",
              "o": true
            },
            {
              "t": "text",
              "v": " เพื่อวางลิงก์ Shopee (ได้หลายลิงก์ ทีละบรรทัด ครั้งละไม่เกิน 20 ลิงก์) ระบบดึงชื่อ รูป และราคาให้ หรือกด "
            },
            {
              "t": "ui",
              "v": "ค้นหาสินค้า Shopee",
              "o": false
            },
            {
              "t": "text",
              "v": " แล้วกด “บันทึกสินค้า” จากหน้าค้นหา"
            }
          ],
          [
            {
              "t": "text",
              "v": "ติ๊กสินค้า (หรือ "
            },
            {
              "t": "bold",
              "v": "เลือกทั้งหมด"
            },
            {
              "t": "text",
              "v": ") แล้วกด "
            },
            {
              "t": "ui",
              "v": "ส่งไปสร้างงาน",
              "o": true
            },
            {
              "t": "text",
              "v": " ระบบพาไปแท็บ "
            },
            {
              "t": "bold",
              "v": "หลายสินค้าพร้อมกัน"
            },
            {
              "t": "text",
              "v": " พร้อมสินค้าที่เลือก"
            }
          ],
          [
            {
              "t": "ui",
              "v": "เอาออกจากหน้านี้",
              "o": false
            },
            {
              "t": "text",
              "v": " เอาสินค้าออกจากรายการเท่านั้น ไม่ลบงานหรือคลิปที่สร้างไปแล้ว"
            }
          ]
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/catalog_tiktok.jpg",
          "w": 1100,
          "h": 893,
          "alt": "สินค้า TikTok",
          "caption": "สินค้า → TikTok Shop",
          "sizeMode": "full"
        }
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "หน้า "
          },
          {
            "t": "bold",
            "v": "สินค้า TikTok"
          },
          {
            "t": "text",
            "v": " ใช้กับสินค้า TikTok Shop กด "
          },
          {
            "t": "ui",
            "v": "ดึงสินค้าจาก Showcase",
            "o": false
          },
          {
            "t": "text",
            "v": " เพื่ออ่านสินค้าในโชว์เคสจาก TikTok Creator Center (ต้องล็อกอิน TikTok ไว้และบัญชีต้องมีสิทธิ์ TikTok Shop) หรือกด "
          },
          {
            "t": "ui",
            "v": "+ เพิ่มสินค้า",
            "o": true
          },
          {
            "t": "text",
            "v": " แล้วใส่ "
          },
          {
            "t": "bold",
            "v": "Product ID"
          },
          {
            "t": "text",
            "v": " ชื่อ และลิงก์รูปสินค้าเอง สินค้า TikTok ต้องมีรูปจึงจะส่งไปสร้างคลิปได้ คลิปที่โพสต์ลง TikTok Studio จะปักตะกร้าสินค้านั้นให้"
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "k",
            "v": "6.2"
          },
          {
            "t": "text",
            "v": "ค้นหาสินค้า Shopee"
          }
        ]
      },
      {
        "kind": "list",
        "ordered": true,
        "steps": true,
        "items": [
          [
            {
              "t": "text",
              "v": "เปิด "
            },
            {
              "t": "path",
              "v": "สินค้า → ค้นหาสินค้าใหม่"
            }
          ],
          [
            {
              "t": "text",
              "v": "เลือกหมวด เช่น ค่าคอมพิเศษ สินค้าขายดี ไอที มือถือและอุปกรณ์เสริม อุปกรณ์รถยนต์ หรือของแม่และเด็ก แล้วพิมพ์คำค้นแล้วกด "
            },
            {
              "t": "ui",
              "v": "ค้นหาทั้ง Shopee",
              "o": true
            },
            {
              "t": "text",
              "v": " หรือกด "
            },
            {
              "t": "ui",
              "v": "ดึงสดจาก Shopee",
              "o": true
            },
            {
              "t": "text",
              "v": " ถ้าตั้งค่า Shopee Open API ไว้ (หัวข้อ 4.2) จะดึงได้โดยไม่ต้องเปิดเบราว์เซอร์ ถ้า Open API ใช้ไม่ได้ ระบบกลับไปใช้เบราว์เซอร์ให้เอง"
            }
          ],
          [
            {
              "t": "text",
              "v": "กรอง "
            },
            {
              "t": "bold",
              "v": "ค่าคอมขั้นต่ำ"
            },
            {
              "t": "text",
              "v": " เลือกรูปแบบการเรียง (ขายดี · ค่าคอมสูง · ยอดนิยม · ใหม่ล่าสุด · ราคา) เลือกจำนวน (สูงสุด 1,000 รายการ หรือ “ดึงทั้งหมดเท่าที่ Shopee ส่งให้” ซึ่งปกติได้ราว 500 รายการต่อหมวด) และติ๊ก "
            },
            {
              "t": "bold",
              "v": "ซ่อนสินค้าที่สร้างแล้วใน 7 วัน"
            },
            {
              "t": "text",
              "v": " เพื่อไม่ทำสินค้าซ้ำ เลือกมุมมอง การ์ด · กะทัดรัด · ตาราง ได้"
            }
          ],
          [
            {
              "t": "bold",
              "v": "ติ๊กช่องสี่เหลี่ยมมุมซ้ายบนของการ์ด"
            },
            {
              "t": "text",
              "v": " (หรือ "
            },
            {
              "t": "bold",
              "v": "เลือกทั้งหมด"
            },
            {
              "t": "text",
              "v": ") แล้วกดปุ่มลอยสีส้ม "
            },
            {
              "t": "ui",
              "v": "สร้างงาน N รายการ →",
              "o": true
            },
            {
              "t": "text",
              "v": " มุมขวาล่าง"
            }
          ]
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/shopee_selected.jpg",
          "w": 1100,
          "h": 688,
          "alt": "ค้นหาสินค้า Shopee",
          "caption": "ติ๊กสินค้า 3 รายการ แล้วปุ่มลอย “สร้างงาน 3 รายการ →” ขึ้นที่มุมขวาล่าง",
          "sizeMode": "full"
        }
      },
      {
        "kind": "box",
        "tone": "note",
        "title": "ทำไมสินค้าที่แสดงน้อยกว่าที่ดึงมา",
        "blocks": [
          {
            "kind": "p",
            "runs": [
              {
                "t": "text",
                "v": "บรรทัดใต้ตัวกรองบอก "
              },
              {
                "t": "bold",
                "v": "“ดึงมาแล้ว X · แสดง Y”"
              },
              {
                "t": "text",
                "v": " ถ้าตัวกรอง (เช่นค่าคอมขั้นต่ำ 20%) ซ่อนสินค้าบางส่วน จะบอกว่าซ่อนกี่รายการ พร้อมปุ่มล้างตัวกรอง"
              }
            ]
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ถ้ามีลิงก์สินค้าอยู่แล้ว เปิดกล่อง "
          },
          {
            "t": "bold",
            "v": "วางลิงก์สินค้าเอง (วางได้หลายลิงก์)"
          },
          {
            "t": "text",
            "v": " แล้ววางลิงก์คนละบรรทัดได้เช่นกัน"
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "k",
            "v": "6.3"
          },
          {
            "t": "text",
            "v": "หลายสินค้าพร้อมกัน (สร้างงานแบบชุด)"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "เปิดจาก "
          },
          {
            "t": "path",
            "v": "+ สร้างงานใหม่ → หลายสินค้าพร้อมกัน"
          },
          {
            "t": "text",
            "v": " หรือจากปุ่ม "
          },
          {
            "t": "ui",
            "v": "สร้างงาน N รายการ →",
            "o": true
          },
          {
            "t": "text",
            "v": " ในหน้าค้นหาสินค้า"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/batch_time.jpg",
          "w": 1100,
          "h": 879,
          "alt": "สร้างงานแบบชุด",
          "caption": "เลือกสินค้าด้านบน แล้วตั้งรูปแบบงาน เวลาโพสต์งานแรก และระยะห่างระหว่างงาน",
          "sizeMode": "full"
        }
      },
      {
        "kind": "list",
        "ordered": true,
        "steps": true,
        "items": [
          [
            {
              "t": "bold",
              "v": "รูปแบบงานและเวลาโพสต์"
            },
            {
              "t": "text",
              "v": " เลือกรูปแบบงาน แล้วเลือก "
            },
            {
              "t": "bold",
              "v": "เวลาโพสต์งานแรก"
            },
            {
              "t": "text",
              "v": " ด้วยปุ่มด่วนใต้ช่อง "
            },
            {
              "t": "ui",
              "v": "โพสต์ทันทีที่เสร็จ",
              "o": false
            },
            {
              "t": "text",
              "v": " "
            },
            {
              "t": "ui",
              "v": "อีก 1 ชม.",
              "o": false
            },
            {
              "t": "text",
              "v": " "
            },
            {
              "t": "ui",
              "v": "คืนนี้ 20:00",
              "o": false
            },
            {
              "t": "text",
              "v": " "
            },
            {
              "t": "ui",
              "v": "พรุ่งนี้ 09:00",
              "o": false
            },
            {
              "t": "text",
              "v": " หรือกดเลือกวันเวลาเอง ช่องจะแสดงเวลาที่เลือกเป็นภาษาไทย เช่น “วันจันทร์ที่ 7 ธันวาคม 2569 เวลา 20:00 น.” ถ้าไม่ตั้งจะขึ้นว่า “ยังไม่ตั้งเวลา (โพสต์ทันทีที่คลิปเสร็จ)” แล้วตั้ง "
            },
            {
              "t": "bold",
              "v": "โพสต์ห่างกันงานละ"
            },
            {
              "t": "text",
              "v": " (นาที) เพื่อไม่ให้โพสต์ติดกันเกินไป โปรแกรมเริ่มทำคลิปทุกงานทันทีหลังกดสร้างงาน แล้วให้แต่ละคลิปรอโพสต์ตามเวลาของตัวเอง ถ้าอยากเลื่อนการเริ่มทำคลิปออกไป ใส่ช่อง "
            },
            {
              "t": "bold",
              "v": "เริ่มทำคลิป (ไม่บังคับ)"
            }
          ],
          [
            {
              "t": "bold",
              "v": "ตั้งค่าเพิ่มเติม"
            },
            {
              "t": "text",
              "v": " โมเดล AI (เลือกความยาวคลิปได้: Google Flow 10 / 15 วินาที, Meta AI 10 / 15 / 20 / 30 วินาที · ปิดเสียงพูด AI ใช้เพลง BGM) การโพสต์ พรีเซนเตอร์ และบท ไม่ปรับก็ใช้ค่าเริ่มต้นได้เลย ถ้าอยากตั้งต่างกันบางสินค้า เปิด "
            },
            {
              "t": "bold",
              "v": "ตั้งค่าแยกรายสินค้า"
            }
          ],
          [
            {
              "t": "bold",
              "v": "ช่องทางโพสต์และสร้างงาน"
            },
            {
              "t": "text",
              "v": " ตรวจช่องทาง (กด "
            },
            {
              "t": "ui",
              "v": "ตั้งค่าช่องทางโพสต์",
              "o": false
            },
            {
              "t": "text",
              "v": " เพื่อแก้) แล้วกด "
            },
            {
              "t": "ui",
              "v": "สร้างงาน N รายการพร้อมกัน",
              "o": true
            }
          ]
        ]
      },
      {
        "kind": "box",
        "tone": "note",
        "title": "กันการสร้างสินค้าซ้ำ",
        "blocks": [
          {
            "kind": "p",
            "runs": [
              {
                "t": "text",
                "v": "โดยปกติระบบจะข้ามสินค้าที่เพิ่งสร้างไปใน 7 วัน ถ้าต้องการสร้างซ้ำจริง ให้ติ๊ก "
              },
              {
                "t": "bold",
                "v": "สร้างซ้ำสินค้าเดิมได้ (ข้ามการเช็ก 7 วัน)"
              },
              {
                "t": "text",
                "v": " สร้างแบบชุดได้สูงสุด 500 งานต่อครั้ง"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "track",
    "no": "07",
    "title": "ดูสด คิวงาน คลังสื่อ และผลลัพธ์",
    "summary": "ดูความคืบหน้า ตรวจคลิปก่อนโพสต์ ดูยอดขาย ยอดดู และผลการโพสต์",
    "blocks": [
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "ดูสด: เห็นว่าโปรแกรมกำลังทำอะไร "
          },
          {
            "t": "badge",
            "v": "NEW"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "เมนู "
          },
          {
            "t": "path",
            "v": "ดูสด"
          },
          {
            "t": "text",
            "v": " แสดงหน้าจอที่โปรแกรมกำลังทำงาน เช่น Google Flow บอกว่าอยู่ขั้นไหนจาก 6 ขั้น และเหลืออีกราวกี่นาที เวลาเป็นค่าประมาณ หน้าแรกก็แสดงงานที่กำลังทำเช่นกัน กด "
          },
          {
            "t": "ui",
            "v": "ดูจอใหญ่",
            "o": true
          },
          {
            "t": "text",
            "v": " เพื่อขยาย"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/overview.jpg",
          "w": 1100,
          "h": 756,
          "alt": "หน้าแรกแสดงงานที่กำลังทำ",
          "caption": "หน้าแรก: จำนวนงานแต่ละสถานะ หน้าจอการทำงานสด และขั้นที่กำลังทำ",
          "sizeMode": "full"
        }
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "คิวงาน"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/queue.jpg",
          "w": 1100,
          "h": 944,
          "alt": "คิวงาน",
          "caption": "คิวงาน: กดงานทางซ้าย รายละเอียดและความคืบหน้าขึ้นทางขวา",
          "sizeMode": "full"
        }
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "text",
              "v": "แท็บสถานะพร้อมตัวเลข: "
            },
            {
              "t": "bold",
              "v": "ทั้งหมด"
            },
            {
              "t": "text",
              "v": " · "
            },
            {
              "t": "bold",
              "v": "กำลังทำ"
            },
            {
              "t": "text",
              "v": " (รอคิวและกำลังสร้าง) · "
            },
            {
              "t": "bold",
              "v": "รอคุณตรวจ"
            },
            {
              "t": "text",
              "v": " · "
            },
            {
              "t": "bold",
              "v": "ต้องแก้ไข"
            },
            {
              "t": "text",
              "v": " (ล้มเหลวหรือต้องล็อกอินใหม่) · "
            },
            {
              "t": "bold",
              "v": "เสร็จแล้ว"
            },
            {
              "t": "text",
              "v": " ช่อง "
            },
            {
              "t": "bold",
              "v": "ช่องทาง"
            },
            {
              "t": "text",
              "v": " ทางขวาใช้กรองเฉพาะช่องทางที่ต้องการ"
            }
          ],
          [
            {
              "t": "text",
              "v": "กดงานเพื่อดูความคืบหน้าแบบสดและตัวอย่างผลงาน งานแบบคลิป + รูปโฆษณา จะขึ้น "
            },
            {
              "t": "bold",
              "v": "กำลังทำรูปโฆษณา"
            },
            {
              "t": "text",
              "v": " หลังโพสต์คลิปแล้ว จนรูปโฆษณาเสร็จ"
            }
          ],
          [
            {
              "t": "text",
              "v": "การ์ดงานมีปุ่ม "
            },
            {
              "t": "ui",
              "v": "โพสต์ Shopee Video",
              "o": false
            },
            {
              "t": "text",
              "v": " ข้างปุ่มโพสต์ TikTok ส่งคลิปเข้ามือถือ Android ที่เชื่อมไว้ (บทที่ 8) ส่งแล้วขึ้นป้าย "
            },
            {
              "t": "bold",
              "v": "Shopee Video (รอตรวจผล)"
            },
            {
              "t": "text",
              "v": " ให้ตรวจผลในแอป Shopee"
            }
          ],
          [
            {
              "t": "text",
              "v": "กล่อง"
            },
            {
              "t": "bold",
              "v": "สีส้ม “หมายเหตุ”"
            },
            {
              "t": "text",
              "v": " บนการ์ดเป็นข้อมูลให้ทราบ เช่น ใช้ Gemini ทำรูปแทน ChatGPT หรือใช้ภาพจากคลิปเป็นปก งานยังสำเร็จตามปกติ ส่วนกล่อง"
            },
            {
              "t": "bold",
              "v": "สีแดง"
            },
            {
              "t": "text",
              "v": "คืองานที่ล้มเหลวและต้องแก้"
            }
          ],
          [
            {
              "t": "bold",
              "v": "ป้ายเวลาของงาน"
            },
            {
              "t": "text",
              "v": ": "
            },
            {
              "t": "bold",
              "v": "เริ่มทำคลิป: 15/12 20:31"
            },
            {
              "t": "text",
              "v": " คือเวลาที่โปรแกรมจะเริ่มทำคลิปงานนั้น ส่วน "
            },
            {
              "t": "bold",
              "v": "โพสต์: …"
            },
            {
              "t": "text",
              "v": " หรือ "
            },
            {
              "t": "bold",
              "v": "โพสต์ตามตาราง: …"
            },
            {
              "t": "text",
              "v": " คือเวลาที่คลิปจะโพสต์ อยากให้ทำเลยไม่ต้องรอ กดปุ่ม "
            },
            {
              "t": "ui",
              "v": "เริ่มทันที",
              "o": false
            },
            {
              "t": "text",
              "v": " (งานที่ยังไม่เริ่ม) หรือ "
            },
            {
              "t": "ui",
              "v": "โพสต์ทันที",
              "o": false
            },
            {
              "t": "text",
              "v": " (คลิปเสร็จแล้วรอโพสต์) ข้างป้ายเวลา"
            }
          ],
          [
            {
              "t": "text",
              "v": "คลิปที่ "
            },
            {
              "t": "bold",
              "v": "รอคุณตรวจ"
            },
            {
              "t": "text",
              "v": " หรือ "
            },
            {
              "t": "bold",
              "v": "รอโพสต์"
            },
            {
              "t": "text",
              "v": " มีปุ่ม "
            },
            {
              "t": "ui",
              "v": "ตั้งเวลาโพสต์",
              "o": false
            },
            {
              "t": "text",
              "v": " เปลี่ยนเวลาโพสต์ได้ ส่วนงานที่ยังไม่เริ่มกด "
            },
            {
              "t": "ui",
              "v": "แก้ไข",
              "o": false
            },
            {
              "t": "text",
              "v": " แก้ได้ทั้งเวลาเริ่มทำคลิปและเวลาโพสต์"
            }
          ],
          [
            {
              "t": "text",
              "v": "ทำหลายงานพร้อมกัน: ติ๊กช่องสี่เหลี่ยมหน้าชื่องาน (หรือ "
            },
            {
              "t": "ui",
              "v": "เลือกทั้งหมด",
              "o": false
            },
            {
              "t": "text",
              "v": ") แล้วกด "
            },
            {
              "t": "ui",
              "v": "เริ่ม/โพสต์ทันที",
              "o": true
            },
            {
              "t": "text",
              "v": " หรือเลือก "
            },
            {
              "t": "bold",
              "v": "ตั้งเวลาโพสต์"
            },
            {
              "t": "text",
              "v": " / "
            },
            {
              "t": "bold",
              "v": "ตั้งเวลาเริ่มทำคลิป"
            },
            {
              "t": "text",
              "v": " ใส่เวลางานแรกและระยะห่าง (นาที) แล้วกด "
            },
            {
              "t": "ui",
              "v": "ตั้งเวลาคิวที่เลือก",
              "o": false
            },
            {
              "t": "text",
              "v": " (ปล่อยช่องเวลาว่างและระยะห่าง 0 = ล้างเวลา)"
            }
          ],
          [
            {
              "t": "text",
              "v": "ปุ่มด้านบน: "
            },
            {
              "t": "ui",
              "v": "หยุดรับคิวใหม่",
              "o": false
            },
            {
              "t": "text",
              "v": " พักคิวชั่วคราว · "
            },
            {
              "t": "ui",
              "v": "ลองใหม่ทั้งหมด",
              "o": false
            },
            {
              "t": "text",
              "v": " สำหรับงานที่ล้มเหลว · "
            },
            {
              "t": "ui",
              "v": "เพิ่มเติม ▾",
              "o": false
            },
            {
              "t": "text",
              "v": " มี "
            },
            {
              "t": "ui",
              "v": "โหลดรายการใหม่",
              "o": false
            },
            {
              "t": "text",
              "v": " "
            },
            {
              "t": "ui",
              "v": "ส่งออก CSV",
              "o": false
            },
            {
              "t": "text",
              "v": " และ "
            },
            {
              "t": "ui",
              "v": "ล้างทั้งหมด",
              "o": false
            }
          ]
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "งานที่ล้มเหลว: อ่านสาเหตุแล้วกดปุ่มแก้"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/queue_fix.jpg",
          "w": 1100,
          "h": 738,
          "alt": "งานที่ล้มเหลวพร้อมปุ่มแก้ปัญหา",
          "caption": "ตัวอย่าง: เครดิต Google Flow หมด มีปุ่ม “ลองใหม่ด้วย Meta AI” และ “เติม/สลับบัญชีเครดิต”",
          "sizeMode": "full"
        }
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "งานที่ล้มเหลวจะอยู่ในแท็บ "
          },
          {
            "t": "bold",
            "v": "ต้องแก้ไข"
          },
          {
            "t": "text",
            "v": " กล่องสีแดงบอก "
          },
          {
            "t": "bold",
            "v": "ข้อผิดพลาด"
          },
          {
            "t": "text",
            "v": " เป็นภาษาไทย และ "
          },
          {
            "t": "bold",
            "v": "วิธีแก้"
          },
          {
            "t": "text",
            "v": " ทีละขั้น พร้อมปุ่มลัดตามสาเหตุ"
          }
        ]
      },
      {
        "kind": "table",
        "headers": [
          "สาเหตุ",
          "ปุ่มที่ขึ้นให้กด"
        ],
        "rows": [
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "เครดิต Google Flow หมด หรือสร้างคลิปบน Flow / Meta AI ไม่สำเร็จ"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ระบบตรวจพบเครดิต Google Flow ไม่พอทันที (ไม่รอนาน 10 นาที) และสลับไปบัญชีสำรองให้อัตโนมัติ ถ้าทุกบัญชีหมดจะมีปุ่ม "
                },
                {
                  "t": "ui",
                  "v": "ลองใหม่ด้วย Meta AI",
                  "o": true
                },
                {
                  "t": "text",
                  "v": " หรือ "
                },
                {
                  "t": "ui",
                  "v": "ลองใหม่ด้วย Google Flow",
                  "o": true
                },
                {
                  "t": "text",
                  "v": " เพื่อสลับเครื่องมือสร้างวิดีโอทันที (เฉพาะงานวิดีโอ AI)"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "บัญชีต้องเข้าสู่ระบบใหม่ (Google Flow, Meta AI, ChatGPT, TikTok)"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "การ์ดงานบอก "
                },
                {
                  "t": "bold",
                  "v": "ชื่อบัญชีที่ต้องล็อกอิน"
                },
                {
                  "t": "text",
                  "v": " พร้อมปุ่มเฉพาะ เช่น "
                },
                {
                  "t": "ui",
                  "v": "เข้าสู่ระบบ Google Flow",
                  "o": true
                },
                {
                  "t": "text",
                  "v": " เปิดหน้าต่างล็อกอินให้ เมื่อล็อกอินเสร็จแล้วกด "
                },
                {
                  "t": "ui",
                  "v": "ลองใหม่",
                  "o": false
                },
                {
                  "t": "text",
                  "v": " ที่งานนั้น (ข้อความนี้หมายถึงบัญชีสร้างคลิป ไม่ใช่เพจ Facebook หลุด)"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ปัญหาอื่น ๆ"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ปุ่มไปหน้าที่ต้องแก้ เช่น "
                },
                {
                  "t": "ui",
                  "v": "ไปหน้าบัญชี",
                  "o": false
                },
                {
                  "t": "text",
                  "v": " หรือ "
                },
                {
                  "t": "ui",
                  "v": "ตรวจเครื่อง / ส่งข้อมูลให้ทีมงาน",
                  "o": false
                },
                {
                  "t": "text",
                  "v": " (บทที่ 10)"
                }
              ]
            }
          ]
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "แก้แล้วกด "
          },
          {
            "t": "ui",
            "v": "ลองใหม่",
            "o": false
          },
          {
            "t": "text",
            "v": " ที่การ์ดงาน ถ้าอยากให้ทีมงานดูรายละเอียด เปิด "
          },
          {
            "t": "bold",
            "v": "รายละเอียดสำหรับทีมงาน"
          },
          {
            "t": "text",
            "v": " ในกล่องสีแดง"
          }
        ]
      },
      {
        "kind": "box",
        "tone": "tip",
        "title": "คิวงานดูแลตัวเอง",
        "blocks": [
          {
            "kind": "list",
            "ordered": false,
            "steps": false,
            "items": [
              [
                {
                  "t": "text",
                  "v": "ถ้าบัญชี Google Flow "
                },
                {
                  "t": "bold",
                  "v": "ทุกบัญชีเครดิตหมด"
                },
                {
                  "t": "text",
                  "v": " งาน Google Flow ที่รอคิวจะมีหมายเหตุบอกว่ารอเครดิตอยู่ เติมเครดิตหรือเพิ่มบัญชีสำรองแล้วงานจะเริ่มต่อเอง"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "คิวงานเริ่มทำงานเองเมื่อเปิดโปรแกรม และมีตัวเฝ้าดูคอยเช็กทุก 10 วินาที ถ้าคิวหยุดไปจะเริ่มใหม่ให้เอง ไม่ต้องกดเริ่มคิว (ถ้าคุณกด "
                },
                {
                  "t": "ui",
                  "v": "หยุดรับคิวใหม่",
                  "o": false
                },
                {
                  "t": "text",
                  "v": " คิวจะพักตามที่สั่ง)"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "ถ้าปิดโปรแกรมหรือเครื่องดับระหว่าง "
                },
                {
                  "t": "bold",
                  "v": "สร้างคลิป"
                },
                {
                  "t": "text",
                  "v": " เปิดใหม่แล้วงานจะกลับเข้าคิวและทำต่อเอง (สูงสุด 2 ครั้งต่องาน) พร้อมหมายเหตุบนการ์ด ซึ่งจะหายไปเมื่องานเริ่มทำอีกครั้ง ส่วนงานที่กำลัง "
                },
                {
                  "t": "bold",
                  "v": "โพสต์"
                },
                {
                  "t": "text",
                  "v": " อยู่ตอนปิด จะขึ้นในแท็บ ต้องแก้ไข เพื่อไม่ให้โพสต์ซ้ำ ให้ตรวจที่เพจก่อนแล้วค่อยกดลองใหม่"
                }
              ]
            ]
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "ตรวจและอนุมัติก่อนโพสต์"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "เมื่อเปิดสวิตช์ "
          },
          {
            "t": "bold",
            "v": "ตรวจคลิปก่อนโพสต์"
          },
          {
            "t": "text",
            "v": " (ในหน้า "
          },
          {
            "t": "path",
            "v": "โพสต์ → ปฏิทินและรอบโพสต์"
          },
          {
            "t": "text",
            "v": " ดูบทที่ 8) หรือเลือกวิธีโพสต์แบบ "
          },
          {
            "t": "bold",
            "v": "ตรวจและอนุมัติก่อนโพสต์"
          },
          {
            "t": "text",
            "v": " งานที่สร้างเสร็จจะไปรอในแท็บ "
          },
          {
            "t": "bold",
            "v": "รอคุณตรวจ"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/queue_review.jpg",
          "w": 1100,
          "h": 758,
          "alt": "ตรวจคลิปในหน้าคิวงาน",
          "caption": "คิวงาน → รอคุณตรวจ: ดูคลิป แก้แคปชัน และอนุมัติได้ในหน้าเดียว",
          "sizeMode": "full"
        }
      },
      {
        "kind": "list",
        "ordered": true,
        "steps": true,
        "items": [
          [
            {
              "t": "text",
              "v": "เปิดแท็บ "
            },
            {
              "t": "bold",
              "v": "รอคุณตรวจ"
            },
            {
              "t": "text",
              "v": " แล้วกดงานทางซ้าย คลิปขนาดใหญ่จะขึ้นทางขวา"
            }
          ],
          [
            {
              "t": "text",
              "v": "ดูคลิปเทียบกับ "
            },
            {
              "t": "bold",
              "v": "รูปสินค้าจริง"
            },
            {
              "t": "text",
              "v": " เช็กสี รูปทรง และโลโก้ให้ตรง"
            }
          ],
          [
            {
              "t": "text",
              "v": "แก้ข้อความในกล่อง "
            },
            {
              "t": "bold",
              "v": "แก้แคปชัน"
            },
            {
              "t": "text",
              "v": " แล้วกด "
            },
            {
              "t": "ui",
              "v": "บันทึกแคปชัน",
              "o": false
            }
          ],
          [
            {
              "t": "text",
              "v": "ถ้าอยากตัดคลิปให้สั้นลง กด "
            },
            {
              "t": "ui",
              "v": "ตั้งจุดเริ่ม (IN)",
              "o": false
            },
            {
              "t": "text",
              "v": " และ "
            },
            {
              "t": "ui",
              "v": "ตั้งจุดจบ (OUT)",
              "o": false
            },
            {
              "t": "text",
              "v": " หรือกด "
            },
            {
              "t": "ui",
              "v": "ใช้เฟรมนี้เป็นรูปปก",
              "o": false
            },
            {
              "t": "text",
              "v": " เพื่อเปลี่ยนปก"
            }
          ],
          [
            {
              "t": "text",
              "v": "ถ้ายังไม่ถูกใจ เปิดกล่อง "
            },
            {
              "t": "bold",
              "v": "ทำคลิปใหม่"
            },
            {
              "t": "text",
              "v": " (แก้คำสั่งหรือเปลี่ยนพรีเซนเตอร์ได้) หรือเลือกไฟล์ของคุณแล้วกด "
            },
            {
              "t": "ui",
              "v": "แทนที่วิดีโอ",
              "o": false
            }
          ],
          [
            {
              "t": "text",
              "v": "เมื่อพอใจแล้ว กด "
            },
            {
              "t": "ui",
              "v": "อนุมัติให้โพสต์",
              "o": true
            },
            {
              "t": "text",
              "v": " คลิปจะเข้าคิวโพสต์ (และเรียงตาม "
            },
            {
              "t": "bold",
              "v": "ตารางโพสต์รายวัน"
            },
            {
              "t": "text",
              "v": " ถ้าเปิดไว้)"
            }
          ]
        ]
      },
      {
        "kind": "box",
        "tone": "tip",
        "title": "กดอนุมัติแล้วไม่ผ่าน ดูกล่องแจ้งเตือนมุมจอ",
        "blocks": [
          {
            "kind": "p",
            "runs": [
              {
                "t": "text",
                "v": "ถ้ากด "
              },
              {
                "t": "ui",
                "v": "อนุมัติให้โพสต์",
                "o": true
              },
              {
                "t": "text",
                "v": " แล้วงานยังไม่เข้าคิว จะมีกล่องแจ้งเตือนบอกสาเหตุทันที เช่น "
              },
              {
                "t": "bold",
                "v": "“แคปชันถูกแก้แต่ยังไม่ได้บันทึก”"
              },
              {
                "t": "text",
                "v": " ระบบจะกางกล่องแก้แคปชันให้ กด "
              },
              {
                "t": "ui",
                "v": "บันทึกแคปชัน",
                "o": false
              },
              {
                "t": "text",
                "v": " ก่อนแล้วกดอนุมัติอีกครั้ง งานที่อนุมัติแล้วยัง "
              },
              {
                "t": "bold",
                "v": "แก้แคปชันและรายละเอียดได้"
              },
              {
                "t": "text",
                "v": " โดยไม่ต้องอนุมัติใหม่"
              }
            ]
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "ตรวจภาพและเสียงทั้งคลิป "
          },
          {
            "t": "badge",
            "v": "NEW"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "เมื่อ AI ทำคลิปเสร็จ โปรแกรมดูทั้งคลิปว่ามีมือหรือหน้าผิดรูป สินค้าเปลี่ยนรูป ภาพดำ ภาพค้าง หรือไม่มีเสียงหรือไม่ ถ้าเจอ การ์ดงานจะบอกวินาทีที่ผิดปกติ"
          }
        ]
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "text",
              "v": "ค่าเริ่มต้นคือ "
            },
            {
              "t": "bold",
              "v": "ถามก่อนทำใหม่ทุกครั้ง"
            },
            {
              "t": "text",
              "v": " ปุ่มบนการ์ดบอกว่าจะใช้เครดิตหรือโควตาประมาณเท่าไรก่อนกดยืนยัน"
            }
          ],
          [
            {
              "t": "text",
              "v": "คลิปที่ต่อจากหลายช่วง เช่น Meta AI 20 วินาที ทำใหม่เฉพาะช่วงที่เสียได้ ส่วนคลิปที่เป็นชิ้นเดียว เช่น Google Flow 15 วินาที ต้องทำใหม่ทั้งคลิป"
            }
          ],
          [
            {
              "t": "text",
              "v": "คลิปเดิมยังเก็บไว้ ย้อนกลับได้ และงานจะรอให้คุณตรวจก่อนโพสต์อีกครั้ง"
            }
          ],
          [
            {
              "t": "text",
              "v": "เปลี่ยนวิธีทำงานหรือปิดได้ที่ "
            },
            {
              "t": "path",
              "v": "ตั้งค่า → กฎการโพสต์และแจ้งเตือน → ตรวจภาพและเสียงทั้งคลิป"
            },
            {
              "t": "text",
              "v": " การดูภาพใช้คีย์ Gemini ของคุณ"
            }
          ]
        ]
      },
      {
        "kind": "box",
        "tone": "note",
        "title": "ช่วยกรอง แต่ไม่แทนตาคุณ",
        "blocks": [
          {
            "kind": "p",
            "runs": [
              {
                "t": "text",
                "v": "AI อาจมองข้ามบางจุดหรือเตือนเกินจริงได้ คลิปสำคัญควรเปิดดูเองก่อนโพสต์"
              }
            ]
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "ยอดขายและยอดดู"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "เมนู "
          },
          {
            "t": "path",
            "v": "ผลลัพธ์ → ยอดขายและยอดดู"
          },
          {
            "t": "text",
            "v": " รวมสถิติการมองเห็นของคลิปที่โพสต์แล้วเข้ากับยอดออเดอร์และค่าคอมมิชชันจาก Shopee Affiliate ในหน้าเดียว ช่วยให้รู้ทันทีว่าสินค้าตัวไหนขายได้และควรทำคลิปต่อยอด"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/report.jpg",
          "w": 1049,
          "h": 1100,
          "alt": "ยอดขายและยอดดู",
          "caption": "ผลลัพธ์ → ยอดขายและยอดดู: ค่าคอมมิชชัน คำสั่งซื้อ ยอดดู และการมีส่วนร่วม (ตัวเลขในภาพเป็นตัวอย่าง)",
          "sizeMode": "full"
        }
      },
      {
        "kind": "list",
        "ordered": true,
        "steps": true,
        "items": [
          [
            {
              "t": "text",
              "v": "เลือก "
            },
            {
              "t": "bold",
              "v": "ช่วงเวลา"
            },
            {
              "t": "text",
              "v": " ("
            },
            {
              "t": "bold",
              "v": "วันนี้"
            },
            {
              "t": "text",
              "v": " · "
            },
            {
              "t": "bold",
              "v": "7 วัน"
            },
            {
              "t": "text",
              "v": " · "
            },
            {
              "t": "bold",
              "v": "30 วัน"
            },
            {
              "t": "text",
              "v": " · "
            },
            {
              "t": "bold",
              "v": "90 วัน"
            },
            {
              "t": "text",
              "v": ") แล้วกด "
            },
            {
              "t": "ui",
              "v": "อัปเดตยอดตอนนี้",
              "o": true
            },
            {
              "t": "text",
              "v": " เพื่อดึงข้อมูลล่าสุด"
            }
          ],
          [
            {
              "t": "text",
              "v": "ดูการ์ดสรุป 4 ช่องด้านบน แล้วเลือกแท็บ "
            },
            {
              "t": "bold",
              "v": "ดูทั้งหมด"
            },
            {
              "t": "text",
              "v": " · "
            },
            {
              "t": "bold",
              "v": "โพสต์และยอดดู"
            },
            {
              "t": "text",
              "v": " · "
            },
            {
              "t": "bold",
              "v": "รายการคำสั่งซื้อ Shopee"
            },
            {
              "t": "text",
              "v": " ค้นหาและกรองตามช่องทางได้ หรือกด "
            },
            {
              "t": "bold",
              "v": "รวมตามสินค้า"
            },
            {
              "t": "text",
              "v": " เพื่อดูยอดของแต่ละสินค้า"
            }
          ],
          [
            {
              "t": "text",
              "v": "แถบ "
            },
            {
              "t": "bold",
              "v": "สถานะช่องทางที่ดึงยอดได้"
            },
            {
              "t": "text",
              "v": " บอกว่าตอนนี้ดึงยอดจากช่องทางไหนได้บ้าง รองรับ "
            },
            {
              "t": "bold",
              "v": "Facebook Reels"
            },
            {
              "t": "text",
              "v": ", "
            },
            {
              "t": "bold",
              "v": "Instagram Reels"
            },
            {
              "t": "text",
              "v": ", "
            },
            {
              "t": "bold",
              "v": "Threads"
            },
            {
              "t": "text",
              "v": ", "
            },
            {
              "t": "bold",
              "v": "YouTube Shorts"
            },
            {
              "t": "text",
              "v": " และคำสั่งซื้อกับค่าคอมจาก "
            },
            {
              "t": "bold",
              "v": "Shopee Affiliate Web"
            },
            {
              "t": "text",
              "v": " (ใช้ได้แม้ไม่ได้ใส่ Open API Key)"
            }
          ],
          [
            {
              "t": "text",
              "v": "คลิกที่แถวสินค้าในตารางเพื่อกางดู "
            },
            {
              "t": "bold",
              "v": "สถิติแยกตามคลิปและรายโพสต์"
            },
            {
              "t": "text",
              "v": " พร้อมลิงก์กดเปิดดูโพสต์จริงได้ทันที"
            }
          ]
        ]
      },
      {
        "kind": "box",
        "tone": "tip",
        "title": "ดูยอดออเดอร์และค่าคอมมิชชันได้แม้ไม่มี Open API Key",
        "blocks": [
          {
            "kind": "p",
            "runs": [
              {
                "t": "text",
                "v": "ระบบดึงตารางคำสั่งซื้อจาก "
              },
              {
                "t": "bold",
                "v": "Shopee Affiliate Web"
              },
              {
                "t": "text",
                "v": " ให้อัตโนมัติเมื่อเข้าสู่ระบบ Shopee ไว้แล้ว (หรือใส่ AppID/Secret ของ Open API ในหัวข้อ 4.2 เพื่อดึงโดยไม่เปิดเบราว์เซอร์)"
              }
            ]
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "รู้ว่าออเดอร์มาจากคลิปและเพจไหน (Sub ID) "
          },
          {
            "t": "badge",
            "v": "NEW"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/report_clips.jpg",
          "w": 1300,
          "h": 357,
          "alt": "ยอดขายแยกตามคลิปและเพจ",
          "caption": "ยอดขายแยกตามคลิปและเพจ (ตัวเลขในภาพเป็นตัวอย่าง)",
          "sizeMode": "full"
        }
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "โปรแกรมใส่ Sub ID ในลิงก์ Shopee ให้ต่างกันทุกคลิปและทุกเพจ เมื่อมีออเดอร์ รายงานจึงบอกได้ว่ามาจากที่ไหน ไม่ต้องตั้งอะไรเพิ่ม"
          }
        ]
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "text",
              "v": "ต้องเข้าสู่ระบบ Shopee Affiliate หรือใส่ AppID ไว้ (หัวข้อ 4.2) ถ้าสร้างลิงก์ใหม่ไม่ได้ ระบบใช้ลิงก์เดิมของงาน โพสต์ไม่สะดุดและค่าคอมยังเป็นของคุณ"
            }
          ],
          [
            {
              "t": "text",
              "v": "ลิงก์ที่คุณใส่ Sub ID เองมาแล้ว ระบบไม่เปลี่ยน"
            }
          ],
          [
            {
              "t": "text",
              "v": "นับเฉพาะโพสต์ที่ทำหลังอัปเดตเป็น v1.8.0 ยังไม่รวมออเดอร์จาก Shopee Video และแอป Android"
            }
          ],
          [
            {
              "t": "text",
              "v": "ปิดได้ที่ "
            },
            {
              "t": "path",
              "v": "ตั้งค่า → กฎการโพสต์และแจ้งเตือน → ใส่ Sub ID ในลิงก์ Shopee"
            }
          ]
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "ผลการโพสต์ (รายวัน / รายสัปดาห์)"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "เมนู "
          },
          {
            "t": "path",
            "v": "ผลลัพธ์ → ผลการโพสต์"
          },
          {
            "t": "text",
            "v": " บอกว่าช่วงนั้นโพสต์ไปกี่คลิป ลงช่องทางไหนบ้าง และงานไหนล้มเหลวเพราะอะไร ดูได้โดยไม่ต้องไล่เปิดการ์ดทีละงาน"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/results_summary.jpg",
          "w": 909,
          "h": 1100,
          "alt": "ผลการโพสต์แบบรายสัปดาห์",
          "caption": "ผลการโพสต์แบบรายสัปดาห์: จำนวนคลิปที่โพสต์ งานที่ล้มเหลว กราฟรายวัน สาเหตุที่ล้มเหลว และคลิปที่โพสต์แล้ว",
          "sizeMode": "mid"
        }
      },
      {
        "kind": "list",
        "ordered": true,
        "steps": true,
        "items": [
          [
            {
              "t": "text",
              "v": "เลือก "
            },
            {
              "t": "ui",
              "v": "รายวัน",
              "o": false
            },
            {
              "t": "text",
              "v": " หรือ "
            },
            {
              "t": "ui",
              "v": "รายสัปดาห์",
              "o": false
            },
            {
              "t": "text",
              "v": " (สัปดาห์เริ่มวันจันทร์ถึงวันอาทิตย์) กด "
            },
            {
              "t": "ui",
              "v": "‹ ก่อนหน้า",
              "o": false
            },
            {
              "t": "text",
              "v": " / "
            },
            {
              "t": "ui",
              "v": "ถัดไป ›",
              "o": false
            },
            {
              "t": "text",
              "v": " เพื่อย้อนดูช่วงอื่น หรือ "
            },
            {
              "t": "ui",
              "v": "ล่าสุด",
              "o": false
            },
            {
              "t": "text",
              "v": " เพื่อกลับมาวันนี้"
            }
          ],
          [
            {
              "t": "text",
              "v": "การ์ดด้านบนบอก "
            },
            {
              "t": "bold",
              "v": "คลิปที่โพสต์"
            },
            {
              "t": "text",
              "v": " (และจำนวนโพสต์รวมทุกช่องทาง) · "
            },
            {
              "t": "bold",
              "v": "งานที่ล้มเหลว"
            },
            {
              "t": "text",
              "v": " · "
            },
            {
              "t": "bold",
              "v": "สำเร็จ"
            },
            {
              "t": "text",
              "v": " เป็นเปอร์เซ็นต์"
            }
          ],
          [
            {
              "t": "text",
              "v": "แบบรายสัปดาห์มีกราฟแท่งแยกวัน สีเขียวคือโพสต์สำเร็จ สีแดงคือล้มเหลว กดที่แท่งของวันไหนเพื่อดูรายละเอียดของวันนั้น"
            }
          ],
          [
            {
              "t": "text",
              "v": "กล่อง "
            },
            {
              "t": "bold",
              "v": "งานที่ล้มเหลวและสาเหตุ"
            },
            {
              "t": "text",
              "v": " รวมงานที่ล้มเหลวด้วยสาเหตุเดียวกันไว้ด้วยกัน พร้อมวิธีแก้ กด "
            },
            {
              "t": "ui",
              "v": "ไปแก้ไข",
              "o": false
            },
            {
              "t": "text",
              "v": " เพื่อไปหน้าที่ต้องแก้ หรือกดชื่องานเพื่อเปิดการ์ดงานนั้นในคิว"
            }
          ],
          [
            {
              "t": "text",
              "v": "กล่อง "
            },
            {
              "t": "bold",
              "v": "คลิปที่โพสต์แล้ว"
            },
            {
              "t": "text",
              "v": " แสดงจำนวนแยกตามช่องทาง และลิงก์ไปโพสต์จริงของแต่ละคลิป"
            }
          ]
        ]
      },
      {
        "kind": "box",
        "tone": "note",
        "title": "นับอย่างไร",
        "blocks": [
          {
            "kind": "p",
            "runs": [
              {
                "t": "text",
                "v": "คลิปนับในวันที่โพสต์จริง งานล้มเหลวนับงานที่ขึ้น "
              },
              {
                "t": "bold",
                "v": "ล้มเหลว"
              },
              {
                "t": "text",
                "v": " หรือ "
              },
              {
                "t": "bold",
                "v": "ต้องเข้าสู่ระบบ"
              },
              {
                "t": "text",
                "v": " ในวันนั้น ถ้างานโพสต์ได้แค่บางช่องทาง (เช่น ลงเพจได้แต่บางกลุ่มไม่ผ่าน) ดูช่องทางที่ไม่ผ่านได้ที่การ์ดงานในคิว"
              }
            ]
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "คลังสื่อ (แยกตามช่องทางที่โพสต์)"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "เมนู "
          },
          {
            "t": "path",
            "v": "คลังสื่อ"
          },
          {
            "t": "text",
            "v": " เก็บวิดีโอ รูปปก และรูปโฆษณาทั้งหมดไว้ดูย้อนหลัง และบอกว่าแต่ละชิ้นโพสต์ไปที่ไหนแล้ว"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/library.jpg",
          "w": 1100,
          "h": 887,
          "alt": "คลังสื่อทั้งหมด",
          "caption": "แท็บช่องทางพร้อมตัวเลขจำนวนสื่อ และป้ายช่องทางบนการ์ดแต่ละใบ",
          "sizeMode": "full"
        }
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "bold",
              "v": "แท็บช่องทาง"
            },
            {
              "t": "text",
              "v": " ทั้งหมด · Facebook · TikTok · Shopee Video · Instagram · YouTube Shorts · Threads · ยังไม่จัดช่องทาง ตัวเลขบนแท็บคือจำนวนสื่อของช่องทางนั้น (นับตามคำค้นและตัวกรองที่ใช้อยู่)"
            }
          ],
          [
            {
              "t": "bold",
              "v": "ป้ายช่องทางบนการ์ด"
            },
            {
              "t": "text",
              "v": " บอกสถานะของแต่ละช่องทาง เช่น โพสต์แล้ว · ตั้งเวลาแล้ว · รอตรวจ · ลงเอง · อัปโหลดแล้ว · โพสต์ไม่สำเร็จ"
            }
          ],
          [
            {
              "t": "text",
              "v": "แท็บ "
            },
            {
              "t": "bold",
              "v": "ยังไม่จัดช่องทาง"
            },
            {
              "t": "text",
              "v": " คือสื่อที่ยังไม่ได้เลือกช่องทางโพสต์ เหมาะสำหรับดาวน์โหลดไปโพสต์เอง"
            }
          ],
          [
            {
              "t": "text",
              "v": "ค้นหาด้วยชื่อหรือแคปชัน กรองรูปภาพ / วิดีโอ และสถานะได้ กด "
            },
            {
              "t": "bold",
              "v": "จัดการผลงาน"
            },
            {
              "t": "text",
              "v": " บนการ์ดเพื่อดาวน์โหลด เปิดงาน ตัดต่อ หรือลบ"
            }
          ]
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/library_fb.jpg",
          "w": 1100,
          "h": 1065,
          "alt": "คลังสื่อ Facebook",
          "caption": "แท็บ Facebook แยกสถานะทีละเพจ พร้อมลิงก์ “ดูโพสต์”",
          "sizeMode": "full"
        }
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "เมื่อเปิดแท็บของช่องทางใด การ์ดจะแสดงลิงก์ "
          },
          {
            "t": "bold",
            "v": "ดูโพสต์"
          },
          {
            "t": "text",
            "v": " ปุ่ม "
          },
          {
            "t": "ui",
            "v": "เปิดงาน Facebook",
            "o": true
          },
          {
            "t": "text",
            "v": " (หรือช่องทางนั้น) และลิงก์ "
          },
          {
            "t": "bold",
            "v": "ดูสินค้าที่ใช้โพสต์"
          },
          {
            "t": "text",
            "v": " ในแท็บ "
          },
          {
            "t": "bold",
            "v": "Facebook"
          },
          {
            "t": "text",
            "v": " ระบบแยกสถานะให้ "
          },
          {
            "t": "bold",
            "v": "ทีละเพจ"
          },
          {
            "t": "text",
            "v": " ถ้าโพสต์ได้บางเพจ จะขึ้นว่า “โพสต์บางปลายทางแล้ว”"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "bold",
            "v": "ตัดต่อวิดีโอ"
          },
          {
            "t": "text",
            "v": " (กด "
          },
          {
            "t": "ui",
            "v": "ตัดต่อวิดีโอ",
            "o": false
          },
          {
            "t": "text",
            "v": " บนการ์ดในคลังสื่อ) ใช้ตัดต่อ รวมคลิป แทรกคลิป/รูปซ้อน ("
          },
          {
            "t": "bold",
            "v": "PiP"
          },
          {
            "t": "text",
            "v": ") ใส่ข้อความพาดหัวไทย และเลือกเพลงประกอบจาก "
          },
          {
            "t": "bold",
            "v": "คลังเพลง BGM"
          },
          {
            "t": "text",
            "v": " ก่อนนำไปโพสต์ ส่วนหน้าคลังสื่อแสดงภาพปกแนวตั้ง "
          },
          {
            "t": "bold",
            "v": "9:16 เต็มกรอบ"
          },
          {
            "t": "text",
            "v": " ไม่โดนตัดขอบ"
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "ล้างทั้งหมด (ต้องพิมพ์ยืนยัน)"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/queue_more.jpg",
          "w": 1062,
          "h": 461,
          "alt": "เมนูเพิ่มเติมของคิวงาน",
          "caption": "ปุ่ม “ล้างทั้งหมด” อยู่ในเมนู เพิ่มเติม ▾ มุมขวาบนของคิวงาน",
          "sizeMode": "mid"
        }
      },
      {
        "kind": "box",
        "tone": "warn",
        "title": "ปุ่มนี้ลบงานทุกงานในคิว",
        "blocks": [
          {
            "kind": "list",
            "ordered": false,
            "steps": false,
            "items": [
              [
                {
                  "t": "text",
                  "v": "กด "
                },
                {
                  "t": "ui",
                  "v": "เพิ่มเติม ▾",
                  "o": false
                },
                {
                  "t": "text",
                  "v": " แล้วกด "
                },
                {
                  "t": "ui",
                  "v": "ล้างทั้งหมด",
                  "o": false
                },
                {
                  "t": "text",
                  "v": " ระบบจะให้ "
                },
                {
                  "t": "bold",
                  "v": "พิมพ์คำว่า “ลบทั้งหมด”"
                },
                {
                  "t": "text",
                  "v": " ให้ตรงก่อนทุกครั้ง ถ้าพิมพ์ไม่ตรงหรือกดยกเลิก จะไม่มีอะไรถูกลบ"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "หลังล้าง รายการงานจะหายไป ส่วนรูปที่อัปโหลดและคลิปวิดีโอจะถูก "
                },
                {
                  "t": "bold",
                  "v": "ย้ายไปถังขยะ"
                },
                {
                  "t": "text",
                  "v": " (โฟลเดอร์ "
                },
                {
                  "t": "mono",
                  "v": "storage\\trash"
                },
                {
                  "t": "text",
                  "v": " ในโฟลเดอร์ติดตั้ง) ไม่ได้ลบทิ้งทันที ระบบเก็บไว้ 3 ครั้งล่าสุด"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "ถ้าต้องการลบงานเดียว ให้ใช้ปุ่มลบบนการ์ดงานนั้นแทน ซึ่งไม่ลบไฟล์วิดีโอในเครื่อง"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "ควรกด "
                },
                {
                  "t": "bold",
                  "v": "ดาวน์โหลดไฟล์สำรอง (.db)"
                },
                {
                  "t": "text",
                  "v": " ก่อนล้างทุกครั้ง (ดูบทที่ 9)"
                }
              ]
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "publish",
    "no": "08",
    "title": "โพสต์ ปฏิทิน และป้าย AI",
    "summary": "ทยอยโพสต์ตามรอบเวลาที่ตั้งไว้ เลือกเปิดโหมดตรวจคลิปก่อนโพสต์ พร้อมติดป้าย AI และลิงก์สินค้าให้",
    "blocks": [
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "ปฏิทินโพสต์ "
          },
          {
            "t": "badge",
            "v": "NEW"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "เมนู "
          },
          {
            "t": "path",
            "v": "โพสต์ → ปฏิทินและรอบโพสต์"
          },
          {
            "t": "text",
            "v": " แสดงทั้งสัปดาห์ว่าคลิปไหนโพสต์แล้ว คลิปไหนรอโพสต์ ลงช่องทางไหน ช่อง "
          },
          {
            "t": "bold",
            "v": "ว่าง"
          },
          {
            "t": "text",
            "v": " คือรอบที่ยังไม่มีคลิป คลิปที่ทำเสร็จจะลงรอบถัดไปเอง"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/calendar.jpg",
          "w": 1100,
          "h": 716,
          "alt": "ปฏิทินโพสต์",
          "caption": "กด ‹ ก่อนหน้า หรือ ถัดไป › เพื่อดูสัปดาห์อื่น",
          "sizeMode": "full"
        }
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "ตารางโพสต์รายวัน"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ใต้ปฏิทินมีกล่อง "
          },
          {
            "t": "bold",
            "v": "ตารางโพสต์รายวัน"
          },
          {
            "t": "text",
            "v": " ช่วยให้คลิปที่สร้างเสร็จทยอยลงทีละรอบแยกตามช่องทาง ดูเป็นธรรมชาติและไม่ลงพร้อมกันทีเดียวหลายคลิป"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/posting_schedule.jpg",
          "w": 1060,
          "h": 1100,
          "alt": "ตารางโพสต์รายวัน",
          "caption": "โพสต์ → ปฏิทินและรอบโพสต์: ตั้งรอบเวลาโพสต์รายวันและจำนวนคลิปต่อรอบ",
          "sizeMode": "full"
        }
      },
      {
        "kind": "list",
        "ordered": true,
        "steps": true,
        "items": [
          [
            {
              "t": "text",
              "v": "ติ๊ก "
            },
            {
              "t": "ui",
              "v": "เปิดใช้ตารางโพสต์",
              "o": true
            }
          ],
          [
            {
              "t": "text",
              "v": "ตั้งรอบเวลาที่ต้องการ หรือกด "
            },
            {
              "t": "ui",
              "v": "ใช้เวลาแนะนำ (คนไทยออนไลน์เยอะ)",
              "o": false
            },
            {
              "t": "text",
              "v": " ระบบจะใส่รอบ "
            },
            {
              "t": "bold",
              "v": "08:00"
            },
            {
              "t": "text",
              "v": " (เช้าก่อนทำงาน) · "
            },
            {
              "t": "bold",
              "v": "12:00"
            },
            {
              "t": "text",
              "v": " (พักเที่ยง) · "
            },
            {
              "t": "bold",
              "v": "18:00"
            },
            {
              "t": "text",
              "v": " (เลิกงาน) · "
            },
            {
              "t": "bold",
              "v": "20:30"
            },
            {
              "t": "text",
              "v": " (ช่วงคนดูมากที่สุด) ให้ทันที ใส่เวลาในช่อง "
            },
            {
              "t": "bold",
              "v": "เพิ่มรอบ"
            },
            {
              "t": "text",
              "v": " แล้วกด "
            },
            {
              "t": "ui",
              "v": "เพิ่ม",
              "o": false
            },
            {
              "t": "text",
              "v": " หรือกด "
            },
            {
              "t": "ui",
              "v": "×",
              "o": false
            },
            {
              "t": "text",
              "v": " เพื่อลบ/ปรับรอบเองได้"
            }
          ],
          [
            {
              "t": "text",
              "v": "เลือก "
            },
            {
              "t": "bold",
              "v": "โพสต์ต่อรอบ ต่อช่องทาง"
            },
            {
              "t": "text",
              "v": " (เช่น 1 คลิปต่อรอบ) แล้วกด "
            },
            {
              "t": "ui",
              "v": "บันทึกตารางโพสต์",
              "o": true
            }
          ],
          [
            {
              "t": "text",
              "v": "กางแถบ "
            },
            {
              "t": "bold",
              "v": "คลิปที่รอโพสต์"
            },
            {
              "t": "text",
              "v": " ด้านล่างเพื่อดูว่ามีกี่คลิปและแต่ละคลิปจะถูกปล่อยในรอบเวลาใด"
            }
          ]
        ]
      },
      {
        "kind": "box",
        "tone": "tip",
        "title": "ปิดคอมตอนถึงรอบ",
        "blocks": [
          {
            "kind": "p",
            "runs": [
              {
                "t": "text",
                "v": "ถ้าปิดคอมพิวเตอร์จนเลยรอบเวลาโพสต์ เมื่อเปิดเครื่องใหม่โปรแกรมจะทำตามการ์ด "
              },
              {
                "t": "bold",
                "v": "เมื่อเลยเวลาโพสต์ตอนปิดเครื่อง"
              },
              {
                "t": "text",
                "v": " (หัวข้อถัดไป) ค่าเริ่มต้นคือโพสต์ให้เลย โดยทยอยห่างกันงานละ 15 นาที ไม่ยิงรวดเดียว"
              }
            ]
          }
        ]
      },
      {
        "kind": "box",
        "tone": "note",
        "title": "เวลาโพสต์ที่ตั้งเองมาก่อนตาราง",
        "blocks": [
          {
            "kind": "p",
            "runs": [
              {
                "t": "text",
                "v": "งานที่ใส่ "
              },
              {
                "t": "bold",
                "v": "เวลาโพสต์"
              },
              {
                "t": "text",
                "v": " เองจะโพสต์ตามเวลานั้นและไม่กินรอบของตาราง งานที่ใส่แค่ "
              },
              {
                "t": "bold",
                "v": "เริ่มทำคลิป"
              },
              {
                "t": "text",
                "v": " ยังรอโพสต์ตามรอบของตารางตามปกติ ถ้าอยากให้คลิปที่รอรอบอยู่โพสต์เลย กด "
              },
              {
                "t": "ui",
                "v": "โพสต์ทันที",
                "o": false
              },
              {
                "t": "text",
                "v": " ที่การ์ดในคิวงาน"
              }
            ]
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "เมื่อเลยเวลาโพสต์ตอนปิดเครื่อง"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ถ้าปิดคอม ปิดโปรแกรม หรือคอมพักหน้าจอ (Sleep) จนเลยเวลาโพสต์ที่ตั้งไว้ ตั้งได้ใน "
          },
          {
            "t": "path",
            "v": "โพสต์ → ปฏิทินและรอบโพสต์"
          },
          {
            "t": "text",
            "v": " การ์ด "
          },
          {
            "t": "bold",
            "v": "เมื่อเลยเวลาโพสต์ตอนปิดเครื่อง"
          },
          {
            "t": "text",
            "v": " ว่าเปิดเครื่องครั้งถัดไปให้โปรแกรมทำอย่างไร"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/missed_post_settings.jpg",
          "w": 795,
          "h": 440,
          "alt": "การ์ดเมื่อเลยเวลาโพสต์ตอนปิดเครื่อง",
          "caption": "เลือกว่าจะให้โพสต์เลย ถามก่อน หรือข้ามรอบนั้น และระยะห่างเมื่อมีหลายงาน",
          "sizeMode": "full"
        }
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "bold",
              "v": "โพสต์ให้เลยทันที ไม่ต้องถาม (ค่าเริ่มต้น):"
            },
            {
              "t": "text",
              "v": " เปิดเครื่องแล้วโพสต์งานที่เลยเวลาให้เอง"
            }
          ],
          [
            {
              "t": "bold",
              "v": "ถามก่อน ถ้าไม่ตอบให้โพสต์เอง:"
            },
            {
              "t": "text",
              "v": " ขึ้นหน้าต่างให้กด "
            },
            {
              "t": "ui",
              "v": "โพสต์เลย",
              "o": true
            },
            {
              "t": "text",
              "v": " หรือ "
            },
            {
              "t": "ui",
              "v": "ข้ามรอบนี้",
              "o": false
            },
            {
              "t": "text",
              "v": " ถ้าไม่ได้กดภายในเวลาที่เลือก (5 นาทีถึง 2 ชั่วโมง นับเฉพาะตอนเปิดโปรแกรมอยู่) โปรแกรมจะโพสต์ให้เอง"
            }
          ],
          [
            {
              "t": "bold",
              "v": "ถามก่อน และรอจนกว่าจะเลือก:"
            },
            {
              "t": "text",
              "v": " งานที่เลยเวลาจะไม่ถูกโพสต์จนกว่าคุณจะกด ถ้าปิดหน้าต่างไปก่อน กดปุ่ม "
            },
            {
              "t": "ui",
              "v": "โพสต์เลย / ข้ามรอบนี้",
              "o": false
            },
            {
              "t": "text",
              "v": " ที่การ์ดงานในคิวได้ (การ์ดจะมีป้ายสีเหลือง "
            },
            {
              "t": "bold",
              "v": "เลยเวลาโพสต์ … ตอนปิดเครื่อง"
            },
            {
              "t": "text",
              "v": ")"
            }
          ],
          [
            {
              "t": "bold",
              "v": "ข้ามรอบนั้นให้เลย ไม่ต้องถาม:"
            },
            {
              "t": "text",
              "v": " งานที่ตั้งเวลาเองจะเลื่อนไปโพสต์เวลาเดิมของรอบถัดไป (เช่น พรุ่งนี้เวลาเดิม) งานในตารางโพสต์รายวันจะไปรอบว่างถัดไป"
            }
          ]
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/missed_posts_dialog.jpg",
          "w": 960,
          "h": 900,
          "alt": "หน้าต่างถามโพสต์เลยหรือข้ามรอบนี้",
          "caption": "โหมดถามก่อน: เลือกทีละงาน หรือกดโพสต์ทั้งหมดเลย / ข้ามทั้งหมด",
          "sizeMode": "full"
        }
      },
      {
        "kind": "box",
        "tone": "tip",
        "title": "ไม่โพสต์รัวหลายคลิปพร้อมกัน",
        "blocks": [
          {
            "kind": "p",
            "runs": [
              {
                "t": "text",
                "v": "ถ้ามีงานเลยเวลาหลายงาน งานแรกโพสต์ทันที งานถัดไปห่างกันงานละ "
              },
              {
                "t": "bold",
                "v": "15 นาที"
              },
              {
                "t": "text",
                "v": " (ตั้งเป็น 0 ถึง 60 นาทีได้ในช่อง "
              },
              {
                "t": "bold",
                "v": "ถ้าเลยเวลาหลายงาน ให้โพสต์ห่างกันงานละ"
              },
              {
                "t": "text",
                "v": ") ช่วยลดโอกาสที่บัญชีหรือเพจจะโดนจำกัด ส่วนการปิดเครื่องสั้น ๆ ไม่ถึง 10 นาที หรือคอมเปิดอยู่แต่คิวยังทำคลิปอื่นไม่เสร็จ โปรแกรมโพสต์ตามปกติ ไม่นับว่าเลยเวลา"
              }
            ]
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "สวิตช์ “ตรวจคลิปก่อนโพสต์”"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/review_before_post.jpg",
          "w": 795,
          "h": 378,
          "alt": "สวิตช์ตรวจคลิปก่อนโพสต์",
          "caption": "เปิดหรือปิดโหมดตรวจคลิปก่อนโพสต์ได้ในหน้า โพสต์ → ปฏิทินและรอบโพสต์",
          "sizeMode": "full"
        }
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "bold",
              "v": "ค่าเริ่มต้น (ปิดอยู่):"
            },
            {
              "t": "text",
              "v": " เมื่อ AI สร้างคลิปเสร็จ ระบบจะโพสต์อัตโนมัติทันที (หรือเข้ารอบถัดไปของตารางโพสต์รายวัน)"
            }
          ],
          [
            {
              "t": "bold",
              "v": "เมื่อติ๊กเปิด "
            },
            {
              "t": "ui",
              "v": "ตรวจก่อนโพสต์",
              "o": true
            },
            {
              "t": "bold",
              "v": ":"
            },
            {
              "t": "text",
              "v": " งานที่สร้างใหม่ทุกชิ้นจะหยุดรอที่ "
            },
            {
              "t": "path",
              "v": "คิวงาน → รอคุณตรวจ"
            },
            {
              "t": "text",
              "v": " เพื่อให้คุณเปิดดูเทียบกับรูปสินค้าจริง (บทที่ 7) ก่อนกดอนุมัติ"
            }
          ],
          [
            {
              "t": "text",
              "v": "การเปลี่ยนสวิตช์นี้มีผลกับ "
            },
            {
              "t": "bold",
              "v": "งานที่สร้างใหม่เท่านั้น"
            },
            {
              "t": "text",
              "v": " ไม่กระทบงานที่อยู่ในคิวเดิม"
            }
          ]
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "ช่องทางโพสต์"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/publishing.jpg",
          "w": 1100,
          "h": 436,
          "alt": "ช่องทางโพสต์",
          "caption": "การ์ดช่องทางโพสต์ทั้งหมด พร้อมปุ่มลัดไปดูคิวและตั้งค่าของแต่ละช่องทาง",
          "sizeMode": "full"
        }
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "แท็บ "
          },
          {
            "t": "path",
            "v": "โพสต์ → ช่องทาง"
          },
          {
            "t": "text",
            "v": " แสดงการ์ดแยกทุกช่องทาง (Facebook เพจ · Facebook ส่วนตัว · "
          },
          {
            "t": "bold",
            "v": "Facebook กลุ่ม"
          },
          {
            "t": "text",
            "v": " · TikTok · Shopee Video · YouTube Shorts · Instagram Reels · Threads) พร้อมปุ่มลัดดูคิวและตั้งค่าบัญชีตรงจุด รวมถึงส่วน "
          },
          {
            "t": "bold",
            "v": "กลุ่มงานและลำดับโพสต์"
          },
          {
            "t": "text",
            "v": " ด้านล่างสำหรับจัดลำดับโพสต์ต่อเนื่อง ระบบคุมโควตาต่อวันและเว้นระยะระหว่างโพสต์ (Cooldown) ให้เพจปลอดภัย"
          }
        ]
      },
      {
        "kind": "box",
        "tone": "tip",
        "title": "โพสต์กลุ่ม Facebook (ไม่จำกัดกลุ่ม · สลับโปรไฟล์/เพจได้)",
        "blocks": [
          {
            "kind": "p",
            "runs": [
              {
                "t": "text",
                "v": "สามารถสแกนรายชื่อกลุ่ม Facebook ที่เป็นสมาชิก, จัดเป็น "
              },
              {
                "t": "bold",
                "v": "ชุดกลุ่ม"
              },
              {
                "t": "text",
                "v": " ไว้เลือกยิงซ้ำ, เลือกว่าจะโพสต์ในนาม "
              },
              {
                "t": "bold",
                "v": "โปรไฟล์ส่วนตัว"
              },
              {
                "t": "text",
                "v": " หรือ "
              },
              {
                "t": "bold",
                "v": "สลับเป็นเพจ"
              },
              {
                "t": "text",
                "v": " และโพสต์ได้ทั้ง "
              },
              {
                "t": "bold",
                "v": "รูปภาพและวิดีโอ"
              },
              {
                "t": "text",
                "v": " ตามประเภทงาน พร้อมดูพรีวิวจอสด (Live Browser Preview) ระหว่างสแกนและโพสต์ได้ทันที"
              }
            ]
          },
          {
            "kind": "p",
            "runs": [
              {
                "t": "text",
                "v": "กลุ่มที่สแกนเจอใหม่จะ "
              },
              {
                "t": "bold",
                "v": "ปิดไว้ก่อน"
              },
              {
                "t": "text",
                "v": " ค้นหาชื่อแล้วเปิดเฉพาะกลุ่มที่ต้องการโพสต์ เปิดหรือปิดทีละหลายกลุ่มได้"
              }
            ]
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "ป้าย AI ในแต่ละช่องทาง"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "เมื่อเปิดป้าย AI ระบบจะติดป้ายบอกว่าเป็นเนื้อหาที่สร้างด้วย AI ให้อัตโนมัติตามแบบของแต่ละแพลตฟอร์ม"
          }
        ]
      },
      {
        "kind": "table",
        "headers": [
          "ช่องทาง",
          "ป้ายที่ติด",
          "ลิงก์ Affiliate"
        ],
        "rows": [
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "Facebook Page / Profile (คลิป)"
                }
              ]
            },
            {
              "tone": "ok",
              "runs": [
                {
                  "t": "text",
                  "v": "Made with AI"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "วางใน "
                },
                {
                  "t": "bold",
                  "v": "คอมเมนต์แรก"
                },
                {
                  "t": "text",
                  "v": " ให้อัตโนมัติ"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "Facebook Page (โพสต์รูป)"
                }
              ]
            },
            {
              "tone": "ok",
              "runs": [
                {
                  "t": "text",
                  "v": "สร้างโดย AI (AI info)"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "วางในคอมเมนต์แรก"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "Facebook Groups (คลิป + รูป)"
                }
              ]
            },
            {
              "tone": "ok",
              "runs": [
                {
                  "t": "text",
                  "v": "รองรับทั้งคลิปและรูป (สลับโปรไฟล์/เพจได้)"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "วางในแคปชันหรือคอมเมนต์แรก"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "Instagram Reels"
                }
              ]
            },
            {
              "tone": "ok",
              "runs": [
                {
                  "t": "text",
                  "v": "AI-generated / Made with AI"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "วางในคอมเมนต์แรก"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "Threads"
                }
              ]
            },
            {
              "tone": "ok",
              "runs": [
                {
                  "t": "text",
                  "v": "Made with AI"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "วางในคอมเมนต์แรก"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "TikTok Studio"
                }
              ]
            },
            {
              "tone": "ok",
              "runs": [
                {
                  "t": "text",
                  "v": "AI-generated content"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ปักตะกร้า TikTok Shop (ถ้าใส่สินค้าไว้)"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "YouTube Shorts"
                }
              ]
            },
            {
              "tone": "ok",
              "runs": [
                {
                  "t": "text",
                  "v": "เนื้อหาสังเคราะห์ (Altered or synthetic)"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "อยู่ในคำอธิบายคลิป"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "Shopee Video"
                }
              ]
            },
            {
              "tone": "muted",
              "runs": [
                {
                  "t": "text",
                  "v": "ไม่มีระบบป้าย"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ผูกสินค้าตอนส่งคลิปผ่านมือถือ"
                }
              ]
            }
          ]
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/ai_note.jpg",
          "w": 1016,
          "h": 246,
          "alt": "กล่องป้าย AI ในหน้าสร้างงาน",
          "caption": "กล่องป้าย AI ในขั้นที่ 3 ของการสร้างงาน",
          "sizeMode": "full"
        }
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ป้ายฝั่ง Meta (Facebook) เปิดหรือปิดได้ที่ "
          },
          {
            "t": "path",
            "v": "ตั้งค่า → การสร้างคลิป → ติดป้าย AI (Made with AI)"
          },
          {
            "t": "text",
            "v": " แนะนำให้เปิดไว้ตามนโยบายของแพลตฟอร์ม ถ้าต้องการเปลี่ยนเฉพาะงาน ให้เลือกในขั้นที่ 3 ของการสร้างงาน คลิปที่คุณอัปโหลดเอง (ใช้คลิปของฉัน) จะไม่ติดป้าย AI เป็นค่าเริ่มต้น"
          }
        ]
      },
      {
        "kind": "box",
        "tone": "note",
        "title": "ป้าย AI ของโพสต์รูปบน Facebook",
        "blocks": [
          {
            "kind": "p",
            "runs": [
              {
                "t": "text",
                "v": "หน้าโพสต์รูปของ Facebook ไม่มีสวิตช์ป้าย AI ให้กด (มีเฉพาะคลิป) ระบบจึงอัปโหลดสำเนารูปที่ "
              },
              {
                "t": "bold",
                "v": "ฝังข้อมูลว่าสร้างด้วย AI"
              },
              {
                "t": "text",
                "v": " ไว้ในไฟล์ Facebook จะแสดงป้าย “สร้างโดย AI” ที่หัวโพสต์ให้เอง รูปต้นฉบับในเครื่องไม่ถูกแก้ไข"
              }
            ]
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "TikTok Studio"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/tiktok.jpg",
          "w": 1100,
          "h": 887,
          "alt": "TikTok Studio",
          "caption": "โพสต์ → TikTok Studio: ดูคลิป แก้แคปชัน เลือกความเป็นส่วนตัว ตั้งเวลา แล้วโพสต์",
          "sizeMode": "full"
        }
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "เลือก "
          },
          {
            "t": "bold",
            "v": "ความเป็นส่วนตัว"
          },
          {
            "t": "text",
            "v": " ได้ 3 แบบ: "
          },
          {
            "t": "bold",
            "v": "Everyone (สาธารณะ)"
          },
          {
            "t": "text",
            "v": ", "
          },
          {
            "t": "bold",
            "v": "Friends (เพื่อน)"
          },
          {
            "t": "text",
            "v": " และ "
          },
          {
            "t": "bold",
            "v": "Only you (ส่วนตัว)"
          },
          {
            "t": "text",
            "v": " ตั้งค่าเริ่มต้นของทุกคลิปได้ใน "
          },
          {
            "t": "ui",
            "v": "เพิ่มเติม ▾",
            "o": false
          },
          {
            "t": "text",
            "v": " แล้วกด "
          },
          {
            "t": "ui",
            "v": "บันทึกค่าเริ่มต้น",
            "o": false
          }
        ]
      },
      {
        "kind": "box",
        "tone": "tip",
        "title": "ใช้ Only you ทดสอบก่อนปล่อยจริง",
        "blocks": [
          {
            "kind": "p",
            "runs": [
              {
                "t": "text",
                "v": "คลิปจะขึ้นใน TikTok แบบ “เฉพาะฉัน” คนอื่นมองไม่เห็น เหมาะกับการเช็กคลิปและตะกร้าก่อน เมื่อพอใจแล้วค่อยเปลี่ยนเป็น Everyone ในแอป TikTok หรือเปลี่ยนค่าเริ่มต้นกลับเป็น Everyone สำหรับงานถัดไป TikTok ยังโพสต์ทันทีหรือตั้งเวลาล่วงหน้าได้ 20 นาทีถึง 10 วัน"
              }
            ]
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "มือถือสำหรับโพสต์ (Shopee Video)"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/devices.jpg",
          "w": 1100,
          "h": 736,
          "alt": "มือถือสำหรับโพสต์",
          "caption": "",
          "sizeMode": "mid"
        }
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "Shopee Video โพสต์ผ่านมือถือ Android ที่ต่อกับคอมพิวเตอร์ ไปที่ "
          },
          {
            "t": "path",
            "v": "โพสต์ → มือถือ"
          },
          {
            "t": "text",
            "v": " ด้านบนบอก 3 ขั้น และเลือกวิธีเชื่อมต่อแค่ 1 วิธี"
          }
        ]
      },
      {
        "kind": "list",
        "ordered": true,
        "steps": true,
        "items": [
          [
            {
              "t": "bold",
              "v": "เชื่อมต่อมือถือ"
            },
            {
              "t": "text",
              "v": " เลือก "
            },
            {
              "t": "ui",
              "v": "สาย USB (แนะนำ ง่ายที่สุด)",
              "o": true
            },
            {
              "t": "text",
              "v": " แล้วเสียบสาย หรือเลือก "
            },
            {
              "t": "ui",
              "v": "Wi-Fi ไร้สาย",
              "o": false
            },
            {
              "t": "text",
              "v": " ถ้าไม่อยากใช้สาย กด "
            },
            {
              "t": "ui",
              "v": "ดูขั้นตอน USB",
              "o": false
            },
            {
              "t": "text",
              "v": " เพื่อดูวิธีทำทีละขั้น"
            }
          ],
          [
            {
              "t": "bold",
              "v": "กดอนุญาต + เปิด Shopee"
            },
            {
              "t": "text",
              "v": " กด “อนุญาต” บนมือถือ และล็อกอินแอป Shopee ไว้"
            }
          ],
          [
            {
              "t": "bold",
              "v": "พร้อมโพสต์อัตโนมัติ"
            },
            {
              "t": "text",
              "v": " เมื่อขึ้นชื่อมือถือแล้ว ใช้โพสต์ได้เลย ถ้าไม่ขึ้น กด "
            },
            {
              "t": "ui",
              "v": "ตรวจมือถืออีกครั้ง",
              "o": false
            }
          ]
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "อยากเห็นหน้าจอมือถือบนคอม กด "
          },
          {
            "t": "ui",
            "v": "เริ่มดูจอ",
            "o": true
          },
          {
            "t": "text",
            "v": " หรือ "
          },
          {
            "t": "ui",
            "v": "ดูจอทุกเครื่อง",
            "o": false
          },
          {
            "t": "text",
            "v": " (ดูอย่างเดียว) ถ้ามีมือถือหลายเครื่อง เปิด "
          },
          {
            "t": "bold",
            "v": "ตัวเลือกเพิ่มเติม"
          },
          {
            "t": "text",
            "v": " เพื่อให้ช่วยกันโพสต์พร้อมกัน"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "เมื่อเชื่อมแล้ว กดปุ่ม "
          },
          {
            "t": "ui",
            "v": "ดูจอ",
            "o": false
          },
          {
            "t": "text",
            "v": " หรือ "
          },
          {
            "t": "ui",
            "v": "ตั้งเป็นเครื่องหลัก",
            "o": false
          },
          {
            "t": "text",
            "v": " ที่การ์ดมือถือได้เลย และกดปุ่ม "
          },
          {
            "t": "ui",
            "v": "โพสต์ Shopee Video",
            "o": false
          },
          {
            "t": "text",
            "v": " บนการ์ดงานในคิวงานเพื่อส่งคลิปเข้ามือถือทันที หน้าต่างงานจะบอกว่ามือถือกำลังทำขั้นไหนอยู่"
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "คอมเมนต์: ตอบคนที่ขอพิกัดสินค้า"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "เมนู "
          },
          {
            "t": "path",
            "v": "คอมเมนต์"
          },
          {
            "t": "text",
            "v": " อ่านคอมเมนต์จาก Facebook Page Reels, Instagram Reels และ YouTube Shorts แล้วให้ AI ร่างคำตอบพร้อมลิงก์สินค้า เรื่องร้องเรียนหรือขอคืนเงินจะส่งให้คนตรวจเสมอ"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/comments.jpg",
          "w": 1100,
          "h": 887,
          "alt": "หน้าคอมเมนต์",
          "caption": "คอมเมนต์และคำตอบที่ AI ร่างไว้ แก้ได้ก่อนส่ง (ชื่อและข้อความในภาพเป็นตัวอย่าง)",
          "sizeMode": "full"
        }
      },
      {
        "kind": "list",
        "ordered": true,
        "steps": true,
        "items": [
          [
            {
              "t": "text",
              "v": "กด "
            },
            {
              "t": "ui",
              "v": "สแกนคอมเมนต์ใหม่",
              "o": false
            },
            {
              "t": "text",
              "v": " เพื่อดึงคอมเมนต์มาดูก่อน หรือ "
            },
            {
              "t": "ui",
              "v": "สแกน + ส่งตอบคำขอพิกัด",
              "o": true
            },
            {
              "t": "text",
              "v": " เพื่อให้ตอบคำขอพิกัดให้เลย"
            }
          ],
          [
            {
              "t": "text",
              "v": "อ่านคำตอบที่ร่างไว้ แก้ได้ แล้วกด "
            },
            {
              "t": "ui",
              "v": "ส่งคำตอบ",
              "o": true
            },
            {
              "t": "text",
              "v": " หรือกด "
            },
            {
              "t": "ui",
              "v": "ให้ AI ร่างใหม่",
              "o": false
            },
            {
              "t": "text",
              "v": " / "
            },
            {
              "t": "ui",
              "v": "ข้าม",
              "o": false
            }
          ],
          [
            {
              "t": "text",
              "v": "ถ้ามีข้อความที่ใช้ประจำ ใส่ในกล่อง "
            },
            {
              "t": "bold",
              "v": "ข้อความตอบกลับ"
            },
            {
              "t": "text",
              "v": " แล้วกด "
            },
            {
              "t": "ui",
              "v": "บันทึกเทมเพลตตอบกลับ",
              "o": false
            }
          ]
        ]
      }
    ]
  },
  {
    "id": "update",
    "no": "09",
    "title": "อัปเดตและสำรองข้อมูล",
    "summary": "อัปเดตจากในโปรแกรม ข้อมูลเดิมอยู่ครบ",
    "blocks": [
      {
        "kind": "figure",
        "img": {
          "src": "/manual/update.jpg",
          "w": 1100,
          "h": 439,
          "alt": "สำรองข้อมูลและอัปเดตระบบ",
          "caption": "ตั้งค่า → สำรองและอัปเดต",
          "sizeMode": "full"
        }
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "อัปเดตโปรแกรม"
          }
        ]
      },
      {
        "kind": "list",
        "ordered": true,
        "steps": true,
        "items": [
          [
            {
              "t": "text",
              "v": "เมื่อมีเวอร์ชันใหม่ โปรแกรมจะแจ้ง "
            },
            {
              "t": "bold",
              "v": "“มีเวอร์ชันใหม่ของ ZenFlowAI”"
            },
            {
              "t": "text",
              "v": " หรือไปที่ "
            },
            {
              "t": "path",
              "v": "ตั้งค่า → สำรองและอัปเดต"
            },
            {
              "t": "text",
              "v": " แล้วกด "
            },
            {
              "t": "ui",
              "v": "ตรวจหาอัปเดต",
              "o": false
            },
            {
              "t": "text",
              "v": " เองก็ได้"
            }
          ],
          [
            {
              "t": "text",
              "v": "กดดาวน์โหลด ระบบจะดาวน์โหลดตัวติดตั้งและตรวจทั้ง "
            },
            {
              "t": "bold",
              "v": "ลายเซ็นดิจิทัลของข้อมูลอัปเดต"
            },
            {
              "t": "text",
              "v": " และความถูกต้องของไฟล์ (SHA-256) ให้อัตโนมัติ ถ้าไม่ผ่าน จะไม่ติดตั้ง"
            }
          ],
          [
            {
              "t": "bold",
              "v": "รอให้ไม่มีงานกำลังสร้างคลิป"
            },
            {
              "t": "text",
              "v": " แล้วกดติดตั้ง โปรแกรมจะปิดตัวเอง (รวมเบราว์เซอร์อัตโนมัติและตัวเชื่อมมือถือที่เปิดค้าง) แล้วติดตั้งทับเวอร์ชันเดิม จากนั้นเปิดโปรแกรมใหม่"
            }
          ]
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "อัปเดตบังคับ"
          }
        ]
      },
      {
        "kind": "grid",
        "variant": "side",
        "cols": [
          [
            {
              "kind": "figure",
              "img": {
                "src": "/manual/forced_update.jpg",
                "w": 870,
                "h": 720,
                "alt": "ต้องอัปเดต ZenFlowAI ก่อนใช้งานต่อ",
                "caption": "หน้าต่างอัปเดตบังคับ (ตัวอย่าง)",
                "sizeMode": "full"
              }
            }
          ],
          [
            {
              "kind": "p",
              "runs": [
                {
                  "t": "text",
                  "v": "บางครั้งเวอร์ชันเก่าใช้งานต่อไม่ได้ เช่น เว็บไซต์ปลายทางเปลี่ยน ถ้าเวอร์ชันที่ใช้อยู่เก่าเกินไป จะขึ้นหน้าต่าง "
                },
                {
                  "t": "bold",
                  "v": "“ต้องอัปเดต ZenFlowAI ก่อนใช้งานต่อ”"
                },
                {
                  "t": "text",
                  "v": " ที่ปิดหรือเลื่อนไม่ได้"
                }
              ]
            },
            {
              "kind": "list",
              "ordered": false,
              "steps": false,
              "items": [
                [
                  {
                    "t": "text",
                    "v": "กด "
                  },
                  {
                    "t": "ui",
                    "v": "อัปเดตตอนนี้",
                    "o": true
                  },
                  {
                    "t": "text",
                    "v": " เพื่อดาวน์โหลดและติดตั้ง"
                  }
                ],
                [
                  {
                    "t": "text",
                    "v": "ก่อนอัปเดต จะ "
                  },
                  {
                    "t": "bold",
                    "v": "สร้างงานใหม่ไม่ได้"
                  },
                  {
                    "t": "text",
                    "v": " แต่งานที่กำลังทำอยู่จะทำต่อจนเสร็จ"
                  }
                ]
              ]
            }
          ]
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ถ้าได้รับไฟล์ติดตั้งจากผู้ขายโดยตรง ให้ปิดโปรแกรมแล้วดับเบิลคลิกไฟล์ใหม่เพื่อติดตั้งทับได้เลย งาน บัญชี คีย์ และ License เดิมอยู่ครบ"
          }
        ]
      },
      {
        "kind": "box",
        "tone": "warn",
        "title": "หมายเหตุสำหรับผู้ใช้เวอร์ชัน v1.7.25 หรือเก่ากว่า",
        "blocks": [
          {
            "kind": "p",
            "runs": [
              {
                "t": "text",
                "v": "หากใช้เวอร์ชัน v1.7.25 หรือเก่ากว่าแล้วกดอัปเดตในโปรแกรมแต่ตัวติดตั้งไม่เปิดทำงาน ให้ทักทีมงานทาง LINE "
              },
              {
                "t": "bold",
                "v": "@845lmspf"
              },
              {
                "t": "text",
                "v": " เพื่อรับลิงก์ไฟล์ติดตั้งเวอร์ชันล่าสุดมาติดตั้งทับโดยตรง ข้อมูลเดิม คีย์ และบัญชีทั้งหมดจะอยู่ครบ"
              }
            ]
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "สำรองและกู้คืนข้อมูล"
          }
        ]
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "ui",
              "v": "+ สำรองตอนนี้",
              "o": true
            },
            {
              "t": "text",
              "v": " เก็บจุดย้อนกลับไว้ในเครื่อง ระบบทำให้เองก่อนอัปเดตทุกครั้ง และเก็บไว้ 5 จุดล่าสุด"
            }
          ],
          [
            {
              "t": "ui",
              "v": "ดาวน์โหลดไฟล์สำรอง (.db)",
              "o": false
            },
            {
              "t": "text",
              "v": " เก็บงาน บัญชี และการตั้งค่าทั้งหมดเป็นไฟล์เดียว ควรทำเป็นระยะ และก่อนล้างข้อมูลทุกครั้ง"
            }
          ],
          [
            {
              "t": "ui",
              "v": "กู้คืนฐานข้อมูล (.db)",
              "o": false
            },
            {
              "t": "text",
              "v": " นำไฟล์สำรองกลับมา ระหว่างกู้คืน ระบบจะพักคิวงานชั่วคราวเพื่อความปลอดภัย ถ้าไฟล์มาจากเครื่องอื่น คีย์ AI หรือ Token ของเพจ Facebook บางตัวอาจใช้ต่อไม่ได้ ระบบจะขึ้นรายชื่อให้ ใส่คีย์ใหม่ที่หน้าตั้งค่า และเชื่อมเพจใหม่ที่ "
            },
            {
              "t": "path",
              "v": "บัญชี"
            }
          ]
        ]
      },
      {
        "kind": "box",
        "tone": "warn",
        "title": "เก็บไฟล์สำรองให้ปลอดภัย",
        "blocks": [
          {
            "kind": "p",
            "runs": [
              {
                "t": "text",
                "v": "ไฟล์ .db มี API Key และ Page Access Token อยู่ภายใน อย่าส่งให้ผู้อื่น และตรวจให้แน่ใจว่าไม่มีงานกำลังสร้างคลิปก่อนกู้คืน"
              }
            ]
          }
        ]
      },
      {
        "kind": "box",
        "tone": "note",
        "title": "ย้ายไปใช้เครื่องใหม่",
        "blocks": [
          {
            "kind": "p",
            "runs": [
              {
                "t": "text",
                "v": "ดาวน์โหลดไฟล์สำรองจากเครื่องเก่า กด "
              },
              {
                "t": "ui",
                "v": "ถอด License / ย้ายเครื่อง",
                "o": false
              },
              {
                "t": "text",
                "v": " ที่เครื่องเก่า (บทที่ 2) ติดตั้งโปรแกรมและใส่คีย์เดิมที่เครื่องใหม่ แล้วกู้คืนไฟล์สำรอง จากนั้นใส่คีย์ AI และเชื่อมเพจที่ระบบแจ้งใหม่อีกครั้ง"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "help",
    "no": "10",
    "title": "ตรวจเครื่องและขอความช่วยเหลือ",
    "summary": "สร้างคลิปหรือโพสต์ไม่ได้ ให้ตรวจเครื่องก่อน ถ้ายังไม่หายส่งไฟล์ข้อมูลให้ทีมงาน",
    "blocks": [
      {
        "kind": "figure",
        "img": {
          "src": "/manual/help.jpg",
          "w": 1100,
          "h": 983,
          "alt": "ตรวจเครื่องและช่วยเหลือ",
          "caption": "ช่วยเหลือ → ตรวจเครื่องและแจ้งปัญหา: ตรวจ 6 รายการทางซ้าย ส่งข้อมูลให้ทีมงานทางขวา",
          "sizeMode": "full"
        }
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "1. ตรวจเครื่อง (6 รายการ)"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ไปที่เมนู "
          },
          {
            "t": "path",
            "v": "ช่วยเหลือ"
          },
          {
            "t": "text",
            "v": " กด "
          },
          {
            "t": "ui",
            "v": "ตรวจเครื่องตอนนี้",
            "o": true
          },
          {
            "t": "text",
            "v": " หรือ "
          },
          {
            "t": "ui",
            "v": "ตรวจอีกครั้ง",
            "o": true
          },
          {
            "t": "text",
            "v": " (ใช้เวลาประมาณ 10 ถึง 20 วินาที) นอกจากนี้ยังมีปุ่ม "
          },
          {
            "t": "ui",
            "v": "เปิดตัวช่วยตั้งค่าเริ่มต้น",
            "o": false
          },
          {
            "t": "text",
            "v": " ด้านบนสำหรับเปิดหน้าต่างช่วยตั้งค่า 4 ขั้นขึ้นมาตรวจความพร้อมซ้ำได้ตลอดเวลา"
          }
        ]
      },
      {
        "kind": "table",
        "headers": [
          "รายการ",
          "ตรวจอะไร"
        ],
        "rows": [
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "เบราว์เซอร์สำหรับระบบอัตโนมัติ"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "เปิด Chrome / Edge แบบอัตโนมัติได้จริงไหม ถ้าไม่ได้ จะมีปุ่มให้ติดตั้งเบราว์เซอร์สำรอง"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ตัวรวมคลิป (FFmpeg)"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "พร้อมรวมคลิปและตัดต่อวิดีโอหรือไม่"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "เชื่อมต่อมือถือ (ADB)"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ใช้เฉพาะโพสต์ Shopee Video ผ่านมือถือ ถ้าไม่ได้ใช้มือถือ ขึ้น “ควรตรวจ” ก็ใช้งานอย่างอื่นได้ตามปกติ"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "พื้นที่ว่างฮาร์ดดิสก์"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "พื้นที่ว่างในดิสก์เหลือพอสำหรับผลิตและเก็บคลิปหรือไม่"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "การเชื่อมต่ออินเทอร์เน็ต"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "เชื่อมต่อบริการ AI และ License Server ได้ปกติหรือไม่"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "โฟลเดอร์เก็บผลงาน"
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "อ่านและเขียนไฟล์ในโฟลเดอร์เก็บงานได้ปกติหรือไม่"
                }
              ]
            }
          ]
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ป้าย "
          },
          {
            "t": "ui",
            "v": "ปกติ",
            "o": false
          },
          {
            "t": "text",
            "v": " สีเขียวคือผ่าน ป้าย "
          },
          {
            "t": "ui",
            "v": "ควรตรวจ",
            "o": true
          },
          {
            "t": "text",
            "v": " จะมีคำอธิบายวิธีแก้และปุ่มพาไปหน้าที่เกี่ยวข้อง"
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "2. ส่งข้อมูลให้ทีมงานใน 1 คลิก"
          }
        ]
      },
      {
        "kind": "grid",
        "variant": "side",
        "cols": [
          [
            {
              "kind": "figure",
              "img": {
                "src": "/manual/support_sent.jpg",
                "w": 589,
                "h": 1100,
                "alt": "ส่งข้อมูลให้ทีมงานพร้อมเลขเคส",
                "caption": "กด “ส่งข้อมูลให้ทีมงาน” ทีมงานได้รับแจ้งทันที พร้อมเลขเคสไว้อ้างอิง",
                "sizeMode": "narrow"
              }
            }
          ],
          [
            {
              "kind": "list",
              "ordered": true,
              "steps": true,
              "items": [
                [
                  {
                    "t": "text",
                    "v": "พิมพ์เล่าอาการสั้น ๆ ในช่อง "
                  },
                  {
                    "t": "bold",
                    "v": "1. อาการที่พบ"
                  },
                  {
                    "t": "text",
                    "v": " (จำเป็น) หรือกดปุ่มอาการลัดด้านบน และใส่ "
                  },
                  {
                    "t": "bold",
                    "v": "2. ช่องทางติดต่อกลับ (ไม่บังคับ)"
                  },
                  {
                    "t": "text",
                    "v": " เช่น LINE ID หรือเบอร์โทร (โปรแกรมจำไว้ใช้ครั้งหน้า)"
                  }
                ],
                [
                  {
                    "t": "text",
                    "v": "หากต้องการแนบภาพหรือคลิปให้ทีมงานดูชัดขึ้น กด "
                  },
                  {
                    "t": "ui",
                    "v": "+ เลือกรูปหรือวิดีโอ",
                    "o": false
                  },
                  {
                    "t": "text",
                    "v": " ในช่อง "
                  },
                  {
                    "t": "bold",
                    "v": "3. แนบรูปหน้าจอ / วิดีโออาการปัญหา"
                  },
                  {
                    "t": "text",
                    "v": " (สูงสุด 5 ไฟล์ วิดีโอใหญ่ย่อให้อัตโนมัติ · ลากวางหรือกด "
                  },
                  {
                    "t": "ui",
                    "v": "Ctrl+V",
                    "o": false
                  },
                  {
                    "t": "text",
                    "v": " วางภาพได้ทันที)"
                  }
                ],
                [
                  {
                    "t": "text",
                    "v": "กดปุ่มสีส้ม "
                  },
                  {
                    "t": "ui",
                    "v": "ส่งข้อมูลให้ทีมงาน",
                    "o": true
                  },
                  {
                    "t": "text",
                    "v": " โปรแกรมจะรวมเวอร์ชัน ผลตรวจเครื่อง สถานะบัญชี งานที่มีปัญหา บันทึกการทำงานล่าสุด ภาพหน้าจอตอนล้มเหลว และไฟล์ที่แนบ ส่งให้ทีมงานอัตโนมัติในคลิกเดียว"
                  }
                ],
                [
                  {
                    "t": "text",
                    "v": "เมื่อส่งสำเร็จ จะแสดงกรอบสีเขียว "
                  },
                  {
                    "t": "bold",
                    "v": "เลขเคสของคุณ"
                  },
                  {
                    "t": "text",
                    "v": " ทีมงานได้รับแจ้งทันที "
                  },
                  {
                    "t": "bold",
                    "v": "ไม่ต้องส่งเลขเคสทาง LINE"
                  },
                  {
                    "t": "text",
                    "v": " ถ้าใส่ช่องทางติดต่อกลับไว้ ทีมงานจะติดต่อกลับทางนั้น เก็บเลขเคสไว้อ้างอิงได้ (กด "
                  },
                  {
                    "t": "ui",
                    "v": "คัดลอก",
                    "o": false
                  },
                  {
                    "t": "text",
                    "v": ")"
                  }
                ]
              ]
            },
            {
              "kind": "p",
              "runs": [
                {
                  "t": "text",
                  "v": "ถ้ากรอบสีเขียวบอกให้ "
                },
                {
                  "t": "bold",
                  "v": "แจ้งเลขนี้ทาง LINE"
                },
                {
                  "t": "text",
                  "v": " ให้ส่งเลขเคสทาง LINE "
                },
                {
                  "t": "bold",
                  "v": "@845lmspf"
                },
                {
                  "t": "text",
                  "v": " ตามที่บอก หากต้องการเก็บไฟล์ส่งเอง กดปุ่ม "
                },
                {
                  "t": "ui",
                  "v": "ดาวน์โหลด .zip ไว้ส่งเอง",
                  "o": false
                },
                {
                  "t": "text",
                  "v": " เพื่อบันทึกเป็นไฟล์ "
                },
                {
                  "t": "mono",
                  "v": ".zip"
                },
                {
                  "t": "text",
                  "v": " แนบส่งทาง LINE ได้เช่นกัน"
                }
              ]
            },
            {
              "kind": "box",
              "tone": "note",
              "title": "ไฟล์นี้ปลอดภัยที่จะส่ง",
              "blocks": [
                {
                  "kind": "p",
                  "runs": [
                    {
                      "t": "text",
                      "v": "ระบบตัดคีย์ API โทเคน คุกกี้ อีเมล และเบอร์โทรออกจากไฟล์ให้โดยอัตโนมัติก่อนอัปโหลดหรือดาวน์โหลด"
                    }
                  ]
                }
              ]
            }
          ]
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "3. คู่มือในโปรแกรม"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "แท็บ "
          },
          {
            "t": "path",
            "v": "ช่วยเหลือ → คู่มือ"
          },
          {
            "t": "text",
            "v": " มีคู่มือฉบับย่อ อ่านได้โดยไม่ต้องเปิดไฟล์ PDF ส่วนคู่มือ PDF ฉบับนี้เปิดได้จากเมนู Start → "
          },
          {
            "t": "bold",
            "v": "ZenFlowAI User Manual (TH)"
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "ดูสถานะเคสที่ส่งไว้"
          }
        ]
      },
      {
        "kind": "figure",
        "img": {
          "src": "/manual/support_cases.jpg",
          "w": 1100,
          "h": 563,
          "alt": "การ์ดเคสที่คุณส่งไว้",
          "caption": "การ์ด “เคสที่คุณส่งไว้” บอกสถานะของแต่ละเคส ถ้าแก้แล้วจะบอกเวอร์ชันและสาเหตุ",
          "sizeMode": "full"
        }
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "แท็บ "
          },
          {
            "t": "path",
            "v": "ช่วยเหลือ → เคสของฉัน"
          },
          {
            "t": "text",
            "v": " แสดงเคสที่ส่งจาก License นี้ เรียงจากใหม่ไปเก่า กด "
          },
          {
            "t": "ui",
            "v": "โหลดใหม่",
            "o": false
          },
          {
            "t": "text",
            "v": " เพื่อดูสถานะล่าสุด"
          }
        ]
      },
      {
        "kind": "table",
        "headers": [
          "ป้ายสถานะ",
          "ความหมาย"
        ],
        "rows": [
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "ui",
                  "v": "ได้รับเคสแล้ว",
                  "o": false
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ทีมงานได้รับไฟล์แล้ว กำลังรอตรวจ"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "ui",
                  "v": "กำลังตรวจสอบ",
                  "o": false
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ทีมงานกำลังหาสาเหตุ"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "ui",
                  "v": "ขอข้อมูลเพิ่ม",
                  "o": true
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ทีมงานต้องการข้อมูลเพิ่ม อ่านบรรทัด "
                },
                {
                  "t": "bold",
                  "v": "สิ่งที่ต้องทำ"
                },
                {
                  "t": "text",
                  "v": " แล้วส่งให้ทีมงาน"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "ui",
                  "v": "แก้แล้วในเวอร์ชัน X",
                  "o": false
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "แก้ปัญหาแล้ว พร้อมบอก "
                },
                {
                  "t": "bold",
                  "v": "สาเหตุ"
                },
                {
                  "t": "text",
                  "v": " สั้น ๆ ถ้าโปรแกรมในเครื่องยังเป็นเวอร์ชันเก่าจะมีปุ่ม "
                },
                {
                  "t": "ui",
                  "v": "อัปเดตโปรแกรม",
                  "o": true
                },
                {
                  "t": "text",
                  "v": " ถ้ายังไม่ปล่อยเวอร์ชันนั้นจะขึ้นว่า "
                },
                {
                  "t": "bold",
                  "v": "จะมาในเวอร์ชัน X"
                },
                {
                  "t": "text",
                  "v": " และถ้าเครื่องมีการแก้ไขแล้วจะบอกว่ามีแล้ว"
                }
              ]
            }
          ],
          [
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "ui",
                  "v": "ไม่ใช่ปัญหาของโปรแกรม",
                  "o": false
                }
              ]
            },
            {
              "tone": "normal",
              "runs": [
                {
                  "t": "text",
                  "v": "ตรวจแล้วเกิดจากบัญชีหรือการตั้งค่า อ่านสาเหตุและสิ่งที่ต้องทำในการ์ด"
                }
              ]
            }
          ]
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "เมื่อสถานะเคสเปลี่ยน (เช่นแก้แล้ว) โปรแกรมจะเด้งแจ้งเตือนมุมจอหนึ่งครั้งตอนเปิดโปรแกรม กด "
          },
          {
            "t": "ui",
            "v": "ดูรายละเอียด",
            "o": false
          },
          {
            "t": "text",
            "v": " เพื่อมาที่การ์ดนี้ เคสที่ส่งทาง LINE โดยตรงอาจไม่แสดงในการ์ดนี้"
          }
        ]
      },
      {
        "kind": "h3",
        "runs": [
          {
            "t": "text",
            "v": "ติดต่อทีมงานทาง LINE"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "เพิ่มเพื่อน LINE Official Account "
          },
          {
            "t": "bold",
            "v": "@845lmspf"
          },
          {
            "t": "text",
            "v": " ที่ "
          },
          {
            "t": "link",
            "v": "line.me/R/ti/p/@845lmspf",
            "href": "https://line.me/R/ti/p/@845lmspf"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "การ์ดงานที่ล้มเหลวในคิวงานก็มีปุ่ม "
          },
          {
            "t": "ui",
            "v": "ตรวจเครื่อง / ส่งข้อมูลให้ทีมงาน",
            "o": false
          },
          {
            "t": "text",
            "v": " พามาที่หน้านี้ได้ทันที"
          }
        ]
      }
    ]
  },
  {
    "id": "faq",
    "no": "11",
    "title": "แก้ปัญหาเบื้องต้น (FAQ)",
    "summary": "อาการที่พบบ่อยและวิธีแก้แบบเร็ว",
    "blocks": [
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "การ์ดขึ้น “เริ่มทำคลิป: 20:31” แต่อยากให้ทำตอนนี้"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "เวลานั้นคือเวลาที่โปรแกรมจะเริ่มทำคลิป ไม่ใช่เวลาโพสต์ กดปุ่ม "
          },
          {
            "t": "ui",
            "v": "เริ่มทันที",
            "o": false
          },
          {
            "t": "text",
            "v": " ข้างป้ายเวลาบนการ์ด หรือติ๊กหลายงานแล้วกด "
          },
          {
            "t": "ui",
            "v": "เริ่ม/โพสต์ทันที",
            "o": true
          },
          {
            "t": "text",
            "v": " ถ้าอยากโพสต์ตามเวลา ให้กด "
          },
          {
            "t": "ui",
            "v": "แก้ไข",
            "o": false
          },
          {
            "t": "text",
            "v": " แล้วใส่เวลาที่ช่อง "
          },
          {
            "t": "bold",
            "v": "เวลาโพสต์"
          },
          {
            "t": "text",
            "v": " แทน (บทที่ 7)"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "ปิดคอมไปแล้วเลยเวลาโพสต์ เปิดมาแล้วจะโพสต์ไหม"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "โพสต์ครับ ค่าเริ่มต้นคือเปิดเครื่องแล้วโพสต์ให้เลย ถ้ามีหลายงานจะทยอยห่างกันงานละ 15 นาที ถ้าอยากให้ถามก่อนหรือข้ามรอบนั้นไป ตั้งได้ที่ "
          },
          {
            "t": "path",
            "v": "โพสต์ → ปฏิทินและรอบโพสต์"
          },
          {
            "t": "text",
            "v": " การ์ด "
          },
          {
            "t": "bold",
            "v": "เมื่อเลยเวลาโพสต์ตอนปิดเครื่อง"
          },
          {
            "t": "text",
            "v": " (บทที่ 8)"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "อยากรู้ว่าสัปดาห์นี้โพสต์ไปกี่คลิป และงานไหนล้มเหลวเพราะอะไร"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "เปิด "
          },
          {
            "t": "path",
            "v": "ผลลัพธ์ → ผลการโพสต์"
          },
          {
            "t": "text",
            "v": " เลือก "
          },
          {
            "t": "ui",
            "v": "รายสัปดาห์",
            "o": false
          },
          {
            "t": "text",
            "v": " หน้านี้รวมสาเหตุที่ล้มเหลวพร้อมวิธีแก้ไว้ให้ (บทที่ 7)"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "ส่งเคสให้ทีมงานไปแล้ว อยากรู้ว่าแก้หรือยัง"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ไปที่ "
          },
          {
            "t": "path",
            "v": "ช่วยเหลือ → เคสของฉัน"
          },
          {
            "t": "text",
            "v": " ดูการ์ด "
          },
          {
            "t": "bold",
            "v": "เคสที่คุณส่งไว้"
          },
          {
            "t": "text",
            "v": " ถ้าขึ้น "
          },
          {
            "t": "bold",
            "v": "แก้แล้วในเวอร์ชัน X"
          },
          {
            "t": "text",
            "v": " ให้อัปเดตโปรแกรมเป็นเวอร์ชันนั้นแล้วลองทำงานเดิมอีกครั้ง (บทที่ 10)"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "เครดิต Google Flow หมด หรือระบบหยุดกลางคัน"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "หากบัญชี Google Flow ที่กำลังใช้อยู่เครดิตไม่พอ ระบบจะตรวจจับทันที (ไม่ต้องรอนาน 10 นาที) แจ้งเตือนและสลับไปบัญชีสำรองในพูลให้โดยอัตโนมัติ หากทุกบัญชีเครดิตหมด ไปที่ "
          },
          {
            "t": "path",
            "v": "บัญชี → Google Flow → จัดการบัญชี"
          },
          {
            "t": "text",
            "v": " กด "
          },
          {
            "t": "ui",
            "v": "อ่านเครดิต",
            "o": false
          },
          {
            "t": "text",
            "v": " เพื่อตรวจสอบ เพิ่มบัญชีสำรอง หรือกด "
          },
          {
            "t": "ui",
            "v": "รีเซ็ตพร้อมใช้",
            "o": false
          },
          {
            "t": "text",
            "v": " หลังเติมเครดิต แล้วกด "
          },
          {
            "t": "ui",
            "v": "ลองใหม่",
            "o": false
          },
          {
            "t": "text",
            "v": " หรือกด "
          },
          {
            "t": "ui",
            "v": "ลองใหม่ด้วย Meta AI",
            "o": true
          },
          {
            "t": "text",
            "v": " ที่การ์ดงานได้เลย"
          }
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ถ้าคลิป 15 วินาทีขึ้นเตือนเรื่องโมเดล ให้เปิด Google Flow → การตั้งค่า Agent → ค่าเริ่มต้นของวิดีโอ แล้วเลือก "
          },
          {
            "t": "bold",
            "v": "Omni 1.2 Flash"
          },
          {
            "t": "text",
            "v": " (Veo 3.1 ทำได้สูงสุด 8 วินาที และ Omni 1.1 สูงสุด 10 วินาที) ถ้าบัญชีไม่มี Omni 1.2 ให้ตั้งความยาวคลิป Google Flow เป็น "
          },
          {
            "t": "bold",
            "v": "10 วินาที"
          },
          {
            "t": "text",
            "v": " ซึ่ง Omni 1.1 ทำได้"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "งานขึ้นว่า Google Flow ส่งคลิปกลับมาไม่ทันเวลา"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "คลิปอาจทำเสร็จแล้วใน Google Flow ให้ "
          },
          {
            "t": "bold",
            "v": "เปิด Google Flow ดูก่อน"
          },
          {
            "t": "text",
            "v": " ถ้ามีคลิปแล้ว ดาวน์โหลดมาโพสต์ผ่าน "
          },
          {
            "t": "path",
            "v": "+ สร้างงานใหม่ → ใช้คลิปที่มีแล้ว"
          },
          {
            "t": "text",
            "v": " ได้เลย ถ้ากด "
          },
          {
            "t": "ui",
            "v": "ลองใหม่",
            "o": false
          },
          {
            "t": "text",
            "v": " ทันที ระบบจะสร้างคลิปใหม่และ "
          },
          {
            "t": "bold",
            "v": "เสียเครดิตอีกครั้ง"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "การ์ดบัญชี Google Flow ขึ้น “ยังไม่ได้ล็อกอิน” หรือ “หลุดจากระบบ”"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "โปรไฟล์นั้นไม่มีการล็อกอิน Google หรือการล็อกอินหมดอายุ (การ์ดบอกสถานะนี้ตรง ๆ) ไปที่ "
          },
          {
            "t": "path",
            "v": "บัญชี → Google Flow → จัดการบัญชี"
          },
          {
            "t": "text",
            "v": " กด "
          },
          {
            "t": "ui",
            "v": "เปิด Chrome ล็อกอิน",
            "o": true
          },
          {
            "t": "text",
            "v": " ที่บัญชีนั้น ล็อกอิน Google ให้เสร็จ แล้วกด "
          },
          {
            "t": "ui",
            "v": "อ่านเครดิต",
            "o": false
          },
          {
            "t": "text",
            "v": " อีกครั้ง ถ้าไม่ใช้บัญชีนั้นแล้วลบออกจากพูลได้"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "ขึ้นเตือน “ต้องล็อกอินใหม่” หรือ “ยังไม่ได้เชื่อมบัญชี”"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "การล็อกอินของ Google Flow, Facebook, Shopee หรือ TikTok Studio หมดอายุ หรือยังไม่ได้เพิ่มเพจ Facebook ไปที่ "
          },
          {
            "t": "path",
            "v": "บัญชี"
          },
          {
            "t": "text",
            "v": " แล้วกดปุ่มเข้าสู่ระบบของบริการนั้นอีกครั้ง หรือเพิ่มเพจที่ "
          },
          {
            "t": "bold",
            "v": "ตั้งค่า → เพจและกลุ่ม Facebook"
          },
          {
            "t": "text",
            "v": " (กด "
          },
          {
            "t": "ui",
            "v": "ยังไม่ได้ล็อกอิน? เข้าสู่ระบบ Facebook",
            "o": false
          },
          {
            "t": "text",
            "v": " แล้ว "
          },
          {
            "t": "ui",
            "v": "ค้นหาเพจของฉัน",
            "o": true
          },
          {
            "t": "text",
            "v": ") แถบเตือนจะหายไปเองเมื่อบัญชีพร้อม"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "สร้างคลิปเสร็จแล้ว แต่ยังไม่โพสต์ หรือโพสต์ไม่ครบทุกช่องทาง"
          }
        ],
        "faq": true
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "text",
              "v": "สวิตช์ช่องทางนั้นถูกปิดไว้ในขั้นที่ 3 ตอนสร้างงาน หรือใน "
            },
            {
              "t": "bold",
              "v": "ค่าเริ่มต้นช่องทางการโพสต์อัตโนมัติ"
            }
          ],
          [
            {
              "t": "text",
              "v": "งานถูกสร้างแบบ "
            },
            {
              "t": "bold",
              "v": "ตรวจและอนุมัติก่อนโพสต์"
            },
            {
              "t": "text",
              "v": " ให้เปิด "
            },
            {
              "t": "path",
              "v": "คิวงาน → รอคุณตรวจ"
            },
            {
              "t": "text",
              "v": " แล้วกด "
            },
            {
              "t": "ui",
              "v": "อนุมัติให้โพสต์",
              "o": true
            }
          ],
          [
            {
              "t": "text",
              "v": "อยู่นอกช่วงเวลาโพสต์ ครบโควตาต่อวัน หรือเพจกำลังรอ Cooldown ระบบจะโพสต์ให้เองเมื่อถึงเวลา"
            }
          ],
          [
            {
              "t": "text",
              "v": "Instagram / YouTube ยังไม่ได้เข้าสู่ระบบ หรือ Threads ยังกรอกข้อมูลไม่ครบ ดูที่มุมขวาของกล่อง"
            }
          ],
          [
            {
              "t": "text",
              "v": "ถ้าเลือกทำรูปโฆษณา แต่ช่องทางที่เปิดรับเฉพาะวิดีโอ (TikTok, IG Reels, YouTube Shorts, Threads) ระบบจะแจ้งให้ดาวน์โหลดรูปไปโพสต์เอง"
            }
          ]
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "การ์ดงานขึ้นว่า “ยังยืนยันไม่ได้ว่าคลิปขึ้นเพจ”"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ระบบกดโพสต์ Reels แล้ว แต่ยังไม่เห็นคลิปใหม่ในหน้า Reels ของเพจ (จะนับว่าโพสต์แล้วเมื่อเห็นคลิปบนเพจจริงเท่านั้น) ให้เปิดหน้าเพจเช็กก่อน บางครั้ง Facebook ขึ้นคลิปช้า ถ้าคลิปขึ้นแล้วไม่ต้องทำอะไร ถ้าไม่ขึ้นจึงกด "
          },
          {
            "t": "ui",
            "v": "ลองใหม่",
            "o": false
          },
          {
            "t": "text",
            "v": " ระบบจะไม่โพสต์ซ้ำให้เองเพื่อกันคลิปซ้ำ"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "ส่งคลิปเข้ามือถือไม่ได้ หรือปักลิงก์ Shopee / TikTok Shop ไม่ผ่าน"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ทำตามขั้นตอนเชื่อมต่อด้วยสาย USB ในบทที่ 8 ให้ครบ ส่วน TikTok Shop / Shopee ให้ตรวจว่าเพิ่มสินค้าไว้ใน Showcase ของ Creator Center แล้ว และพิมพ์ชื่อสินค้าให้ตรงหรือใส่ Product ID เป็นตัวเลขให้ชัดเจน"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "AI ไม่ตอบ หรือขึ้นว่าโควตาเต็ม"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "เปิด "
          },
          {
            "t": "path",
            "v": "ตั้งค่า → LLM และคีย์ AI"
          },
          {
            "t": "text",
            "v": " กด "
          },
          {
            "t": "ui",
            "v": "ทดสอบคีย์ทั้งหมด",
            "o": false
          },
          {
            "t": "text",
            "v": " ใส่คีย์เพิ่มคนละบรรทัดเพื่อให้ระบบสลับเอง และติ๊ก "
          },
          {
            "t": "bold",
            "v": "สลับไปตัวสำรองอัตโนมัติเมื่อ Error"
          },
          {
            "t": "text",
            "v": " ไว้"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "การ์ดงานบอกว่าใช้ Gemini แทน ChatGPT"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "หน้า ChatGPT เปิดไม่ขึ้นภายใน 60 วินาที (เน็ตช้าหรือ ChatGPT ตอบช้า) ระบบจึงทำรูปด้วย Gemini แทนเพื่อให้งานเดินต่อ ไม่ต้องทำอะไร ถ้าเกิดบ่อย ตรวจอินเทอร์เน็ตและการล็อกอิน ChatGPT ที่ "
          },
          {
            "t": "path",
            "v": "บัญชี"
          },
          {
            "t": "text",
            "v": " ถ้างานแบบวิดีโอ + รูปโฆษณาโพสต์คลิปไปแล้วแต่ทำรูปไม่สำเร็จ กด "
          },
          {
            "t": "ui",
            "v": "ลองใหม่",
            "o": false
          },
          {
            "t": "text",
            "v": " จะทำเฉพาะรูปโฆษณา คลิปที่โพสต์แล้วจะไม่ถูกโพสต์ซ้ำ"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "กด “อนุมัติให้โพสต์” แล้วเหมือนไม่มีอะไรเกิดขึ้น"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "อัปเดตเป็นเวอร์ชันล่าสุด แล้วดูกล่องแจ้งเตือนที่ขึ้นหลังกดอนุมัติ ส่วนใหญ่คือแก้แคปชันแล้วยังไม่ได้กด "
          },
          {
            "t": "ui",
            "v": "บันทึกแคปชัน",
            "o": false
          },
          {
            "t": "text",
            "v": " (บทที่ 7)"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "ซื้อคีย์แล้วแต่หาคีย์ไม่เจอ หรือต่ออายุแล้ววันยังไม่เพิ่ม"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "คีย์ใหม่อยู่บนหน้าเว็บหลังจ่ายเงิน และในอีเมลที่กรอกตอนจ่าย (ดูในจดหมายขยะด้วย) ถ้าต่ออายุคีย์เดิม กด "
          },
          {
            "t": "ui",
            "v": "ตรวจสอบการต่ออายุ",
            "o": true
          },
          {
            "t": "text",
            "v": " ในหน้าต่างซื้อ / ต่ออายุ หรือกด "
          },
          {
            "t": "ui",
            "v": "ซิงก์ License",
            "o": false
          },
          {
            "t": "text",
            "v": " จ่ายด้วย PromptPay อาจใช้เวลาสักครู่ ถ้ายังไม่เข้าให้ทัก LINE @845lmspf (บทที่ 2)"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "ขึ้นว่า “License Key นี้ผูกกับเครื่องอื่นแล้ว”"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "คีย์ 1 คีย์ใช้ได้ 1 เครื่อง ไปที่เครื่องเดิมแล้วกด "
          },
          {
            "t": "ui",
            "v": "ถอด License / ย้ายเครื่อง",
            "o": false
          },
          {
            "t": "text",
            "v": " จากนั้นใส่คีย์ที่เครื่องใหม่ (ย้ายเองได้ 2 ครั้งต่อ 30 วัน) ถ้าเครื่องเดิมใช้ไม่ได้แล้วหรือเกินสิทธิ์ ให้ส่งคีย์และ Device ID ของเครื่องใหม่ให้ทีมงานทาง LINE @845lmspf (บทที่ 2)"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "กด “ออกจากระบบ” แล้ว แต่เครื่องใหม่ยังขึ้นว่าคีย์ผูกกับเครื่องอื่น"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ออกจากระบบไม่ได้ปล่อยคีย์ คีย์ยังผูกกับเครื่องเดิม ให้เปิดโปรแกรมที่เครื่องเดิม ใส่คีย์ แล้วกด "
          },
          {
            "t": "ui",
            "v": "ถอด License / ย้ายเครื่อง",
            "o": false
          },
          {
            "t": "text",
            "v": " แทน"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "ขึ้นว่า “ต้องอัปเดต ZenFlowAI ก่อนใช้งานต่อ” แล้วสร้างงานไม่ได้"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "เวอร์ชันที่ใช้เก่าเกินไป กด "
          },
          {
            "t": "ui",
            "v": "อัปเดตตอนนี้",
            "o": true
          },
          {
            "t": "text",
            "v": " แล้วรอให้ติดตั้งเสร็จ (บทที่ 9) งานที่กำลังทำอยู่จะทำต่อจนเสร็จก่อน"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "Meta AI ขึ้นว่า “Video generation is not available”"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "แปลว่าบัญชี Meta AI นั้นยังไม่มีสิทธิ์สร้างวิดีโอจาก Meta ระบบเห็นข้อความนี้แล้วหยุดทันที (ไม่รอ 5 นาที และไม่ขึ้นผิดว่าโควตาเต็ม/ให้รอ 24 ชม.) พร้อมจัดการให้ดังนี้"
          }
        ]
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "text",
              "v": "ถ้ามีบัญชี Meta AI อื่นในหน้าบัญชี ระบบ"
            },
            {
              "t": "bold",
              "v": "สลับไปบัญชีถัดไปให้เอง"
            }
          ],
          [
            {
              "t": "text",
              "v": "ถ้าครบทุกบัญชีแล้ว และงานตั้งเอนจินเป็นอัตโนมัติ ระบบ"
            },
            {
              "t": "bold",
              "v": "สลับไปทำบน Google Flow"
            },
            {
              "t": "text",
              "v": " (หาก Google Flow สร้างไม่สำเร็จซ้ำ ระบบก็สลับไปบัญชี Flow สำรองให้เอง)"
            }
          ],
          [
            {
              "t": "text",
              "v": "ถ้างานนั้นเลือกใช้ Meta AI เอง ระบบจะหยุดและแจ้งตรงๆ ว่าบัญชียังไม่มีสิทธิ์สร้างวิดีโอ กด "
            },
            {
              "t": "ui",
              "v": "ลองใหม่ด้วย Google Flow",
              "o": false
            },
            {
              "t": "text",
              "v": " หรือเพิ่มบัญชี Meta AI ที่มีสิทธิ์ในหน้าบัญชี"
            }
          ]
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "Meta AI ไม่ยอมใช้รูปพรีเซนเตอร์ หรือได้คลิปที่ไม่มีคน"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "บางครั้ง Meta AI ไม่ยอมสร้างคลิปจากรูปพรีเซนเตอร์ เพราะมองว่าเป็นภาพของคนจริง อาการนี้เกิดเป็นบางครั้ง ไม่ได้เกิดทุกงาน ระบบจัดการให้เองดังนี้"
          }
        ]
      },
      {
        "kind": "list",
        "ordered": false,
        "steps": false,
        "items": [
          [
            {
              "t": "bold",
              "v": "รอบแรกที่ถูกปฏิเสธ"
            },
            {
              "t": "text",
              "v": " ระบบเปิดแชตใหม่ แล้วส่งรูปพรีเซนเตอร์ไปอีกครั้ง ส่วนใหญ่ Meta AI จะยอมในรอบนี้ และได้คลิปที่มีพรีเซนเตอร์ตามปกติ"
            }
          ],
          [
            {
              "t": "bold",
              "v": "ถ้ายังถูกปฏิเสธอีก"
            },
            {
              "t": "text",
              "v": " ระบบทำ"
            },
            {
              "t": "bold",
              "v": "คลิปโชว์สินค้าอย่างเดียว"
            },
            {
              "t": "text",
              "v": "ให้แทน (มีแค่มือถือสินค้า หรือสินค้าวางบนฉาก) งานไม่ล้ม และการ์ดงานจะมีหมายเหตุ "
            },
            {
              "t": "bold",
              "v": "“Meta AI ไม่ยอมใช้รูปพรีเซนเตอร์ …”"
            },
            {
              "t": "text",
              "v": " บอกไว้"
            }
          ],
          [
            {
              "t": "text",
              "v": "ทั้งสองรอบใช้บัญชี Meta AI เดิม และไม่ถูกนับว่าโควต้าเต็ม แต่การส่งซ้ำจะใช้โควต้าสร้างคลิปเพิ่มตามจำนวนรอบ"
            }
          ]
        ]
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ถ้าต้องการคลิปที่มีพรีเซนเตอร์แน่นอน ให้เลือก "
          },
          {
            "t": "bold",
            "v": "โมเดลวิดีโอ"
          },
          {
            "t": "text",
            "v": " เป็น "
          },
          {
            "t": "bold",
            "v": "Google Flow"
          },
          {
            "t": "text",
            "v": " ตอนสร้างงาน (Google Flow ใช้รูปพรีเซนเตอร์ได้ตามปกติ)"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "คลิปจาก Meta AI ความยาวไม่ตรง หรืออยากปรับเป็น 10 / 15 / 20 / 30 วินาที"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "สามารถเลือก "
          },
          {
            "t": "bold",
            "v": "ความยาวคลิป Meta AI"
          },
          {
            "t": "text",
            "v": " ได้ทั้ง "
          },
          {
            "t": "bold",
            "v": "10 วินาที"
          },
          {
            "t": "text",
            "v": " (คลิปเดียว ไม่ต้องต่อ) "
          },
          {
            "t": "bold",
            "v": "15 วินาที"
          },
          {
            "t": "text",
            "v": " (สร้าง 2 ท่อน 10 + 5 วินาที ต่อกันพอดีไม่ตัดกลางเสียง) และ "
          },
          {
            "t": "bold",
            "v": "20 วินาที"
          },
          {
            "t": "text",
            "v": " เป็นค่าเริ่มต้นที่ "
          },
          {
            "t": "path",
            "v": "ตั้งค่า → การสร้างคลิป"
          },
          {
            "t": "text",
            "v": " และเลือกทีละงานได้ในขั้นที่ 2 ของการสร้างงาน (แบบหลายฉาก 4 ซีนยาว 15 วินาทีเสมอ) นอกจากนี้ระบบยังตัดโฟกัสรูปสินค้าหลายสีเหลือ 1 สี และล็อกโหมด “สินค้าล้วน” ไม่ให้มีพรีเซนเตอร์ปรากฏแล้ว"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "สร้างคลิปเสร็จแล้วแต่ยังไม่โพสต์ทันที (รอเวลา หรือ รอตรวจ)"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ตรวจสอบ 2 จุดในหน้า "
          },
          {
            "t": "path",
            "v": "โพสต์ → ปฏิทินและรอบโพสต์"
          },
          {
            "t": "text",
            "v": ": (1) ถ้าเปิด "
          },
          {
            "t": "bold",
            "v": "ตารางโพสต์รายวัน"
          },
          {
            "t": "text",
            "v": " ไว้ คลิปจะทยอยโพสต์ตามรอบเวลาที่กำหนด (เช่น 08:00, 12:00, 18:00, 20:30) และถ้าปิดคอมตอนถึงรอบจะเลื่อนไปรอบถัดไปอัตโนมัติ (2) ถ้าเปิดสวิตช์ "
          },
          {
            "t": "bold",
            "v": "ตรวจคลิปก่อนโพสต์"
          },
          {
            "t": "text",
            "v": " ไว้ งานจะไปรอที่ "
          },
          {
            "t": "path",
            "v": "คิวงาน → รอคุณตรวจ"
          },
          {
            "t": "text",
            "v": " ให้กด "
          },
          {
            "t": "ui",
            "v": "อนุมัติให้โพสต์",
            "o": true
          },
          {
            "t": "text",
            "v": " ก่อน"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "รายงานยอดขายไม่แสดงยอดออเดอร์หรือค่าคอมจาก Shopee"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ยอดออเดอร์และค่าคอมมิชชันดึงผ่าน "
          },
          {
            "t": "bold",
            "v": "Shopee Open API"
          },
          {
            "t": "text",
            "v": " ให้ตรวจสอบว่าใส่ AppID และ Secret แล้วที่ "
          },
          {
            "t": "path",
            "v": "ตั้งค่า → LLM และคีย์ AI"
          },
          {
            "t": "text",
            "v": " (หัวข้อ 4.2) จากนั้นกลับไปที่ "
          },
          {
            "t": "path",
            "v": "ผลลัพธ์ → ยอดขายและยอดดู"
          },
          {
            "t": "text",
            "v": " แล้วกด "
          },
          {
            "t": "ui",
            "v": "อัปเดตยอดตอนนี้",
            "o": true
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "ใช้เวอร์ชัน v1.7.25 หรือเก่ากว่า กดอัปเดตแล้วตัวติดตั้งไม่ทำงาน"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ให้ทักทีมงานทาง LINE "
          },
          {
            "t": "bold",
            "v": "@845lmspf"
          },
          {
            "t": "text",
            "v": " เพื่อรับลิงก์ตัวติดตั้งเวอร์ชันล่าสุดมาติดตั้งทับได้โดยตรง ข้อมูลงาน บัญชี คีย์ และ License เดิมจะอยู่ครบทั้งหมด"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "ขึ้นว่า “เครื่องนี้เคยใช้สิทธิ์ทดลองใช้งานไปแล้ว”"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "สิทธิ์ทดลอง 3 วันใช้ได้ครั้งเดียวต่อเครื่อง กด "
          },
          {
            "t": "ui",
            "v": "ยังไม่มีคีย์ / คีย์หมดอายุ? ซื้อหรือต่ออายุ",
            "o": false
          },
          {
            "t": "text",
            "v": " ที่หน้าเปิดใช้งานเพื่อซื้อคีย์ PRO (บทที่ 2) หรือติดต่อทีมงานทาง LINE @845lmspf"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "เผลอกด “ล้างทั้งหมด” แล้วงานหายไป"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "รายการงานในคิวกู้คืนจากไฟล์สำรอง .db ได้ (ถ้าดาวน์โหลดเก็บไว้) ส่วนรูปและคลิปวิดีโอยังอยู่ในโฟลเดอร์ถังขยะ "
          },
          {
            "t": "mono",
            "v": "storage\\trash"
          },
          {
            "t": "text",
            "v": " ภายในโฟลเดอร์ที่ติดตั้งโปรแกรม"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "คลิปที่ถ่ายเองขึ้นป้าย “Made with AI”"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ในขั้นที่ 3 ของการสร้างงาน ตั้ง "
          },
          {
            "t": "bold",
            "v": "ป้าย AI ของวิดีโองานนี้"
          },
          {
            "t": "text",
            "v": " เป็น "
          },
          {
            "t": "bold",
            "v": "อัตโนมัติ"
          },
          {
            "t": "text",
            "v": " หรือ "
          },
          {
            "t": "bold",
            "v": "ไม่ติดป้าย AI"
          },
          {
            "t": "text",
            "v": " คลิปที่อัปโหลดผ่าน “ใช้คลิป / รูปของฉัน” จะไม่ติดป้ายเป็นค่าเริ่มต้นอยู่แล้ว"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "เปิดโปรแกรมแล้วหน้าเว็บไม่ขึ้น หรือขึ้นเรื่องพอร์ต 8765"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "รอสักครู่ ครั้งแรกหลังเปิดเครื่องอาจใช้เวลาถึง 1 นาที ถ้าพอร์ต 8765 ถูกโปรแกรมอื่นใช้อยู่ ZenFlowAI จะย้ายไปพอร์ตอื่นให้เอง ถ้าเจอโปรแกรมเดิมค้างอยู่ จะถามก่อนปิดให้ ถ้ายังไม่ขึ้น ให้ปิดหน้าต่างโปรแกรมทั้งหมด แล้วเปิดใหม่จากไอคอน ZenFlowAI ถ้าขึ้นหน้าต่างแจ้งสาเหตุเป็นภาษาไทย ให้ถ่ายภาพหน้าจอส่งทีมงานทาง LINE"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "ขึ้นว่า “ไม่พบเบราว์เซอร์” หรือเปิดหน้าต่างล็อกอินไม่ได้"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "ปิดหน้าต่าง Chrome ที่เปิดค้างไว้จากการล็อกอินก่อนหน้า แล้วลองใหม่ ระบบจะปิดหน้าต่างที่ค้างของโปรแกรมเองให้ และถ้า Chrome / Edge ยังเปิดไม่ได้ จะดาวน์โหลดเบราว์เซอร์สำรองให้อัตโนมัติ (ประมาณ 30 วินาที) ตรวจผลได้ที่ "
          },
          {
            "t": "path",
            "v": "ช่วยเหลือ"
          },
          {
            "t": "text",
            "v": " (บทที่ 10)"
          }
        ]
      },
      {
        "kind": "h4",
        "runs": [
          {
            "t": "text",
            "v": "งานขึ้นข้อผิดพลาดที่ไม่เข้าใจ"
          }
        ],
        "faq": true
      },
      {
        "kind": "p",
        "runs": [
          {
            "t": "text",
            "v": "เปิดแท็บ "
          },
          {
            "t": "bold",
            "v": "ต้องแก้ไข"
          },
          {
            "t": "text",
            "v": " ในคิวงาน อ่าน "
          },
          {
            "t": "bold",
            "v": "วิธีแก้"
          },
          {
            "t": "text",
            "v": " ในกล่องสีแดงแล้วกดปุ่มลัด (บทที่ 7) ถ้ายังไม่หาย กด "
          },
          {
            "t": "ui",
            "v": "ตรวจเครื่อง / ส่งข้อมูลให้ทีมงาน",
            "o": false
          },
          {
            "t": "text",
            "v": " แล้วกด "
          },
          {
            "t": "ui",
            "v": "ส่งไฟล์ให้ทีมงาน",
            "o": true
          },
          {
            "t": "text",
            "v": " (บทที่ 10)"
          }
        ]
      },
      {
        "kind": "end",
        "title": "ติดต่อทีมงาน",
        "paragraphs": [
          [
            {
              "t": "text",
              "v": "ปัญหาที่ไม่อยู่ในคู่มือนี้ การซื้อหรือต่ออายุคีย์ PRO และการย้าย License ไปเครื่องใหม่ ติดต่อทีมงานทาง LINE Official Account "
            },
            {
              "t": "bold",
              "v": "@845lmspf"
            },
            {
              "t": "text",
              "v": " ("
            },
            {
              "t": "link",
              "v": "line.me/R/ti/p/@845lmspf",
              "href": "https://line.me/R/ti/p/@845lmspf"
            },
            {
              "t": "text",
              "v": ") ถ้าโปรแกรมมีปัญหา กด "
            },
            {
              "t": "ui",
              "v": "ส่งไฟล์ให้ทีมงาน",
              "o": true
            },
            {
              "t": "text",
              "v": " ทีมงานจะได้รับแจ้งทันที ถ้าทักทาง LINE ด้วย แนบ "
            },
            {
              "t": "bold",
              "v": "เลขเคส"
            },
            {
              "t": "text",
              "v": " (พร้อม "
            },
            {
              "t": "bold",
              "v": "Device ID"
            },
            {
              "t": "text",
              "v": " หากเกี่ยวกับ License) เพื่อให้ช่วยได้เร็วที่สุด ซื้อหรือต่ออายุคีย์ทำเองได้ที่ปุ่ม "
            },
            {
              "t": "ui",
              "v": "ซื้อ / ต่ออายุ",
              "o": true
            },
            {
              "t": "text",
              "v": " (บทที่ 2)"
            }
          ]
        ]
      }
    ]
  },
  {
    "id": "history",
    "no": "12",
    "title": "ประวัติการอัปเดต (v1.7.35 – v1.7.145)",
    "summary": "รายการของรุ่นก่อน v1.8.0 ชื่อเมนูในหน้านี้เป็นชื่อเดิม ดูตารางชื่อเมนูใหม่ที่หน้า “มีอะไรใหม่ใน v1.8.0”",
    "blocks": [
      {
        "kind": "news",
        "cards": [
          {
            "title": "มีอะไรใหม่ใน v1.7.145 — 22 ธ.ค. 2569 (รวมสะสม v1.7.141–v1.7.145)",
            "items": [
              [
                {
                  "t": "bold",
                  "v": "สตอรี่บอร์ดจาก Prompt ของคุณ:"
                },
                {
                  "t": "text",
                  "v": " เมื่อ Prompt ขอให้ทำสตอรี่บอร์ด ระบบจัดลำดับภาพพร้อมเวลาครบทุกช่วง (ผลลัพธ์ ปัญหา วิธีใช้) และปิดท้ายด้วยภาพสินค้าชัด ๆ ทั้ง Google Flow และ Meta AI "
                },
                {
                  "t": "ver",
                  "v": "1.7.145"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "ชื่อแบรนด์ออกเสียงถูกขึ้น:"
                },
                {
                  "t": "text",
                  "v": " ใส่คำอ่านไทยของแบรนด์แล้ว ระบบใช้คำอ่านนั้นในบทพูดทั้งงานปกติและงานที่ใช้ชุด Prompt แม้ไม่ได้กรอกชื่อภาษาอังกฤษ "
                },
                {
                  "t": "ver",
                  "v": "1.7.144–1.7.145"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "เลือกเพศพรีเซนเตอร์ได้:"
                },
                {
                  "t": "text",
                  "v": " ตอนเพิ่มพรีเซนเตอร์เลือกผู้ชาย ผู้หญิง หรือให้ระบบดูจากรูป คลิปและเสียงพูดลงท้าย ครับ/ค่ะ จะตรงเพศ "
                },
                {
                  "t": "ver",
                  "v": "1.7.141"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "รูปโฆษณาต้องมีสินค้า:"
                },
                {
                  "t": "text",
                  "v": " ระบบตรวจรูปจาก ChatGPT ถ้าไม่มีสินค้าจะสร้างใหม่ให้ 1 ครั้ง ถ้ายังไม่มีจะแจ้งบนการ์ดงานให้กด "
                },
                {
                  "t": "ui",
                  "v": "สร้างรูปใหม่",
                  "o": false
                },
                {
                  "t": "text",
                  "v": " "
                },
                {
                  "t": "ver",
                  "v": "1.7.141"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "Creative Studio:"
                },
                {
                  "t": "text",
                  "v": " ไม่มีคีย์ Gemini ก็ใช้คีย์ AI ค่ายอื่นที่ตั้งไว้ได้ อัดเสียงสำหรับโคลนเสียงได้ทันที และคีย์ ElevenLabs / Fish Audio เข้ารหัสเก็บในเครื่อง "
                },
                {
                  "t": "ver",
                  "v": "1.7.141–1.7.143"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "เตือนชัดขึ้น:"
                },
                {
                  "t": "text",
                  "v": " กู้คืนข้อมูลแล้วมีคีย์หรือเพจที่ใช้ต่อไม่ได้ ระบบบอกว่าต้องใส่อะไรใหม่ แจ้งเมื่อโควตาคีย์ AI หมด และงาน Google Flow ที่ส่งคลิปกลับมาไม่ทันจะบอกให้เปิด Flow ดูคลิปก่อนกดลองใหม่ "
                },
                {
                  "t": "ver",
                  "v": "1.7.141–1.7.145"
                }
              ]
            ]
          },
          {
            "title": "อัปเดตก่อนหน้าใน v1.7.140 — 21 ธ.ค. 2569 (รวมสะสม v1.7.137–v1.7.140)",
            "items": [
              [
                {
                  "t": "bold",
                  "v": "ZenFlow Creative Studio เต็มระบบ (รันบนเครื่อง 100% ไม่มีลายน้ำ):"
                },
                {
                  "t": "text",
                  "v": " สตูดิโอตัดต่อ 6 ขั้นตอน + พรีวิว 9:16 สด (สคริปต์ 4 โหมด 18 แนว ไทย/อังกฤษ ใช้ข้อมูลสินค้าจริง, Voice Studio & โคลนเสียง + Waveform Voice Picker 5 ค่าย 12 เสียง Gemini พรีวิวเสียงแคช + ฟังตัวอย่าง BGM 12 เพลง, ซับไทย 10 ฟอนต์ & ลบซับเดิม Fast Delogo / OpenCV Inpaint, โลโก้/Outro, Preset 20 ชุด), "
                },
                {
                  "t": "bold",
                  "v": "ZenMix รีมิกซ์"
                },
                {
                  "t": "text",
                  "v": " โฉมใหม่ (สลับมุม 2–6 วิ + สวิตช์เก็บเสียงเดิม) และส่งคลิปเข้าคิวโพสต์พร้อมลิงก์ Affiliate ใน 1 คลิก "
                },
                {
                  "t": "ver",
                  "v": "1.7.140"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "ระบบกฎแพลตฟอร์ม & Policy Check:"
                },
                {
                  "t": "text",
                  "v": " ฝังกฎ Shopee / TikTok ลงทุก Prompt พร้อม "
                },
                {
                  "t": "bold",
                  "v": "Policy Check"
                },
                {
                  "t": "text",
                  "v": " ตรวจและพักงานที่มีความเสี่ยงก่อนโพสต์ และรองรับการอัปเดตกฎออนไลน์แบบลงลายเซ็น "
                },
                {
                  "t": "ver",
                  "v": "1.7.140"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "Auto Prompt Sets, 10 Starter Looks & บทพูดธรรมชาติขึ้น:"
                },
                {
                  "t": "text",
                  "v": " เลือกแนวและพรีเซนเตอร์ตามประเภทสินค้าอัตโนมัติ + 10 Starter Looks + ปุ่ม «เปลี่ยนแนว» + ปรับความยาวบทพูดพอดีคลิปเมื่อสลับ Engine, เกลาบทพูด Scene 2–3 และสินค้า 2 ภาษา (ตัดเลขข้อ/ชื่อซ้ำ/ศัพท์อังกฤษ) พร้อม "
                },
                {
                  "t": "bold",
                  "v": "HARD AUDIO STOP"
                },
                {
                  "t": "text",
                  "v": " ป้องกันพูดคำว่า \"สั่งซื้อ\" ซ้ำท้ายคลิป "
                },
                {
                  "t": "ver",
                  "v": "1.7.140"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "แก้บั๊กอัปเดต, มือถือ Android 17 & เคสลูกค้าล่าสุด:"
                },
                {
                  "t": "text",
                  "v": " แก้ปุ่ม «อัปเดตตอนนี้» ให้โหลดและเปิดตัวติดตั้งได้ทันที, ซ่อนคีย์บอร์ด Samsung & ยืนยันแคปชั่นอีโมจิบน Android 17 / One UI 9, ล็อกพรีเซนเตอร์ตรงตัวทั้ง Meta Vibes & ปก Reels, Google Flow คลิกเปิดการ์ดคลิปเสร็จ "
                },
                {
                  "t": "mono",
                  "v": "play_circle"
                },
                {
                  "t": "text",
                  "v": " อัตโนมัติ + กระตุ้น Agent ค้าง + กันกดสร้างคอลเล็กชันเปล่า/โหลดรูปซ้ำ, Meta AI จับแบนเนอร์แดงไทยลองใหม่ทันที, จัดปุ่มดาวน์โหลดคลิป/รูปกึ่งกลางใต้แต่ละสื่อ และชุดแก้ไข Master Audit 6 รายการ "
                },
                {
                  "t": "ver",
                  "v": "1.7.137–1.7.140"
                }
              ]
            ]
          },
          {
            "title": "อัปเดตก่อนหน้าใน v1.7.136 — 21 ธ.ค. 2569 (รวมสะสม v1.7.128–v1.7.136)",
            "items": [
              [
                {
                  "t": "bold",
                  "v": "แก้ไขครบ Full System Audit & ความปลอดภัย/แคช (v1.7.136):"
                },
                {
                  "t": "text",
                  "v": " ปิดหน้าต่างตั้งค่า Google Flow ให้รองรับครบทั้งแบบ floating modal รุ่นใหม่และ legacy panel, แทนค่าสีใน "
                },
                {
                  "t": "mono",
                  "v": "workspace.css"
                },
                {
                  "t": "text",
                  "v": " ด้วยตัวแปรธีมมาตรฐาน, เพิ่ม Security Headers ("
                },
                {
                  "t": "mono",
                  "v": "Referrer-Policy"
                },
                {
                  "t": "text",
                  "v": ", "
                },
                {
                  "t": "mono",
                  "v": "Permissions-Policy"
                },
                {
                  "t": "text",
                  "v": ") พร้อม "
                },
                {
                  "t": "mono",
                  "v": "Cache-Control: no-store"
                },
                {
                  "t": "text",
                  "v": " ใน "
                },
                {
                  "t": "mono",
                  "v": "/api/flow-accounts"
                },
                {
                  "t": "text",
                  "v": " และ "
                },
                {
                  "t": "mono",
                  "v": "/api/system/backups"
                },
                {
                  "t": "text",
                  "v": " และ "
                },
                {
                  "t": "mono",
                  "v": "no-cache"
                },
                {
                  "t": "text",
                  "v": " บน "
                },
                {
                  "t": "mono",
                  "v": "/api/ad-images/*"
                },
                {
                  "t": "text",
                  "v": " กันภาพโฆษณาเก่าค้างแคช "
                },
                {
                  "t": "ver",
                  "v": "1.7.136"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "เลือกโมเดล Google Flow & ปิดหน้าต่าง Settings อัตโนมัติ:"
                },
                {
                  "t": "text",
                  "v": " เลือกโมเดลวิดีโอ Google Flow ได้เอง (อัตโนมัติ / Omni Flash 1.2 / Veo 3.1 Lite / Lower Priority / Fast / Quality) พร้อมจำค่าไว้ในงานถัดไป ปรับเวลาอัตโนมัติ 8 วิสำหรับตระกูล Veo 3.1 และปิดหน้าต่าง Settings ลอยอัตโนมัติไม่ให้ค้างบังการอัปโหลดรูป "
                },
                {
                  "t": "ver",
                  "v": "1.7.133–1.7.136"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "พรีวิวฟังเสียง BGM ครบ 5 จุด & โฉมใหม่ Step 2:"
                },
                {
                  "t": "text",
                  "v": " กดฟังตัวอย่างเสียงเพลงพื้นหลัง (▶ ฟัง / ■ หยุด) ได้ครบทั้งหน้าสร้างงานเดี่ยว, สร้างงานแบบชุด, ตั้งค่าเริ่มต้น, หน้าตรวจงาน และค้นหาเพลง CC0 ออนไลน์ พร้อมปรับโฉม Step 2 2×2 และปกคลิปล่าสุดหน้าแรกเป็น 9:16 เต็มใบ "
                },
                {
                  "t": "ver",
                  "v": "1.7.128–1.7.134"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "อัปเกรดแคปชั่น Live AI & Fallback:"
                },
                {
                  "t": "text",
                  "v": " ล็อกชื่อสินค้ารหัสรุ่น/เกรดไม่เพี้ยน ใช้อีโมจินำหน้าบรรทัดแรกใน Live AI แยกคำเปิดและแฮชแท็กตามหมวดสินค้าจริง (#ReelsTH / #ShopeeTH) ล็อก CTA 2 บรรทัดเดียวกันทุกโหมดที่มีลิงก์ และกันคำชวนทักแชท/เคลมเกินจริง "
                },
                {
                  "t": "ver",
                  "v": "1.7.131–1.7.134"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "เสถียรภาพ TikTok Shop, Vision v2 & Meta Vibes:"
                },
                {
                  "t": "text",
                  "v": " ให้สินค้า TikTok Shop รูปเดียวที่มีป้ายขนาด/โปรโมชัน (เช่น 9×20×6 cm / 15ห่อจัมโบ้) ผ่านการกรองและไปต่อได้ไม่โดนตัดจบ ปิดป๊อปอัปแนะนำ (Continue) บน TikTok Shop Live Manager อัตโนมัติ และดักข้อความปฏิเสธชั่วคราวภาษาไทยแบบใหม่ของ Meta Vibes ทันทีไม่ต้องรอ 300 วิ "
                },
                {
                  "t": "ver",
                  "v": "1.7.130, 1.7.135"
                }
              ]
            ]
          },
          {
            "title": "อัปเดตก่อนหน้าใน v1.7.127 — 20 ธ.ค. 2569 (รวมสะสม v1.7.122–v1.7.127)",
            "items": [
              [
                {
                  "t": "bold",
                  "v": "นำเข้าสินค้า Shopee ยกหน้า & Top 5:"
                },
                {
                  "t": "text",
                  "v": " รองรับคัดลอกวางแบบ TSV / "
                },
                {
                  "t": "bold",
                  "v": "Ctrl+A, Ctrl+C"
                },
                {
                  "t": "text",
                  "v": " พร้อม Preview ก่อนนำเข้า, เรียงตาม "
                },
                {
                  "t": "bold",
                  "v": "Hot Score"
                },
                {
                  "t": "text",
                  "v": ", ลบซ้ำอัตโนมัติ (Dedupe), "
                },
                {
                  "t": "bold",
                  "v": "Undo ย้อนกลับได้ 5 ขั้น"
                },
                {
                  "t": "text",
                  "v": " และจัดการ Bulk Links "
                },
                {
                  "t": "ver",
                  "v": "1.7.127"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "Worker แยกเลน, ล็อกโปรไฟล์ & Backup Rollback:"
                },
                {
                  "t": "text",
                  "v": " แยก "
                },
                {
                  "t": "mono",
                  "v": "PostQueueWorker"
                },
                {
                  "t": "text",
                  "v": " ออกจาก Gen Worker พร้อม "
                },
                {
                  "t": "mono",
                  "v": "profile_dir_lock()"
                },
                {
                  "t": "text",
                  "v": " ป้องกัน 2 worker เปิดชน Chrome โปรไฟล์เดียวกัน, สำรอง/กู้คืนฐานข้อมูล SQLite ออนไลน์อัตโนมัติก่อนอัปเดตพร้อม Rollback และกู้คืนกล่องตรวจ/อนุมัติแคปชัน/Batch Dialog ครบถ้วน "
                },
                {
                  "t": "ver",
                  "v": "1.7.126–1.7.127"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "AI Agent v2 & คีย์ลัดใหม่ Ctrl+.:"
                },
                {
                  "t": "text",
                  "v": " เปลี่ยนคีย์ลัดเปิดผู้ช่วย AI จาก "
                },
                {
                  "t": "mono",
                  "v": "Ctrl+J"
                },
                {
                  "t": "text",
                  "v": " เป็น "
                },
                {
                  "t": "bold",
                  "v": "Ctrl+."
                },
                {
                  "t": "text",
                  "v": " (รองรับแป้นไทย ไม่ชน Downloads), เพิ่มเครื่องมือตรวจคำเคลมโฆษณา ("
                },
                {
                  "t": "mono",
                  "v": "check_claim_safety"
                },
                {
                  "t": "text",
                  "v": "), สุ่ม Hook/สคริปต์ไม่ซ้ำ, วิเคราะห์ท้าย log พร้อมตรวจ "
                },
                {
                  "t": "mono",
                  "v": "stale_ref"
                },
                {
                  "t": "text",
                  "v": ", คำสั่ง 1 คลิกสลับ Engine/วาดแผ่นอ้างอิงใหม่ และตัวเลือก "
                },
                {
                  "t": "bold",
                  "v": "TikTok Privacy"
                },
                {
                  "t": "text",
                  "v": " รายชิ้นงาน "
                },
                {
                  "t": "ver",
                  "v": "1.7.125"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "เสียงไทยสมจริง, ความแม่นยำรูป/คลิป & โหมด Prompt เอง:"
                },
                {
                  "t": "text",
                  "v": " เพิ่มพจนานุกรมออกเสียงไทย + Thai TextNorm (อ่านไม้ยมก ๆ ตัวเลข หน่วย และเบอร์โทรใน Meta Vibes ไม่เพี้ยน), ฝังซับไทย + Vector Callout, Script Variety Bank, ล็อกความแม่นยำรูปโฆษณา 9:16, ตัวเลือก "
                },
                {
                  "t": "bold",
                  "v": "ไม่กำหนด / ปิด"
                },
                {
                  "t": "text",
                  "v": " (โทนเสียง, การจับสินค้า, ข้ามแผ่นอ้างอิงหลายมุม), แก้สลับเพจ Facebook ภาษาอังกฤษ และ fallback พิมพ์ URL บน Shopee Android 17 "
                },
                {
                  "t": "ver",
                  "v": "1.7.122–1.7.127"
                }
              ]
            ]
          },
          {
            "title": "อัปเดตก่อนหน้าใน v1.7.121 — 20 ธ.ค. 2569 (รวมสะสม v1.7.111–v1.7.121)",
            "items": [
              [
                {
                  "t": "bold",
                  "v": "ดาวน์โหลดอัปเดต & License:"
                },
                {
                  "t": "text",
                  "v": " แสดงเปอร์เซ็นต์และความเร็ว MB/s จริง โหลดต่อเมื่อเน็ตสะดุด เขียนไฟล์ "
                },
                {
                  "t": "mono",
                  "v": ".part"
                },
                {
                  "t": "text",
                  "v": " ก่อนตรวจ SHA-256 และมีปุ่มโหลดตรงผ่านเบราว์เซอร์ พร้อมกู้คืนหน้าซื้อ/ต่ออายุ License และหัวข้อหน้าซื้อ รวมถึงระบบทดลองใช้ 3 วันอัตโนมัติ "
                },
                {
                  "t": "ver",
                  "v": "1.7.111–1.7.121"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "หน้าสร้างงาน & AI Command Agent (Ctrl+.):"
                },
                {
                  "t": "text",
                  "v": " บันทึกร่างอัตโนมัติ ล้าง custom scenes เมื่อเปลี่ยนสินค้า ใช้การ์ดยืนยันธีมดำ-ส้ม ("
                },
                {
                  "t": "mono",
                  "v": "#zen-action-dialog"
                },
                {
                  "t": "text",
                  "v": ") และเพิ่มผู้ช่วยสั่งงานภาษาไทยที่ตรวจสถานะมือถือ/งานที่มีปัญหาก่อนตอบ พร้อมนำทางเมนูถูกต้องและเสริมความปลอดภัยด้วย CSPRNG "
                },
                {
                  "t": "mono",
                  "v": "confirmation_id"
                },
                {
                  "t": "text",
                  "v": " "
                },
                {
                  "t": "ver",
                  "v": "1.7.114–1.7.121"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "บทพูด, พรีเซนเตอร์ & Meta AI / Meta Vibes:"
                },
                {
                  "t": "text",
                  "v": " ตัดแบนเนอร์อัปเดตแอป Shopee ออกจากบทพูด เพิ่มจุดเด่นเครื่องสำอาง ล็อกเพศ/เสียงพรีเซนเตอร์ข้ามช่วงคลิปแม้ใช้ prompt เอง ตรวจจับคำปฏิเสธภาษาไทยทันทีไม่ต้องรอ 5 นาที จำกัด retry กันเครดิตหมด และส่งต่อ prompt แบบย่อข้ามช่วงคลิป "
                },
                {
                  "t": "ver",
                  "v": "1.7.120–1.7.121"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "ChatGPT, Gemini & การโพสต์ทุกช่องทาง:"
                },
                {
                  "t": "text",
                  "v": " แก้จับรูปที่ ChatGPT สร้างโดยแยกจากรูปแนบผู้ใช้ เลื่อนโหลดรูปและข้ามหน้าเปรียบเทียบ A/B อัตโนมัติ พร้อมเก็บ diagnostics เมื่อ timeout, จับข้อความครบจำนวนครั้งการเรียกเครื่องมือสร้างรูป Gemini ภาษาไทย, จัดการป๊อปอัป TikTok Studio / Shopee Android (โพสต์สำเร็จ, แชร์ WhatsApp, ป้าย AI), ป้องกันโพสต์กลุ่ม Facebook เมื่อยังไม่มีรูปโฆษณา และผ่านชุดทดสอบจาก 243 ไฟล์ "
                },
                {
                  "t": "ver",
                  "v": "1.7.120–1.7.121"
                }
              ]
            ]
          },
          {
            "title": "อัปเดตล่าสุดใน v1.7.108 – v1.7.110",
            "items": [
              [
                {
                  "t": "bold",
                  "v": "แคปชั่นตรงตามชื่อสินค้าจริง & แก้ไขร่างตอบคอมเมนต์:"
                },
                {
                  "t": "text",
                  "v": " แคปชั่นโพสต์ใช้ชื่อสินค้าจริงไม่ล็อกคำว่าป้ายยาและแก้ไขได้ทุกจุด ปรับระบบตอบคอมเมนต์ให้แก้ไขร่างคำตอบและเทมเพลตได้ แก้ตอบคอมเมนต์ Reel ผ่านเบราว์เซอร์ ปรับตัวช่วยเข้าสู่ระบบเปิด Chrome/Edge พร้อมแจ้งเตือนชัด และแก้ดาวน์โหลดไฟล์ .zip ซัพพอร์ต "
                },
                {
                  "t": "ver",
                  "v": "1.7.110"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "AI ตอบคอมเมนต์ผ่านเบราว์เซอร์ (ไม่ต้องใช้ Token):"
                },
                {
                  "t": "text",
                  "v": " อัปเกรดระบบ AI ตอบคอมเมนต์ให้สแกนและตอบผ่านเบราว์เซอร์ Facebook Reels สำหรับเพจที่ไม่มี Token และเชื่อม Gemini model fallback หลัก "
                },
                {
                  "t": "ver",
                  "v": "1.7.109"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "แปลงคลิป 16:9→9:16 เบลอพื้นหลัง, Graph API & รูปโฆษณาไทย:"
                },
                {
                  "t": "text",
                  "v": " แปลงคลิปแนวนอนเป็นแนวตั้ง 9:16 เบลอพื้นหลังพร้อมตรวจอักขระพัง, โพสต์ Facebook Reels ผ่าน Graph API อัตโนมัติ, Pre-grant สิทธิ์ Shopee ผ่าน ADB อัตโนมัติ และแก้ชุด Prompt รูปโฆษณา 9:16 พร้อมพาดหัวภาษาไทย "
                },
                {
                  "t": "ver",
                  "v": "1.7.108"
                }
              ]
            ]
          },
          {
            "title": "ใหม่ล่าสุดใน v1.7.100 – v1.7.107 และ Android v0.9.6",
            "items": [
              [
                {
                  "t": "bold",
                  "v": "วิดีโอ Meta AI ยาวสูงสุด 30 วินาที:"
                },
                {
                  "t": "text",
                  "v": " เพิ่มตัวเลือก "
                },
                {
                  "t": "bold",
                  "v": "30 วินาที"
                },
                {
                  "t": "text",
                  "v": " (สร้าง 3 ท่อน 10+10+10 วิ ต่อเนียนอัตโนมัติ) พร้อมสเกลบทพากย์ไทยให้พอดีกับความยาวคลิป ใช้ได้ทั้งหน้าสร้างงานเดี่ยว แบบชุด และแอปมือถือ (บทที่ 4.4 / 5) "
                },
                {
                  "t": "ver",
                  "v": "1.7.106"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "โหมดปิดเสียงพูด AI (ใช้เพลง BGM ล้วน):"
                },
                {
                  "t": "text",
                  "v": " เลือกปิดเสียงพากย์แล้วใส่เฉพาะเพลง BGM ได้ทั้งหน้าตั้งค่า หน้าสร้างงานเดี่ยว/แบบชุด หน้าแก้ไขวิดีโอ และในแอปมือถือ "
                },
                {
                  "t": "ver",
                  "v": "1.7.105"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "รายงานยอดขายโฉมใหม่ + ตารางคำสั่งซื้อ Shopee:"
                },
                {
                  "t": "text",
                  "v": " ดึงรายการคำสั่งซื้อจาก Shopee Affiliate Web ได้ตรง ๆ โดยไม่ต้องใช้ Open API Key สลับดูสรุปแยก 1 แถวต่อช่องทาง เลือกช่วงเวลา และดึงยอดวิว/ไลก์/คอมเมนต์ Facebook Reels จริง (บทที่ 7) "
                },
                {
                  "t": "ver",
                  "v": "1.7.104"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "ปรับแต่งพรีเซนเตอร์ครบชุด + เจนรูปใหม่ใน 1 คลิก:"
                },
                {
                  "t": "text",
                  "v": " ปรับเพศ ส่วนสูง รูปร่าง บุคลิก และชุดเสื้อผ้า (ส่งผลถึงรูปโฆษณา AI) พร้อมปุ่มคลิกดูรูปขนาดใหญ่ (บทที่ 4.6) "
                },
                {
                  "t": "ver",
                  "v": "1.7.101"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "โลโก้ช่องทางจริง + เลือกกลุ่ม Facebook แบบชิป + สร้างงานแบบชุดเข้าใจง่าย:"
                },
                {
                  "t": "text",
                  "v": " เพิ่มโลโก้แพลตฟอร์มจริงที่เมนูเลือกช่องทาง ปรับ UI เลือกกลุ่ม Facebook ให้คลิกง่าย และย้ายแถบปุ่มสร้างงานแบบชุดให้ชัดเจนไม่สับสน (บทที่ 5 / 6) "
                },
                {
                  "t": "ver",
                  "v": "1.7.102–106"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "เชื่อมมือถือ Wi-Fi อัตโนมัติ 1 คลิก & แอปมือถือ ZenFlowAI v0.9.6:"
                },
                {
                  "t": "text",
                  "v": " เสียบสาย USB ครั้งแรกเปิดโหมด Wi-Fi ให้อัตโนมัติไม่ต้องกรอกรหัส 6 หลัก, เปลี่ยนป้าย “ช่วยกันโพสต์พร้อมกันหลายเครื่อง”, แสดงสถานะการเชื่อมต่อชัดเจน และแอปมือถือ v0.9.6 รองรับ Meta 15/20/30 วิ + TikTok Showcase + รูปโฆษณาข้อความไทย (บทที่ 8) "
                },
                {
                  "t": "ver",
                  "v": "1.7.100"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "ความเสถียรเซสชัน Chrome & คิวงาน:"
                },
                {
                  "t": "text",
                  "v": " ป้องกันโปรไฟล์ Chrome เสียหายหรือแจ้งเตือนหลุดปลอม, ป้ายเตือนชัดเมื่อกดหยุดรับคิวชั่วคราว และคัดแยกเพจ Facebook มากกว่า 10 เพจครบ "
                },
                {
                  "t": "ver",
                  "v": "1.7.107"
                }
              ]
            ]
          },
          {
            "title": "ใน v1.7.81 – v1.7.99",
            "items": [
              [
                {
                  "t": "bold",
                  "v": "AI ผ่าน OpenRouter ใช้ได้อีกครั้ง:"
                },
                {
                  "t": "text",
                  "v": " รุ่นเริ่มต้นเดิมถูก Google ปลดแล้ว โปรแกรมย้ายไปรุ่นใหม่ให้อัตโนมัติ และเพิ่มรุ่น GPT-6.3 Astra, GPT-6.2 Sol, GPT-6.1 Terra, Grok 4.7 ให้เลือก (บทที่ 4) "
                },
                {
                  "t": "ver",
                  "v": "1.7.99"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "หน้า “สรุปผลโพสต์” รายวัน / รายสัปดาห์:"
                },
                {
                  "t": "text",
                  "v": " เมนูใหม่ใน "
                },
                {
                  "t": "bold",
                  "v": "งานและคลังสื่อ"
                },
                {
                  "t": "text",
                  "v": " ดูว่าโพสต์ไปกี่คลิป ลงช่องทางไหนบ้าง และงานไหนล้มเหลวเพราะอะไร จัดกลุ่มตามสาเหตุพร้อมวิธีแก้และปุ่ม "
                },
                {
                  "t": "ui",
                  "v": "ไปแก้ไข",
                  "o": false
                },
                {
                  "t": "text",
                  "v": " แบบรายสัปดาห์มีกราฟแท่งรายวัน (บทที่ 7) "
                },
                {
                  "t": "ver",
                  "v": "1.7.98"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "ปิดคอมจนเลยเวลาโพสต์ เปิดมาโพสต์ให้เอง:"
                },
                {
                  "t": "text",
                  "v": " งานที่เลยเวลาโพสต์ตอนปิดเครื่องหรือปิดโปรแกรม จะโพสต์ให้ทันทีเมื่อเปิดใหม่ ถ้ามีหลายงานจะทยอยโพสต์ห่างกันงานละ 15 นาที ไม่โพสต์รัว เปลี่ยนเป็นให้ถามก่อน หรือข้ามรอบนั้นได้ที่การ์ด "
                },
                {
                  "t": "bold",
                  "v": "เมื่อเลยเวลาโพสต์ตอนปิดเครื่อง"
                },
                {
                  "t": "text",
                  "v": " (บทที่ 8) "
                },
                {
                  "t": "ver",
                  "v": "1.7.98"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "แยก “เวลาโพสต์” กับ “เวลาเริ่มทำคลิป” และปุ่มเริ่ม/โพสต์ทันที:"
                },
                {
                  "t": "text",
                  "v": " ตอนสร้างงานตั้ง "
                },
                {
                  "t": "bold",
                  "v": "เวลาโพสต์"
                },
                {
                  "t": "text",
                  "v": " ได้เลย โปรแกรมทำคลิปให้เสร็จก่อนแล้วรอโพสต์ตามเวลานั้น ส่วน "
                },
                {
                  "t": "bold",
                  "v": "เริ่มทำคลิป"
                },
                {
                  "t": "text",
                  "v": " เป็นช่องแยก (ว่าง = ทำทันที) การ์ดในคิวบอกชัดว่า "
                },
                {
                  "t": "bold",
                  "v": "เริ่มทำคลิป: …"
                },
                {
                  "t": "text",
                  "v": " หรือ "
                },
                {
                  "t": "bold",
                  "v": "โพสต์: …"
                },
                {
                  "t": "text",
                  "v": " และมีปุ่ม "
                },
                {
                  "t": "ui",
                  "v": "เริ่มทันที",
                  "o": false
                },
                {
                  "t": "text",
                  "v": " / "
                },
                {
                  "t": "ui",
                  "v": "โพสต์ทันที",
                  "o": false
                },
                {
                  "t": "text",
                  "v": " ไม่ต้องลบเวลาเอง คลิปที่รอตรวจหรือรอโพสต์กด "
                },
                {
                  "t": "ui",
                  "v": "ตั้งเวลาโพสต์",
                  "o": false
                },
                {
                  "t": "text",
                  "v": " เปลี่ยนเวลาได้ (บทที่ 5, 6, 7) "
                },
                {
                  "t": "ver",
                  "v": "1.7.97"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "ดูสถานะเคสที่ส่งให้ทีมงานได้เอง (การ์ด “เคสที่คุณส่งไว้”):"
                },
                {
                  "t": "text",
                  "v": " ในหน้า "
                },
                {
                  "t": "bold",
                  "v": "ตรวจเครื่อง / ช่วยเหลือ"
                },
                {
                  "t": "text",
                  "v": " เห็นว่าเคสที่ส่งไปถึงขั้นไหน ถ้าแก้แล้วจะบอกว่า "
                },
                {
                  "t": "bold",
                  "v": "แก้แล้วในเวอร์ชันไหน"
                },
                {
                  "t": "text",
                  "v": " พร้อมสาเหตุสั้น ๆ และสิ่งที่ต้องทำ และเด้งแจ้งเตือนเมื่อสถานะเคสเปลี่ยน (บทที่ 10) "
                },
                {
                  "t": "ver",
                  "v": "1.7.95"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "แก้ Prompt ในหน้ารอตรวจแล้วคลิปตรงตามที่แก้:"
                },
                {
                  "t": "text",
                  "v": " กด "
                },
                {
                  "t": "bold",
                  "v": "ทำใหม่"
                },
                {
                  "t": "text",
                  "v": " หลังแก้ Prompt โปรแกรมส่งบทพูดครบทุกฉากตามที่แก้ (เดิมส่งให้ Meta AI แค่ประโยคเปิด) และกดโพสต์ TikTok หลายงานติดกันได้ งานถัดไปจะรอคิวให้เอง "
                },
                {
                  "t": "ver",
                  "v": "1.7.95"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "เมนูใหม่ “โพสต์คลิป/รูปที่มีแล้ว” (3 ขั้นตอนจบ):"
                },
                {
                  "t": "text",
                  "v": " แยกเมนูเฉพาะในหมวด "
                },
                {
                  "t": "bold",
                  "v": "งานและคลังสื่อ"
                },
                {
                  "t": "text",
                  "v": " สำหรับคนที่มีคลิปรีวิวหรือรูปโฆษณาทำไว้แล้ว อัปโหลดได้ทั้งคลิป รูปโฆษณา หรือคลิป+รูปคู่กัน วางลิงก์สินค้า/แคปชัน เลือกช่องทางโพสต์และตั้งเวลาเข้าคิวอัตโนมัติทันทีโดยไม่ต้องผ่านหน้าสร้างด้วย AI "
                },
                {
                  "t": "ver",
                  "v": "1.7.93"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "การ์ดซื้อ / ต่ออายุ License โฉมใหม่ + เปิดชำระเงินใน Google Chrome:"
                },
                {
                  "t": "text",
                  "v": " แยกชัดเจนระหว่าง "
                },
                {
                  "t": "bold",
                  "v": "ต่ออายุคีย์เครื่องนี้"
                },
                {
                  "t": "text",
                  "v": " กับ "
                },
                {
                  "t": "bold",
                  "v": "ซื้อคีย์ใหม่ (สำหรับอีกเครื่อง)"
                },
                {
                  "t": "text",
                  "v": " พร้อมการ์ดแพ็กเกจ Bento 3 คอลัมน์ + การ์ดขายขาดตลอดชีพเด่นชัด และเปิดหน้า Stripe Checkout บน "
                },
                {
                  "t": "bold",
                  "v": "Google Chrome"
                },
                {
                  "t": "text",
                  "v": " อัตโนมัติ "
                },
                {
                  "t": "ver",
                  "v": "1.7.93"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "ตัวติดตั้ง Windows ภาษาไทยเต็มรูปแบบ & แจ้งเตือนภาษาไทยทั้งหมด:"
                },
                {
                  "t": "text",
                  "v": " หน้าต่างติดตั้ง/ถอนการติดตั้งเป็นภาษาไทยทุกขั้นตอน พร้อมแปลข้อความแจ้งเตือนอัปเดตและกู้คืนฐานข้อมูลเป็นภาษาไทยเข้าใจง่าย "
                },
                {
                  "t": "ver",
                  "v": "1.7.92–1.7.93"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "ชุด Prompt (คลังตั้งต้น › ชุด Prompt):"
                },
                {
                  "t": "text",
                  "v": " เก็บชุดคำสั่ง Prompt วิดีโอ + รูปโฆษณาไว้ใช้ซ้ำได้ทั้งงานเดี่ยวและงานชุด รองรับตัวแปร "
                },
                {
                  "t": "mono",
                  "v": "{ชื่อสินค้า}"
                },
                {
                  "t": "text",
                  "v": ", ให้ AI ช่วยร่างจากไอเดียสั้น ๆ, ชุดสำเร็จรูป 6 แบบ และส่งออก/นำเข้า JSON "
                },
                {
                  "t": "ver",
                  "v": "1.7.88–1.7.92"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "โพสต์กลุ่ม Facebook ไม่จำกัดกลุ่ม + พรีวิวจอสด:"
                },
                {
                  "t": "text",
                  "v": " โพสต์ได้ทั้งรูปและวิดีโอ สลับโพสต์ในนาม "
                },
                {
                  "t": "bold",
                  "v": "โปรไฟล์ส่วนตัว"
                },
                {
                  "t": "text",
                  "v": " หรือ "
                },
                {
                  "t": "bold",
                  "v": "เพจ"
                },
                {
                  "t": "text",
                  "v": " จัดชุดกลุ่มไว้ยิงซ้ำได้ พร้อมพรีวิวจอสดขณะสแกนและโพสต์กลุ่ม "
                },
                {
                  "t": "ver",
                  "v": "1.7.81–1.7.85"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "ตรวจสถานะล็อกอินจริง & ออกจากระบบแยกบัญชี:"
                },
                {
                  "t": "text",
                  "v": " ปุ่ม "
                },
                {
                  "t": "bold",
                  "v": "ตรวจสถานะจริง"
                },
                {
                  "t": "text",
                  "v": " ตรวจคุกกี้และวันหมดอายุจริง (ลดปัญหาขึ้นเขียวแต่ทำงานจริงไม่ได้) และปุ่ม "
                },
                {
                  "t": "bold",
                  "v": "ออกจากระบบบัญชีนี้"
                },
                {
                  "t": "text",
                  "v": " รายบัญชีในหน้าบัญชีและการเชื่อมต่อ (ส่วนย้ายเครื่องรวมไว้ที่ "
                },
                {
                  "t": "bold",
                  "v": "ตั้งค่าทั่วไป › License & เครื่อง"
                },
                {
                  "t": "text",
                  "v": ") "
                },
                {
                  "t": "ver",
                  "v": "1.7.84–1.7.92"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "ปรับโฉมหน้าจอให้กว้างและใช้งานง่ายขึ้น:"
                },
                {
                  "t": "text",
                  "v": " ขยายหน้าจอเต็มพื้นที่, ปรับ "
                },
                {
                  "t": "bold",
                  "v": "ตั้งค่าทั่วไป"
                },
                {
                  "t": "text",
                  "v": " เป็น 4 การ์ดพร้อมแถบหมวดหมู่และปุ่มบันทึกติดขอบล่าง, คลังสื่อแสดงภาพปกแนวตั้ง 9:16 เต็มกรอบ, และหน้าตัดต่อวิดีโอแนวนอน 2 คอลัมน์รองรับแทรกคลิป/รูป PiP และคลังเพลง BGM "
                },
                {
                  "t": "ver",
                  "v": "1.7.87–1.7.91"
                }
              ]
            ]
          },
          {
            "title": "ใหม่ใน v1.7.73 – v1.7.80",
            "items": [
              [
                {
                  "t": "bold",
                  "v": "จัดกลุ่มเมนูซ้ายใหม่ให้ใช้ง่าย (Option B):"
                },
                {
                  "t": "text",
                  "v": " ย้าย "
                },
                {
                  "t": "bold",
                  "v": "ตัดต่อวิดีโอ"
                },
                {
                  "t": "text",
                  "v": " ไปไว้เป็นปุ่มลัดในหน้า "
                },
                {
                  "t": "bold",
                  "v": "คลังสื่อ"
                },
                {
                  "t": "text",
                  "v": " และเพิ่มทางลัด "
                },
                {
                  "t": "bold",
                  "v": "TikTok Studio"
                },
                {
                  "t": "text",
                  "v": " ในหมวดโพสต์โดยตรง "
                },
                {
                  "t": "ver",
                  "v": "1.7.79"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "แยกการ์ดช่องทางโพสต์ครบทุกแพลตฟอร์ม:"
                },
                {
                  "t": "text",
                  "v": " หน้า "
                },
                {
                  "t": "bold",
                  "v": "ช่องทางโพสต์"
                },
                {
                  "t": "text",
                  "v": " แยกการ์ด "
                },
                {
                  "t": "bold",
                  "v": "YouTube Shorts"
                },
                {
                  "t": "text",
                  "v": ", "
                },
                {
                  "t": "bold",
                  "v": "Instagram Reels"
                },
                {
                  "t": "text",
                  "v": " และ "
                },
                {
                  "t": "bold",
                  "v": "Threads"
                },
                {
                  "t": "text",
                  "v": " ออกจากกันพร้อมปุ่มดูคิวและตั้งค่าบัญชีตรงจุด รวมถึงการ์ด "
                },
                {
                  "t": "bold",
                  "v": "Instagram · YouTube · Threads"
                },
                {
                  "t": "text",
                  "v": " ในหน้าบัญชี "
                },
                {
                  "t": "ver",
                  "v": "1.7.79–1.7.80"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "เลือกและจับคู่สินค้าจาก TikTok Showcase:"
                },
                {
                  "t": "text",
                  "v": " ในหน้า "
                },
                {
                  "t": "bold",
                  "v": "สร้างงานใหม่"
                },
                {
                  "t": "text",
                  "v": " ขั้นที่ 4 กดปุ่ม "
                },
                {
                  "t": "ui",
                  "v": "เลือกจาก Showcase",
                  "o": false
                },
                {
                  "t": "text",
                  "v": " / "
                },
                {
                  "t": "ui",
                  "v": "ซิงก์ Showcase",
                  "o": false
                },
                {
                  "t": "text",
                  "v": " หรือเปิดจับคู่อัตโนมัติเมื่อชื่อสินค้าตรงกันได้ทันที "
                },
                {
                  "t": "ver",
                  "v": "1.7.79"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "แนบรูป/วิดีโอตอนแจ้งปัญหาทีมงาน:"
                },
                {
                  "t": "text",
                  "v": " หน้า "
                },
                {
                  "t": "bold",
                  "v": "ตรวจเครื่อง / ช่วยเหลือ"
                },
                {
                  "t": "text",
                  "v": " แนบภาพหน้าจอหรือวิดีโออาการได้สูงสุด "
                },
                {
                  "t": "bold",
                  "v": "5 ไฟล์ (รวม 25 MB)"
                },
                {
                  "t": "text",
                  "v": " ลากวางหรือกด "
                },
                {
                  "t": "ui",
                  "v": "Ctrl+V",
                  "o": false
                },
                {
                  "t": "text",
                  "v": " วางภาพได้ทันที "
                },
                {
                  "t": "ver",
                  "v": "1.7.78"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "มือถือสำหรับโพสต์ (USB + Wi-Fi ไร้รอยต่อ):"
                },
                {
                  "t": "text",
                  "v": " เสียบสาย USB พร้อม Wi-Fi บนเครื่องเดียวกัน ระบบรวมเป็น 1 เครื่องอัตโนมัติไม่โพสต์ชนกัน แสดงคำอธิบายวิธี "
                },
                {
                  "t": "bold",
                  "v": "USB หรือ Wi-Fi"
                },
                {
                  "t": "text",
                  "v": " และแถบ 3 ขั้นตอนชัดเจน "
                },
                {
                  "t": "ver",
                  "v": "1.7.75–1.7.79"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "ความเสถียรโพสต์และพากย์เสียง:"
                },
                {
                  "t": "text",
                  "v": " กันปิดหน้าผิดบน Shopee Video, ตรวจสิทธิ์ Flow/Meta/Gemini Web แม่นยำขึ้น, เพิ่มข้อความปกไทยปุ่ม Reels และกลุ่มเสียงพากย์เฉพาะทางมากขึ้น "
                },
                {
                  "t": "ver",
                  "v": "1.7.73–1.7.76"
                }
              ]
            ]
          },
          {
            "title": "ใหม่ใน v1.7.65 – v1.7.72",
            "items": [
              [
                {
                  "t": "bold",
                  "v": "ดูจอมือถือสด (MJPEG) แสดงภาพทันที"
                },
                {
                  "t": "text",
                  "v": " ไม่ค้างหน้ากำลังเปิดจอมือถือ และ"
                },
                {
                  "t": "bold",
                  "v": "สลับบัญชี Google Flow สำรอง"
                },
                {
                  "t": "text",
                  "v": "อัตโนมัติเมื่อสร้างคลิปไม่สำเร็จซ้ำ "
                },
                {
                  "t": "ver",
                  "v": "1.7.72"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "หน้า "
                },
                {
                  "t": "bold",
                  "v": "สร้างงานใหม่"
                },
                {
                  "t": "text",
                  "v": " ลบรูปสินค้า"
                },
                {
                  "t": "bold",
                  "v": "ทีละรูป"
                },
                {
                  "t": "text",
                  "v": "ได้ด้วยปุ่ม "
                },
                {
                  "t": "ui",
                  "v": "×",
                  "o": false
                },
                {
                  "t": "text",
                  "v": " ที่มุมรูป และกด "
                },
                {
                  "t": "ui",
                  "v": "+ เพิ่มรูป",
                  "o": false
                },
                {
                  "t": "text",
                  "v": " เพื่อเพิ่มรูปโดยไม่ต้องล้างรูปเดิมทั้งหมด "
                },
                {
                  "t": "ver",
                  "v": "1.7.70"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "Meta AI ขึ้นว่า "
                },
                {
                  "t": "bold",
                  "v": "“Video generation is not available”"
                },
                {
                  "t": "text",
                  "v": " ระบบแจ้งตรงๆ ว่า"
                },
                {
                  "t": "bold",
                  "v": "ยังไม่มีสิทธิ์วิดีโอ"
                },
                {
                  "t": "text",
                  "v": " (ไม่ขึ้นโควตาเต็ม) และ"
                },
                {
                  "t": "bold",
                  "v": "สลับไปบัญชี Meta AI ถัดไปหรือ Google Flow ทันที"
                },
                {
                  "t": "text",
                  "v": " (บทที่ 11) "
                },
                {
                  "t": "ver",
                  "v": "1.7.69–1.7.71"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "หน้า "
                },
                {
                  "t": "bold",
                  "v": "มือถือสำหรับโพสต์"
                },
                {
                  "t": "text",
                  "v": " ปรับโฉมใหม่ ลดเมนูและปุ่มตรวจซ้ำซ้อนเหลือปุ่มเดียว พร้อมโหมด"
                },
                {
                  "t": "bold",
                  "v": "ช่วยกันโพสต์พร้อมกันหลายเครื่อง"
                },
                {
                  "t": "text",
                  "v": " (แบ่งงานให้เครื่องที่ว่างอัตโนมัติ ไม่โพสต์ซ้ำเมื่อต่อ 2 เครื่องขึ้นไป) "
                },
                {
                  "t": "ver",
                  "v": "1.7.67"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "ดูจอมือถือสดและหน้าจอเว็บเบราว์เซอร์สด"
                },
                {
                  "t": "text",
                  "v": " อัปเกรดการสตรีมภาพให้ลื่นไหลแบบ Real-Time ("
                },
                {
                  "t": "mono",
                  "v": "H.264 → MJPEG"
                },
                {
                  "t": "text",
                  "v": " สำหรับมือถือ และ "
                },
                {
                  "t": "mono",
                  "v": "Long-Poll"
                },
                {
                  "t": "text",
                  "v": " สำหรับเว็บ) พร้อม"
                },
                {
                  "t": "bold",
                  "v": "พักค้างภาพล่าสุดไว้ไม่หาย"
                },
                {
                  "t": "text",
                  "v": "เมื่อสลับแท็บหรือย่อหน้าต่าง "
                },
                {
                  "t": "ver",
                  "v": "1.7.67"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "ค้นหาสินค้า Shopee"
                },
                {
                  "t": "text",
                  "v": " เลือกรูปแบบการเรียงได้ 5 แบบ (ขายดี / ค่าคอมสูง / ยอดนิยม / ใหม่ล่าสุด / ราคา) และดึงสินค้าได้"
                },
                {
                  "t": "bold",
                  "v": "สูงสุดครั้งละ 1,000 รายการ"
                },
                {
                  "t": "text",
                  "v": " (ดึงสะสมได้ถึง 5,000 รายการ) "
                },
                {
                  "t": "ver",
                  "v": "1.7.66"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "Shopee Video Android"
                },
                {
                  "t": "text",
                  "v": " กดปุ่มโพสต์อัตโนมัติ ตั้งป้ายกำกับ AI และปิดการนำเนื้อหาไปใช้ซ้ำได้ พร้อมปรับ ChatGPT / Gemini Web ให้กดส่งคำสั่งซ้ำอัตโนมัติเมื่อปุ่มส่งค้าง "
                },
                {
                  "t": "ver",
                  "v": "1.7.67"
                }
              ]
            ]
          },
          {
            "title": "ใหม่ใน v1.7.62 – v1.7.64",
            "items": [
              [
                {
                  "t": "text",
                  "v": "ปุ่ม "
                },
                {
                  "t": "bold",
                  "v": "โพสต์ Shopee Video"
                },
                {
                  "t": "text",
                  "v": " บนการ์ดงานในคิวงาน ข้างปุ่มโพสต์ TikTok ส่งคลิปเข้ามือถือ Android ได้ทันที (ปุ่ม "
                },
                {
                  "t": "bold",
                  "v": "ส่งเข้ามือถือ (USB)"
                },
                {
                  "t": "text",
                  "v": " ด้านล่างยังอยู่) ส่งแล้วการ์ดขึ้นป้าย "
                },
                {
                  "t": "bold",
                  "v": "Shopee Video (รอตรวจผล)"
                },
                {
                  "t": "text",
                  "v": " "
                },
                {
                  "t": "ver",
                  "v": "1.7.63"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "ส่งคลิปเข้ามือถือ "
                },
                {
                  "t": "bold",
                  "v": "ไม่ค้างแล้ว"
                },
                {
                  "t": "text",
                  "v": " เมื่อแอป Shopee เปิดค้างที่หน้า Live & Video และหน้าต่างงานบอกว่ามือถือกำลังทำขั้นไหนอยู่ "
                },
                {
                  "t": "ver",
                  "v": "1.7.63"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "กด "
                },
                {
                  "t": "bold",
                  "v": "ค้นหาสินค้า Shopee"
                },
                {
                  "t": "text",
                  "v": " จากหน้าสร้างงานใหม่ แล้วกดสินค้า 1 รายการ ระบบ"
                },
                {
                  "t": "bold",
                  "v": "ใส่สินค้าลงฟอร์มสร้างงานนี้ให้เลย"
                },
                {
                  "t": "text",
                  "v": " ไม่พาไปหน้าสร้างงานแบบชุด "
                },
                {
                  "t": "ver",
                  "v": "1.7.63"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "Facebook Reels "
                },
                {
                  "t": "bold",
                  "v": "นับว่าโพสต์แล้วเมื่อเห็นคลิปบนเพจจริงเท่านั้น"
                },
                {
                  "t": "text",
                  "v": " ถ้ายังไม่เห็น การ์ดงานจะบอกว่า “ยังยืนยันไม่ได้ว่าคลิปขึ้นเพจ” ให้เช็กเพจก่อนกดลองใหม่ ระบบไม่โพสต์ซ้ำเอง "
                },
                {
                  "t": "ver",
                  "v": "1.7.63"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "บทพูดของ"
                },
                {
                  "t": "bold",
                  "v": "สินค้าที่ข้อมูลน้อย"
                },
                {
                  "t": "text",
                  "v": " ใช้ข้อความบนฉลาก เปลี่ยนประโยคไม่ซ้ำกันทุกสินค้า และ"
                },
                {
                  "t": "bold",
                  "v": "ไม่พูดว่า “ของแท้” หรือ “อร่อย” ถ้าร้านไม่ได้เขียนไว้"
                },
                {
                  "t": "text",
                  "v": " "
                },
                {
                  "t": "ver",
                  "v": "1.7.63"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "คลิป"
                },
                {
                  "t": "bold",
                  "v": "สินค้าล้วน"
                },
                {
                  "t": "text",
                  "v": "จบที่ตัวสินค้า ไม่มีมือโผล่มาชี้ตอนท้าย "
                },
                {
                  "t": "ver",
                  "v": "1.7.62"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "โพสต์รูปลงเพจ Facebook ไม่พลาดเมื่อมีหน้าต่างแจ้งเตือนของ Facebook เด้งขึ้นมา "
                },
                {
                  "t": "ver",
                  "v": "1.7.62"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "ใช้คลิป / รูปของฉัน"
                },
                {
                  "t": "text",
                  "v": ": ถ้ายังไม่ได้ใส่ลิงก์ Shopee ระบบเตือนตอนกดสร้างงาน และขั้นเนื้อหาและสไตล์ซ่อนพรีเซนเตอร์กับ Prompt ที่ไม่ได้ใช้ "
                },
                {
                  "t": "ver",
                  "v": "1.7.64"
                }
              ]
            ]
          },
          {
            "title": "โพสต์และสร้างคลิปเสถียรขึ้น (v1.7.57 – v1.7.61)",
            "items": [
              [
                {
                  "t": "text",
                  "v": "Facebook Reels "
                },
                {
                  "t": "bold",
                  "v": "กดปุ่ม Post ได้ถูกต้อง"
                },
                {
                  "t": "text",
                  "v": " เมื่อ Facebook เปลี่ยนหน้าสร้าง Reels เป็นแบบเต็มหน้า และไม่กดเมนู “Edit › Settings” ผิดเป็นตัวแก้ปกแล้ว "
                },
                {
                  "t": "ver",
                  "v": "1.7.57–1.7.59"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "Google Flow ถามว่าจะใช้ความยาว 3–10 วินาทีแบบไหน "
                },
                {
                  "t": "bold",
                  "v": "ระบบตอบให้เอง"
                },
                {
                  "t": "text",
                  "v": " และถ้า Flow ยังขึ้นข้อผิดพลาดหลังลองใหม่ 2 ครั้ง งานจะหยุดทันทีพร้อมเหตุผลภาษาไทย ไม่ค้างรอ 10 นาที "
                },
                {
                  "t": "ver",
                  "v": "1.7.57"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "Meta AI ขึ้น “Something went wrong” "
                },
                {
                  "t": "bold",
                  "v": "หยุดแล้วลองใหม่ทันที"
                },
                {
                  "t": "text",
                  "v": " ไม่รอ 5 นาที "
                },
                {
                  "t": "ver",
                  "v": "1.7.58"
                },
                {
                  "t": "text",
                  "v": " และถ้าหน้า Meta AI ค้างอยู่ที่หน้ากำลังโหลด ระบบ"
                },
                {
                  "t": "bold",
                  "v": "รีโหลดหน้าให้เอง"
                },
                {
                  "t": "text",
                  "v": " "
                },
                {
                  "t": "ver",
                  "v": "1.7.60"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "รูปปก: ถ้า Gemini ยังวาดไม่เสร็จ ระบบ"
                },
                {
                  "t": "bold",
                  "v": "รอเพิ่มและลองใหม่ 1 ครั้ง"
                },
                {
                  "t": "text",
                  "v": " ถ้ายังไม่ได้จะใช้ภาพจากคลิปเป็นปก พร้อมหมายเหตุบนการ์ดงาน "
                },
                {
                  "t": "ver",
                  "v": "1.7.60"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "ChatGPT "
                },
                {
                  "t": "bold",
                  "v": "อัปโหลดรูปอ้างอิงไม่สำเร็จ"
                },
                {
                  "t": "text",
                  "v": " ระบบกดลองใหม่ 1 ครั้ง แล้วสลับไปทำรูปด้วย Gemini ทันที ไม่เสียเวลารอ 3 นาที "
                },
                {
                  "t": "ver",
                  "v": "1.7.61"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "ทำรูปด้วยคีย์ Gemini "
                },
                {
                  "t": "bold",
                  "v": "ข้ามคีย์ที่ติดโควตาไปเลย"
                },
                {
                  "t": "text",
                  "v": " ไม่เสียเวลาลองซ้ำ "
                },
                {
                  "t": "ver",
                  "v": "1.7.57"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "งานแบบ "
                },
                {
                  "t": "bold",
                  "v": "ดาวน์โหลดอย่างเดียว"
                },
                {
                  "t": "text",
                  "v": " หรือ "
                },
                {
                  "t": "bold",
                  "v": "Shopee ส่งเอง"
                },
                {
                  "t": "text",
                  "v": " ไม่ต้องรอรอบของตารางโพสต์แล้ว "
                },
                {
                  "t": "ver",
                  "v": "1.7.61"
                }
              ]
            ]
          },
          {
            "title": "หน้าจอบอกสถานะชัดขึ้น (v1.7.57 – v1.7.61)",
            "items": [
              [
                {
                  "t": "text",
                  "v": "การ์ดบัญชี Google Flow "
                },
                {
                  "t": "bold",
                  "v": "บอกสถานะล็อกอินจริง"
                },
                {
                  "t": "text",
                  "v": ": ป้ายแดง “ยังไม่ได้ล็อกอิน” หรือ “หลุดจากระบบ ต้องล็อกอินใหม่” และกดอ่านเครดิตบัญชีที่ยังไม่ล็อกอินจะบอกทันทีโดยไม่เปิด Chrome "
                },
                {
                  "t": "ver",
                  "v": "1.7.61"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "Google Flow "
                },
                {
                  "t": "bold",
                  "v": "ทุกบัญชีเครดิตหมด"
                },
                {
                  "t": "text",
                  "v": " งาน Flow ถัดไปมีหมายเหตุบอกว่ารอเครดิตอยู่ ไม่ดูเหมือนงานค้าง "
                },
                {
                  "t": "ver",
                  "v": "1.7.58"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "หมายเหตุของงานที่สำเร็จหรือกำลังทำ แสดงเป็น"
                },
                {
                  "t": "bold",
                  "v": "กล่องสีส้ม “หมายเหตุ”"
                },
                {
                  "t": "text",
                  "v": " กล่องสีแดงใช้เฉพาะงานที่ล้มเหลว "
                },
                {
                  "t": "ver",
                  "v": "1.7.58"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "งานคลิป + รูปโฆษณา การ์ดขึ้น "
                },
                {
                  "t": "bold",
                  "v": "“กำลังทำรูปโฆษณา”"
                },
                {
                  "t": "text",
                  "v": " ระหว่างทำรูปหลังโพสต์คลิปแล้ว จนรูปเสร็จ "
                },
                {
                  "t": "ver",
                  "v": "1.7.61"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "หน้าสร้างงาน"
                },
                {
                  "t": "bold",
                  "v": "จำเครื่องมือสร้างวิดีโอและความยาวคลิป"
                },
                {
                  "t": "text",
                  "v": "ที่เลือกไว้ในงานล่าสุด ไม่กลับไปค่าเริ่มต้นเอง "
                },
                {
                  "t": "ver",
                  "v": "1.7.58"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "ปุ่มลบงานและลบเพจ "
                },
                {
                  "t": "bold",
                  "v": "บอกเหตุผลจริง"
                },
                {
                  "t": "text",
                  "v": "เมื่อลบไม่ได้ (เช่น งานยังทำอยู่) แทนคำว่า Delete failed "
                },
                {
                  "t": "ver",
                  "v": "1.7.57"
                }
              ]
            ]
          },
          {
            "title": "ซื้อและต่ออายุ License ในโปรแกรม",
            "items": [
              [
                {
                  "t": "text",
                  "v": "ปุ่มใหม่ "
                },
                {
                  "t": "bold",
                  "v": "ซื้อ / ต่ออายุ"
                },
                {
                  "t": "text",
                  "v": " ในหน้า License & เครื่อง และหน้าเปิดใช้งาน จ่ายด้วยบัตรหรือ PromptPay ผ่าน Stripe ได้เอง ไม่ต้องรอทีมงาน "
                },
                {
                  "t": "ver",
                  "v": "1.7.51"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "ต่ออายุคีย์เดิม"
                },
                {
                  "t": "text",
                  "v": " วันที่จ่ายต่อจากวันหมดอายุเดิม วันที่เหลือไม่หาย และไม่ต้องเปลี่ยนคีย์ "
                },
                {
                  "t": "ver",
                  "v": "1.7.51"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "ซื้อคีย์ใหม่แล้ว "
                },
                {
                  "t": "bold",
                  "v": "ได้คีย์ทั้งบนหน้าเว็บและทางอีเมล"
                },
                {
                  "t": "text",
                  "v": " ที่กรอกตอนจ่ายเงิน"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "คีย์เหลือไม่เกิน 7 วัน โปรแกรม "
                },
                {
                  "t": "bold",
                  "v": "เตือนวันละครั้ง"
                },
                {
                  "t": "text",
                  "v": " พร้อมปุ่มต่ออายุ "
                },
                {
                  "t": "ver",
                  "v": "1.7.51"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "เช็กวันหมดอายุ หรือลืมคีย์"
                },
                {
                  "t": "text",
                  "v": " ได้เองที่หน้าเว็บ "
                },
                {
                  "t": "mono",
                  "v": "zenflowai.reelflow-studio.workers.dev/key"
                },
                {
                  "t": "text",
                  "v": " ดูสถานะคีย์และสิทธิ์ย้ายเครื่องที่เหลือ หรือขอส่งคีย์เข้าอีเมลที่ใช้ซื้อ"
                }
              ]
            ]
          },
          {
            "title": "สร้างคลิปเสถียรขึ้น",
            "items": [
              [
                {
                  "t": "bold",
                  "v": "คลิปสั้น 10 วินาที"
                },
                {
                  "t": "text",
                  "v": " เลือกได้ทั้ง Google Flow และ Meta AI ทั้งในหน้าตั้งค่าและทีละงาน บทพูดและจังหวะภาพปรับให้พอดี 10 วินาที (Meta AI ทำคลิปเดียวไม่ต้องต่อ)"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "เลือกความยาวคลิป Meta AI 15 / 20 วินาทีได้ทีละงาน"
                },
                {
                  "t": "text",
                  "v": " ในหน้าสร้างงานและสร้างงานแบบชุด ชื่อรูปแบบคลิปบอกความยาวจริงตามที่เลือก "
                },
                {
                  "t": "ver",
                  "v": "1.7.53–1.7.54"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "เสียงพากย์"
                },
                {
                  "t": "bold",
                  "v": "ใช้คำที่เข้ากับประเภทสินค้า"
                },
                {
                  "t": "text",
                  "v": " เช่น สกินแคร์ ของใช้ในครัว อาหารสัตว์ ไม่ปิดท้ายว่า “ใช้งานง่าย” ทุกคลิป และไม่พูดสรรพคุณที่ร้านไม่ได้เขียนไว้ "
                },
                {
                  "t": "ver",
                  "v": "1.7.56"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "Meta AI "
                },
                {
                  "t": "bold",
                  "v": "ไม่ยอมใช้รูปพรีเซนเตอร์"
                },
                {
                  "t": "text",
                  "v": " (มองว่าเป็นภาพคนจริง) ระบบเปิดแชตใหม่แล้ว"
                },
                {
                  "t": "bold",
                  "v": "ส่งรูปซ้ำ 1 ครั้ง"
                },
                {
                  "t": "text",
                  "v": " ถ้ายังไม่ยอมจะทำ"
                },
                {
                  "t": "bold",
                  "v": "คลิปโชว์สินค้าอย่างเดียว"
                },
                {
                  "t": "text",
                  "v": "ให้แทน งานไม่ล้ม และหน้าเว็บ Meta AI โหลดช้าก็ไม่ทำให้งานล้มแล้ว (ดูบทที่ 11) "
                },
                {
                  "t": "ver",
                  "v": "1.7.55"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "เปิดหน้า ChatGPT ไม่ขึ้นภายใน 60 วินาที ระบบ "
                },
                {
                  "t": "bold",
                  "v": "สลับไปทำรูปด้วย Gemini แทน"
                },
                {
                  "t": "text",
                  "v": " งานไม่ล้ม "
                },
                {
                  "t": "ver",
                  "v": "1.7.52"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "ตัวเลือกใหม่ "
                },
                {
                  "t": "bold",
                  "v": "ให้ AI ช่วยหาปุ่มเมื่อเว็บเปลี่ยนหน้าตา"
                },
                {
                  "t": "text",
                  "v": " ใน LLM และคีย์ AI ช่วยให้งานไม่ล้มเมื่อ Google Flow, Meta AI, ChatGPT หรือ Gemini ปรับหน้าเว็บ "
                },
                {
                  "t": "ver",
                  "v": "1.7.53"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "วิดีโอ AI "
                },
                {
                  "t": "bold",
                  "v": "ไม่วาดตัวหนังสือไทยบนคลิป"
                },
                {
                  "t": "text",
                  "v": " แล้ว (เคยออกมาเป็นตัวอักษรเพี้ยน) และรูปสินค้าส่งถึง Meta AI ครบ "
                },
                {
                  "t": "ver",
                  "v": "1.7.49–1.7.50"
                }
              ]
            ]
          },
          {
            "title": "ตรวจงานและขอความช่วยเหลือ",
            "items": [
              [
                {
                  "t": "text",
                  "v": "กด "
                },
                {
                  "t": "bold",
                  "v": "อนุมัติให้โพสต์"
                },
                {
                  "t": "text",
                  "v": " แล้วไม่ผ่าน จะ "
                },
                {
                  "t": "bold",
                  "v": "ขึ้นกล่องแจ้งเตือนบอกสาเหตุ"
                },
                {
                  "t": "text",
                  "v": " ทันที (เช่น แก้แคปชันแล้วยังไม่ได้บันทึก) "
                },
                {
                  "t": "ver",
                  "v": "1.7.51"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "งานที่อนุมัติแล้ว "
                },
                {
                  "t": "bold",
                  "v": "ยังแก้แคปชันและรายละเอียดได้"
                },
                {
                  "t": "text",
                  "v": " โดยไม่ต้องอนุมัติใหม่ "
                },
                {
                  "t": "ver",
                  "v": "1.7.50"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "ส่งไฟล์ให้ทีมงานแล้ว "
                },
                {
                  "t": "bold",
                  "v": "ทีมงานได้รับแจ้งทันที ไม่ต้องส่งเลขเคสทาง LINE"
                },
                {
                  "t": "text",
                  "v": " และใส่ช่องทางติดต่อกลับได้ (ไม่บังคับ) "
                },
                {
                  "t": "ver",
                  "v": "1.7.54"
                }
              ]
            ]
          },
          {
            "title": "Meta AI และคุณภาพวิดีโอสินค้า",
            "items": [
              [
                {
                  "t": "bold",
                  "v": "เลือกความยาวคลิป Meta AI ได้ 15 หรือ 20 วินาที"
                },
                {
                  "t": "text",
                  "v": " ในหน้าตั้งค่าเริ่มต้น & โพสต์ "
                },
                {
                  "t": "ver",
                  "v": "1.7.47"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "คลิป Meta 15 วิ สร้างแบบ "
                },
                {
                  "t": "bold",
                  "v": "10 + 5 วินาที"
                },
                {
                  "t": "text",
                  "v": " ตรงความยาวที่เลือก ไม่ตัดจบกลางเสียง และพาร์ทที่ 2 ต่อเนื่องไม่ซ้ำพาร์ทแรก "
                },
                {
                  "t": "ver",
                  "v": "1.7.47"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "คลิปตรงกับสินค้าจริงมากขึ้น"
                },
                {
                  "t": "text",
                  "v": " รูปสินค้าที่มีหลายสีจะตัดโฟกัสใช้แค่ 1 สีอัตโนมัติ "
                },
                {
                  "t": "ver",
                  "v": "1.7.47"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "แก้โหมด "
                },
                {
                  "t": "bold",
                  "v": "“สินค้าล้วน” (ไม่ใช้พรีเซนเตอร์)"
                },
                {
                  "t": "text",
                  "v": " ไม่มีพรีเซนเตอร์ปรากฏในคลิปแล้ว "
                },
                {
                  "t": "ver",
                  "v": "1.7.47"
                }
              ]
            ]
          },
          {
            "title": "Google Flow และความเร็วในการสลับบัญชี",
            "items": [
              [
                {
                  "t": "text",
                  "v": "แก้ปัญหา Google Flow เครดิตไม่พอแล้วรอนาน 10 นาที: ระบบตรวจพบตามระดับคุณภาพ "
                },
                {
                  "t": "bold",
                  "v": "แจ้งทันทีว่าเครดิตไม่พอและสลับไปบัญชีสำรองให้อัตโนมัติ"
                },
                {
                  "t": "text",
                  "v": " "
                },
                {
                  "t": "ver",
                  "v": "1.7.46"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "รองรับการสลับ "
                },
                {
                  "t": "bold",
                  "v": "Google Flow ↔ Meta AI"
                },
                {
                  "t": "text",
                  "v": " อัตโนมัติตามบัญชีที่ล็อกอินไว้ พร้อมจัดการบัญชีสำรองหลายบัญชีในพูล"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "กดยอมรับหน้าต่าง “Rights to use this image” ของ Google Flow ให้อัตโนมัติ"
                }
              ]
            ]
          },
          {
            "title": "ตัวช่วยตั้งค่าเริ่มต้นและคลังบทพูด",
            "items": [
              [
                {
                  "t": "bold",
                  "v": "ตัวช่วยตั้งค่าเริ่มต้น 4 ขั้น (Setup Wizard)"
                },
                {
                  "t": "text",
                  "v": " พาตั้งค่าทีละขั้นตั้งแต่ License, AI สร้างคลิป, ช่องทางโพสต์ จนพร้อมใช้งาน เปิดซ้ำได้ทุกเมื่อ "
                },
                {
                  "t": "ver",
                  "v": "1.7.45"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "เพิ่มหมวด "
                },
                {
                  "t": "bold",
                  "v": "บทพูด"
                },
                {
                  "t": "text",
                  "v": " ในเมนู "
                },
                {
                  "t": "bold",
                  "v": "คลังตั้งต้น"
                },
                {
                  "t": "text",
                  "v": " กำหนดสไตล์บทพากย์ไทยของตัวเอง (คำทักทาย น้ำเสียง คำที่ห้ามพูด) และตั้งเป็นค่าเริ่มต้นได้ "
                },
                {
                  "t": "ver",
                  "v": "1.7.45"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "Ctrl + K"
                },
                {
                  "t": "text",
                  "v": " ค้นหาได้ทั้งเมนูและช่องตั้งค่าทุกหน้าทันที"
                }
              ]
            ]
          },
          {
            "title": "ตารางโพสต์รายวันและตรวจคลิปก่อนโพสต์",
            "items": [
              [
                {
                  "t": "bold",
                  "v": "ตารางโพสต์รายวัน"
                },
                {
                  "t": "text",
                  "v": " ทยอยโพสต์คลิปตามรอบเวลา (เช่น 08:00, 12:00, 18:00, 20:30) แยกตามช่องทาง ถ้าปิดคอมตอนถึงรอบ คลิปจะเลื่อนไปรอบถัดไปไม่ลงรวดเดียว "
                },
                {
                  "t": "ver",
                  "v": "1.7.45"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "สวิตช์ตรวจคลิปก่อนโพสต์"
                },
                {
                  "t": "text",
                  "v": " เลือกเปิดได้ในหน้าช่องทางโพสต์ (ปิดไว้เป็นค่าเริ่มต้น) เมื่อเปิด คลิปใหม่จะไปรอในคิวงาน › รอตรวจ "
                },
                {
                  "t": "ver",
                  "v": "1.7.45"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "หน้าต่างตรวจงาน "
                },
                {
                  "t": "bold",
                  "v": "แสดงรูปสินค้าจริงข้างคลิปวิดีโอ"
                },
                {
                  "t": "text",
                  "v": " เทียบสี รูปทรง และโลโก้ก่อนกดอนุมัติได้ชัดเจน "
                },
                {
                  "t": "ver",
                  "v": "1.7.45"
                }
              ]
            ]
          },
          {
            "title": "รายงานยอดขายแยกตามสินค้า",
            "items": [
              [
                {
                  "t": "text",
                  "v": "เมนูใหม่ "
                },
                {
                  "t": "bold",
                  "v": "รายงานยอดขาย"
                },
                {
                  "t": "text",
                  "v": " ในหมวดงานและคลังสื่อ รวมยอดดู ไลก์ คอมเมนต์ แชร์ จาก Facebook, Instagram, Threads และ YouTube Shorts "
                },
                {
                  "t": "ver",
                  "v": "1.7.45"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "ดึง "
                },
                {
                  "t": "bold",
                  "v": "ออเดอร์ ยอดขาย และค่าคอมมิชชันจาก Shopee Affiliate"
                },
                {
                  "t": "text",
                  "v": " (เมื่อเชื่อม Shopee Open API) แสดงแยกตามรายสินค้า พร้อมกางดูสถิติรายโพสต์ "
                },
                {
                  "t": "ver",
                  "v": "1.7.45"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "แสดงสรุป "
                },
                {
                  "t": "bold",
                  "v": "ผลลัพธ์ 30 วันล่าสุด"
                },
                {
                  "t": "text",
                  "v": " บนหน้าแรกพร้อมลิงก์กดเข้าไปดูรายงานเต็มทันที "
                },
                {
                  "t": "ver",
                  "v": "1.7.45"
                }
              ]
            ]
          },
          {
            "title": "ช่วยเหลือใน 1 คลิกและการอัปเดต",
            "items": [
              [
                {
                  "t": "bold",
                  "v": "ส่งไฟล์ให้ทีมงานได้ในคลิกเดียว"
                },
                {
                  "t": "text",
                  "v": " ในหน้าตรวจเครื่อง / ช่วยเหลือ ตัดคีย์ API โทเคน คุกกี้ อีเมล และเบอร์โทรออกอัตโนมัติ อัปโหลดแล้วได้ "
                },
                {
                  "t": "bold",
                  "v": "เลขเคส"
                },
                {
                  "t": "text",
                  "v": " ไว้อ้างอิง "
                },
                {
                  "t": "ver",
                  "v": "1.7.45"
                }
              ],
              [
                {
                  "t": "text",
                  "v": "ตรวจเครื่องครบ "
                },
                {
                  "t": "bold",
                  "v": "6 รายการ"
                },
                {
                  "t": "text",
                  "v": " (เบราว์เซอร์, FFmpeg, ADB, พื้นที่ดิสก์, อินเทอร์เน็ต, โฟลเดอร์เก็บผลงาน) พร้อมผลชัดเจน "
                },
                {
                  "t": "ver",
                  "v": "1.7.45"
                }
              ],
              [
                {
                  "t": "bold",
                  "v": "หมายเหตุผู้ใช้ v1.7.25 หรือเก่ากว่า:"
                },
                {
                  "t": "text",
                  "v": " หากกดอัปเดตแล้วตัวติดตั้งไม่เปิด ให้ทัก LINE "
                },
                {
                  "t": "bold",
                  "v": "@845lmspf"
                },
                {
                  "t": "text",
                  "v": " เพื่อรับลิงก์ตัวติดตั้งเวอร์ชันล่าสุดมาติดตั้งทับ "
                },
                {
                  "t": "ver",
                  "v": "1.7.47"
                }
              ]
            ]
          }
        ]
      }
    ]
  }
];
