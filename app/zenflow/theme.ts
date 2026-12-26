import { CHRISTMAS_THEME_END_ISO } from "./content";

export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "zf-theme";
export const THEME_COLORS: Record<Theme, string> = { dark: "#09090b", light: "#f7f7f9" };

/** Runs in <head> before the first paint, so a visitor who chose light never sees a dark flash. */
export const THEME_INIT_SCRIPT = `try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="light"){document.documentElement.dataset.theme="light";document.querySelector('meta[name="theme-color"]')?.setAttribute("content","${THEME_COLORS.light}")}}catch(e){}`;

/** Runs in <head> too: drops the Christmas look once its last day has passed. */
export const SEASON_INIT_SCRIPT = `if(Date.now()>Date.parse("${CHRISTMAS_THEME_END_ISO}"))document.documentElement.removeAttribute("data-season");`;
