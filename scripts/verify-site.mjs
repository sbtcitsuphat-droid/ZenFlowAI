import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "out");
const PUBLIC_DIR = path.join(ROOT, "public");
const args = new Set(process.argv.slice(2));
const checkLive = args.has("--live");
const urlArg = process.argv.find((a) => a.startsWith("--url="));
const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");
const LIVE_SITE_URL = (
  urlArg ? urlArg.slice(6) : "https://zenflowai.reelflow-studio.workers.dev"
).replace(/\/+$/, "");
const R2_PUBLIC_URL = "https://pub-3ac1f53135e1429db9c3d3a0bd540314.r2.dev";
const CF_MAX_FILE_BYTES = 25 * 1024 * 1024;

let failures = 0;

function pass(label, detail = "") {
  console.log(`PASS  ${label}${detail ? ` — ${detail}` : ""}`);
}

function fail(label, detail = "") {
  failures += 1;
  console.error(`FAIL  ${label}${detail ? ` — ${detail}` : ""}`);
}

function assertExists(filePath, label, { allowEmpty = false } = {}) {
  if (!fs.existsSync(filePath)) {
    fail(label, `missing ${path.relative(ROOT, filePath)}`);
    return false;
  }
  const stat = fs.statSync(filePath);
  if (!allowEmpty && stat.isFile() && stat.size === 0) {
    fail(label, `empty file ${path.relative(ROOT, filePath)}`);
    return false;
  }
  pass(label);
  return true;
}

function extractConst(content, name) {
  const match = content.match(new RegExp(`export const ${name}\\s*=\\s*[\\r\\n\\s]*"([^"]+)"`));
  return match ? match[1] : null;
}

async function checkOfflineBuild() {
  console.log("=== Phase 1: Static Export & Asset Verification ===");
  if (!fs.existsSync(OUT_DIR)) {
    fail("out/ directory", "run `npm run build` first");
    return {};
  }

  const requiredOutFiles = [
    "index.html",
    "manual.html",
    "free.html",
    "key.html",
    "privacy.html",
    "terms.html",
    "404.html",
    "_headers",
    "robots.txt",
    "sitemap.xml",
    "og-image.png",
    path.join(".well-known", "security.txt"),
    "ZenFlowAI_User_Manual_TH.pdf",
    "ZenFlowAI_AI_Quota_Estimate_v1.9.0_TH.pdf",
    "ZenFlowAI_Details_Pricing_v1.9.0_TH.pdf",
    "ZenFlowAI_Error_Support_Guide_v1.9.0_TH.pdf",
    "ZenFlowAI_Sales_Summary_v1.9.0_TH.pdf",
    "zenflow-logo.jpg",
    "zenflow-wordmark.png",
    path.join("line", "add-friend-th.png"),
    path.join("line", "qr-845lmspf.png"),
    path.join("showcase", "promo-zfa100.jpg"),
    path.join("windows", "smartscreen", "step1_more_info.jpg"),
    path.join("windows", "smartscreen", "step2_run_anyway.jpg"),
    path.join("mobile", "playprotect", "step1_profile.jpg"),
    path.join("mobile", "playprotect", "step2_menu.jpg"),
    path.join("mobile", "playprotect", "step3_gear.jpg"),
    path.join("mobile", "playprotect", "step4_toggle_on.jpg"),
    path.join("mobile", "playprotect", "step5_pause_confirm.jpg"),
    path.join("mobile", "playprotect", "step6_paused_state.jpg"),
    path.join("mobile", "playprotect", "step7_install_prompt.jpg"),
  ];
  for (const rel of requiredOutFiles) {
    assertExists(path.join(OUT_DIR, rel), `out/${rel}`);
  }
  assertExists(path.join(OUT_DIR, ".nojekyll"), "out/.nojekyll", { allowEmpty: true });

  const indexHtml = fs.readFileSync(path.join(OUT_DIR, "index.html"), "utf8");
  const manualHtml = fs.readFileSync(path.join(OUT_DIR, "manual.html"), "utf8");
  const expectedNextPrefix = `${BASE_PATH}/_next/`;
  const expectedLogoPrefix = `${BASE_PATH}/zenflow-logo.jpg`;
  const unprefixedRe = BASE_PATH ? /(src|poster)="\/(showcase|manual|zenflow-|og-image)/ : null;
  if (
    indexHtml.includes(expectedNextPrefix) &&
    indexHtml.includes(expectedLogoPrefix) &&
    (!unprefixedRe || (!unprefixedRe.test(indexHtml) && !unprefixedRe.test(manualHtml)))
  ) {
    pass("basePath asset prefix", `HTML uses ${BASE_PATH || "/"} prefixes cleanly`);
  } else {
    fail("basePath asset prefix", `prefix mismatch for BASE_PATH=${BASE_PATH || "/"} in out/index.html or out/manual.html`);
  }

  let oversized = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (fs.statSync(full).size > CF_MAX_FILE_BYTES) oversized.push(path.relative(OUT_DIR, full));
    }
  };
  walk(OUT_DIR);
  if (oversized.length === 0) {
    pass("Cloudflare 25 MiB limit", "all files in out/ are under 25 MiB");
  } else {
    fail("Cloudflare 25 MiB limit", `oversized files: ${oversized.join(", ")}`);
  }

  const contentTs = fs.readFileSync(path.join(ROOT, "app", "zenflow", "content.ts"), "utf8");
  const manualDataTs = fs.readFileSync(path.join(ROOT, "app", "manual", "manualData.ts"), "utf8");

  const assetRefs = new Set();
  for (const source of [contentTs, manualDataTs]) {
    for (const match of source.matchAll(/"\/((?:manual|showcase)\/[^"]+)"/g)) {
      assetRefs.add(match[1]);
    }
  }

  let missingAssets = 0;
  for (const rel of assetRefs) {
    const inPublic = path.join(PUBLIC_DIR, rel);
    const inOut = path.join(OUT_DIR, rel);
    if (!fs.existsSync(inPublic) || !fs.existsSync(inOut)) {
      missingAssets += 1;
      fail("asset reference", `/${rel} missing in public/ or out/`);
    }
  }
  if (missingAssets === 0) {
    pass("referenced media & manual assets", `${assetRefs.size} unique files verified in public/ & out/`);
  }

  const headersFile = fs.readFileSync(path.join(PUBLIC_DIR, "_headers"), "utf8");
  const renderYaml = fs.readFileSync(path.join(ROOT, "render.yaml"), "utf8");
  for (const requiredHeader of [
    "Strict-Transport-Security",
    "Content-Security-Policy",
    "X-Frame-Options",
    "X-Content-Type-Options",
    "Permissions-Policy",
    "Cross-Origin-Opener-Policy",
    "Cross-Origin-Resource-Policy",
  ]) {
    if (headersFile.includes(requiredHeader) && renderYaml.includes(requiredHeader)) {
      pass(`security header (${requiredHeader})`);
    } else {
      fail(`security header (${requiredHeader})`, "missing in public/_headers or render.yaml");
    }
  }

  return {
    downloadUrl: extractConst(contentTs, "DOWNLOAD_URL"),
    androidDownloadUrl: extractConst(contentTs, "ANDROID_DOWNLOAD_URL"),
    shopUrl: extractConst(contentTs, "SHOP_URL"),
    lineUrl: extractConst(contentTs, "LINE_SUPPORT_URL"),
  };
}

// The site serves installers through /download, the manifests keep the r2.dev links: compare file names.
function fileName(url) {
  return new URL(url).pathname.split("/").pop();
}

async function checkRemoteUrl(url, { expectedStatuses = [200], followRedirects = true, checkRedirectHost = null } = {}) {
  const res = await fetch(url, {
    method: "HEAD",
    redirect: followRedirects ? "follow" : "manual",
    signal: AbortSignal.timeout(15000),
  });
  const okStatus = expectedStatuses.includes(res.status);
  if (!okStatus) {
    fail(url, `HTTP ${res.status}`);
    return;
  }
  if (checkRedirectHost) {
    const loc = res.headers.get("location") || "";
    if (!loc.startsWith(checkRedirectHost)) {
      fail(url, `unexpected redirect location: ${loc}`);
      return;
    }
  }
  pass(url, `HTTP ${res.status}`);
}

async function checkLiveEndpoints(meta) {
  console.log("\n=== Phase 2: Live Endpoint Verification ===");
  if (meta.downloadUrl) {
    await checkRemoteUrl(meta.downloadUrl, { expectedStatuses: [200] });
    try {
      const trialUrl = `${R2_PUBLIC_URL}/version-trial.json`;
      const res = await fetch(trialUrl, { signal: AbortSignal.timeout(15000) });
      if (res.ok) {
        const manifest = await res.json();
        if (manifest?.download_url && fileName(manifest.download_url) !== fileName(meta.downloadUrl)) {
          fail("version-trial.json sync", `website uses ${meta.downloadUrl} but R2 manifest points to ${manifest.download_url}`);
        } else {
          pass("version-trial.json sync", `matches DOWNLOAD_URL (v${manifest?.version || "?"})`);
        }
      }
    } catch (err) {
      fail("version-trial.json fetch", String(err));
    }
  } else {
    fail("DOWNLOAD_URL", "not found in content.ts");
  }

  if (meta.androidDownloadUrl) {
    await checkRemoteUrl(meta.androidDownloadUrl, { expectedStatuses: [200] });
    try {
      const mobileManifestUrl = `${R2_PUBLIC_URL}/mobile/manifest.json`;
      const res = await fetch(mobileManifestUrl, { signal: AbortSignal.timeout(15000) });
      if (res.ok) {
        const manifest = await res.json();
        if (manifest?.apk_url && fileName(manifest.apk_url) !== fileName(meta.androidDownloadUrl)) {
          fail("mobile/manifest.json sync", `website uses ${meta.androidDownloadUrl} but R2 manifest points to ${manifest.apk_url}`);
        } else {
          pass("mobile/manifest.json sync", `matches ANDROID_DOWNLOAD_URL (v${manifest?.version || "?"})`);
        }
      }
    } catch (err) {
      fail("mobile/manifest.json fetch", String(err));
    }
  } else {
    fail("ANDROID_DOWNLOAD_URL", "not found in content.ts");
  }

  if (meta.shopUrl) {
    for (const plan of ["1m", "3m", "6m", "life", "m1m", "m3m", "m6m", "mlife"]) {
      await checkRemoteUrl(`${meta.shopUrl}/buy?plan=${plan}`, {
        expectedStatuses: [302, 303],
        followRedirects: false,
        checkRedirectHost: "https://checkout.stripe.com/",
      });
    }
    for (const plan of ["3m", "life", "m3m", "mlife"]) {
      await checkRemoteUrl(`${meta.shopUrl}/buy?plan=${plan}&promo=ZFA100`, {
        expectedStatuses: [302, 303],
        followRedirects: false,
        checkRedirectHost: "https://checkout.stripe.com/",
      });
    }
    await checkRemoteUrl(`${meta.shopUrl}/buy?plan=m1m&promo=ZFA100`, {
      expectedStatuses: [400],
      followRedirects: false,
    });
  } else {
    fail("SHOP_URL", "not found in content.ts");
  }

  if (meta.lineUrl) {
    await checkRemoteUrl(meta.lineUrl, { expectedStatuses: [200, 301, 302] });
  }

  for (const route of [
    "/",
    "/manual",
    "/free",
    "/key",
    "/privacy",
    "/terms",
    "/robots.txt",
    "/sitemap.xml",
    "/og-image.png",
    "/zenflow-logo.jpg",
    "/line/add-friend-th.png",
    "/line/qr-845lmspf.png",
    "/showcase/promo-zfa100.jpg",
    "/manual/overview.jpg",
    "/.well-known/security.txt",
    "/ZenFlowAI_User_Manual_TH.pdf",
    "/ZenFlowAI_AI_Quota_Estimate_v1.9.0_TH.pdf",
    "/ZenFlowAI_Details_Pricing_v1.9.0_TH.pdf",
    "/ZenFlowAI_Error_Support_Guide_v1.9.0_TH.pdf",
    "/ZenFlowAI_Sales_Summary_v1.9.0_TH.pdf",
    "/manual/__next.manual.__PAGE__.txt",
    "/free/__next.free.__PAGE__.txt",
    "/key/__next.key.__PAGE__.txt",
  ]) {
    await checkRemoteUrl(`${LIVE_SITE_URL}${route}`, { expectedStatuses: [200] });
  }
  await checkRemoteUrl(`${R2_PUBLIC_URL}/showcase/beginner-v1.9.0b.mp4`, { expectedStatuses: [200] });
  await checkRemoteUrl(`${R2_PUBLIC_URL}/showcase/tutorial-v1.9.0b.mp4`, { expectedStatuses: [200] });
  await checkRemoteUrl(`${R2_PUBLIC_URL}/showcase/live-demo-v1.9.0b.mp4`, { expectedStatuses: [200] });
  await checkRemoteUrl(`${R2_PUBLIC_URL}/showcase/schedule-demo-v1.9.0b.mp4`, { expectedStatuses: [200] });
  await checkRemoteUrl(`${R2_PUBLIC_URL}/showcase/android-guide-v0.9.27b.mp4`, { expectedStatuses: [200] });
  await checkRemoteUrl(`${R2_PUBLIC_URL}/showcase/setup-gemini-v1.9.0b.mp4`, { expectedStatuses: [200] });
  await checkRemoteUrl(`${R2_PUBLIC_URL}/showcase/creative-studio-v1.9.0b.mp4`, { expectedStatuses: [200] });
  await checkRemoteUrl(`${R2_PUBLIC_URL}/showcase/batch-shopee-v1.9.0b.mp4`, { expectedStatuses: [200] });
  await checkRemoteUrl(`${R2_PUBLIC_URL}/showcase/license-move-v1.9.0b.mp4`, { expectedStatuses: [200] });
  await checkRemoteUrl(`${R2_PUBLIC_URL}/docs/ZenFlowAI_User_Manual_TH.pdf`, { expectedStatuses: [200] });
  await checkRemoteUrl(`${R2_PUBLIC_URL}/docs/ZenFlowAI_AI_Quota_Estimate_v1.9.0_TH.pdf`, { expectedStatuses: [200] });
  await checkRemoteUrl(`${R2_PUBLIC_URL}/docs/ZenFlowAI_Details_Pricing_v1.9.0_TH.pdf`, { expectedStatuses: [200] });
  await checkRemoteUrl(`${R2_PUBLIC_URL}/docs/ZenFlowAI_Error_Support_Guide_v1.9.0_TH.pdf`, { expectedStatuses: [200] });
  await checkRemoteUrl(`${R2_PUBLIC_URL}/docs/ZenFlowAI_Sales_Summary_v1.9.0_TH.pdf`, { expectedStatuses: [200] });
  await checkRemoteUrl(`${LIVE_SITE_URL}/nonexistent-qa-check-404`, { expectedStatuses: [404] });

  const isGitHubPages = new URL(LIVE_SITE_URL).hostname.endsWith(".github.io");
  const homeRes = await fetch(`${LIVE_SITE_URL}/`, { method: "HEAD", signal: AbortSignal.timeout(15000) });
  const headerChecks = isGitHubPages
    ? ["strict-transport-security"]
    : [
        "strict-transport-security",
        "content-security-policy",
        "x-frame-options",
        "x-content-type-options",
        "cross-origin-opener-policy",
      ];
  for (const hdr of headerChecks) {
    const val = homeRes.headers.get(hdr);
    if (!val) {
      fail(`live header (${hdr})`, "missing on live homepage");
    } else {
      pass(`live header (${hdr})`);
    }
  }
}

const meta = await checkOfflineBuild();
if (checkLive) {
  await checkLiveEndpoints(meta);
}

console.log(`\nVerification complete: ${failures} failure(s).`);
if (failures > 0) {
  process.exit(1);
}
