export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "zf-theme";
export const THEME_COLORS: Record<Theme, string> = { dark: "#09090b", light: "#f7f7f9" };

/** Runs in <head> before the first paint, so a visitor who chose light never sees a dark flash. */
export const THEME_INIT_SCRIPT = `try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="light"){document.documentElement.dataset.theme="light";document.querySelector('meta[name="theme-color"]')?.setAttribute("content","${THEME_COLORS.light}")}}catch(e){}`;
