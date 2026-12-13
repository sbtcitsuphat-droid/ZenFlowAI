import Image from "next/image";
import { assetUrl } from "../content";

interface TepylixBadgeProps {
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  xs: {
    wrap: "rounded-full px-2.5 py-0.5",
    imgClass: "h-4 w-auto",
    width: 68,
    height: 19,
  },
  sm: {
    wrap: "rounded-full px-2.5 py-1",
    imgClass: "h-4 w-auto",
    width: 68,
    height: 19,
  },
  md: {
    wrap: "rounded-xl px-3.5 py-1.5",
    imgClass: "h-5 w-auto",
    width: 88,
    height: 25,
  },
  lg: {
    wrap: "rounded-2xl px-4 py-2",
    imgClass: "h-7 w-auto",
    width: 120,
    height: 34,
  },
} as const;

export function TepylixBadge({ size = "sm", className = "" }: TepylixBadgeProps) {
  const preset = SIZE_MAP[size];

  return (
    <span className={`tpx-light-badge ${preset.wrap} ${className}`}>
      <Image
        src={assetUrl("/tepylix-logo.png")}
        alt="TEPYLIX"
        width={preset.width}
        height={preset.height}
        className={`${preset.imgClass} select-none object-contain`}
      />
    </span>
  );
}
