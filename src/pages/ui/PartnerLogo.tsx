import type { CSSProperties } from 'react';

type PartnerLogoProps = {
  src: string;
  alt: string;
  height: number;
  style?: CSSProperties;
};

/** Partner mark with a fixed CSS height. */
export function PartnerLogo({ src, alt, height, style }: PartnerLogoProps) {
  return <img src={src} alt={alt} style={{ height, width: 'auto', ...style }} />;
}
