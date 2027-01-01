"use client";

import Script from "next/script";
import { useEffect } from "react";
import {
  ANDROID_DOWNLOAD_URL,
  DOWNLOAD_URL,
  LINE_SUPPORT_URL,
  SHOP_URL,
} from "../content";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

// Public client-side Cloudflare Web Analytics beacon token for zenflowai.reelflow-studio.workers.dev
const DEFAULT_CF_BEACON_TOKEN = "e1a2ccc0318b407497995ef69f8ee288";
const CF_BEACON_TOKEN = (process.env.NEXT_PUBLIC_CF_BEACON_TOKEN || DEFAULT_CF_BEACON_TOKEN).trim();
const META_PIXEL_ID = (process.env.NEXT_PUBLIC_META_PIXEL_ID || "").trim();
const VALID_PIXEL_ID = /^\d{6,24}$/.test(META_PIXEL_ID) ? META_PIXEL_ID : "";
const VALID_CF_TOKEN = /^[a-f0-9]{16,64}$/i.test(CF_BEACON_TOKEN) ? CF_BEACON_TOKEN : "";

/**
 * Privacy-respecting visitor analytics & conversion tracking:
 * - Cloudflare Web Analytics (cookieless) when NEXT_PUBLIC_CF_BEACON_TOKEN is configured.
 * - Meta Pixel (PageView + Lead / InitiateCheckout / Contact events) when NEXT_PUBLIC_META_PIXEL_ID is configured.
 */
export function SiteAnalytics() {
  useEffect(() => {
    if (!VALID_PIXEL_ID) return;

    const onDocumentClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target.closest("a") : null;
      if (!target || typeof window.fbq !== "function") return;
      const href = target.getAttribute("href") || "";
      if (!href) return;

      if (href === DOWNLOAD_URL || href.endsWith(".exe")) {
        window.fbq("track", "Lead", { content_name: "ZenFlowAI Windows Trial" });
      } else if (href === ANDROID_DOWNLOAD_URL || href.endsWith(".apk")) {
        window.fbq("track", "Lead", { content_name: "ZenFlowAI Android APK" });
      } else if (href.startsWith(`${SHOP_URL}/buy`)) {
        window.fbq("track", "InitiateCheckout", { content_name: href });
      } else if (href === LINE_SUPPORT_URL || href.includes("line.me") || href.includes("lin.ee")) {
        window.fbq("track", "Contact", { content_name: "LINE @845lmspf" });
      }
    };

    document.addEventListener("click", onDocumentClick);
    return () => document.removeEventListener("click", onDocumentClick);
  }, []);

  return (
    <>
      {VALID_CF_TOKEN && (
        <Script
          id="cf-web-analytics"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          strategy="afterInteractive"
          data-cf-beacon={JSON.stringify({ token: VALID_CF_TOKEN })}
        />
      )}

      {VALID_PIXEL_ID && (
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${VALID_PIXEL_ID}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}
