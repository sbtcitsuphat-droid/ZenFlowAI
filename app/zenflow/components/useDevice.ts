"use client";

import { useSyncExternalStore } from "react";

export type Device = "computer" | "android" | "ios";

const subscribeNever = () => () => {};

function readDevice(): Device {
  const ua = navigator.userAgent;
  if (/Android/i.test(ua)) return "android";
  // iPadOS introduces itself as a Mac, but no Mac has a touch screen.
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return "ios";
  return "computer";
}

export function useDevice(): Device {
  return useSyncExternalStore<Device>(subscribeNever, readDevice, () => "computer");
}
