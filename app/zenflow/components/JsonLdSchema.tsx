import {
  ANDROID_DOWNLOAD_URL,
  ANDROID_VERSION,
  APP_VERSION,
  DOWNLOAD_URL,
  FACEBOOK_PAGE_URL,
  FAQ_ENTRIES,
  LINE_SUPPORT_URL,
  SITE_URL,
} from "../content";

/**
 * Structured data (JSON-LD) for Google Search rich results:
 * Organization + SoftwareApplication (Windows & Android) + FAQPage.
 * All versions, URLs, and FAQ items are derived from content.ts so they never drift.
 */
export function JsonLdSchema() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "ZenFlowAI",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/zenflow-logo.jpg`,
        sameAs: [FACEBOOK_PAGE_URL, LINE_SUPPORT_URL],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#software-windows`,
        name: "ZenFlowAI (Windows)",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Windows 10, Windows 11",
        softwareVersion: APP_VERSION.replace(/^v/i, ""),
        url: `${SITE_URL}/`,
        downloadUrl: DOWNLOAD_URL,
        image: `${SITE_URL}/og-image.png`,
        description:
          "โปรแกรมช่วยทำคอนเทนต์ Affiliate และโพสต์อัตโนมัติ 6 ช่องทาง (Facebook, TikTok, Instagram, YouTube Shorts, Threads, Shopee Video) พร้อมเสียงพากย์ไทย AI และ Creative Studio",
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "THB",
          lowPrice: "290",
          highPrice: "999",
          offerCount: "4",
        },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "MobileApplication",
        "@id": `${SITE_URL}/#software-android`,
        name: "ZenFlowAI Mobile (Android)",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Android 8.0+",
        softwareVersion: ANDROID_VERSION.replace(/^v/i, ""),
        url: `${SITE_URL}/#download-android`,
        downloadUrl: ANDROID_DOWNLOAD_URL,
        image: `${SITE_URL}/og-image.png`,
        description:
          "แอปมือถือ Android สร้างคลิปพากย์ไทย 10–30 วินาที รูปโฆษณา 9:16 และจัดคิวโพสต์ Affiliate 6 ช่องทาง ผูกสินค้า Shopee & TikTok Shop จากมือถือ",
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "THB",
          lowPrice: "290",
          highPrice: "999",
          offerCount: "4",
        },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ_ENTRIES.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  // Escape '<' so closing </script> can never break out of the script element.
  const safeJson = JSON.stringify(graph).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  );
}
