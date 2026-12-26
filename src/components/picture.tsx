/* eslint-disable @next/next/no-img-element -- static export: the sizes are made ahead by scripts/pictures.py */
import type { CSSProperties } from "react";
import data from "@/data/pictures.json";

export type PictureName = keyof typeof data;

type Props = {
  name: PictureName;
  /** Width on screen, so the browser takes the smallest picture that is sharp enough. */
  sizes: string;
  alt?: string;
  className?: string;
  style?: CSSProperties;
  eager?: boolean;
};

export function Picture({ name, sizes, alt = "", className, style, eager }: Props) {
  const { w, h, sizes: widths } = data[name];
  const file = (width: number) => `/work/${name}-${width}.webp`;

  return (
    <img
      src={file(widths[widths.length - 1])}
      srcSet={widths.map((width) => `${file(width)} ${width}w`).join(", ")}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      className={className}
      style={style}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
    />
  );
}
