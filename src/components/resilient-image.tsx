"use client";

import Image, { type ImageProps } from "next/image";
import { useState, type ReactNode } from "react";

export function ResilientImage({
  alt,
  fallback,
  fallbackClassName,
  ...props
}: ImageProps & {
  fallback?: ReactNode;
  fallbackClassName?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className={fallbackClassName ?? "image-fallback"} aria-hidden="true">
        {fallback}
      </span>
    );
  }

  return <Image {...props} alt={alt} onError={() => setFailed(true)} />;
}
