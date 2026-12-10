"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactEventHandler,
} from "react";
import Image, { type StaticImageData } from "next/image";

export interface ShimmerImageProps {
  src: StaticImageData | string;
  alt: string;
  variant?: "light" | "dark";
  priority?: boolean;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  quality?: number;
  loading?: "eager" | "lazy";
  decoding?: "async" | "sync" | "auto";
  fetchPriority?: "high" | "low" | "auto";
  draggable?: boolean;
  className?: string;
  wrapperClassName?: string;
  shimmerClassName?: string;
  onLoad?: ReactEventHandler<HTMLImageElement>;
  onError?: ReactEventHandler<HTMLImageElement>;
}

export default function ShimmerImage({
  src,
  alt,
  variant = "light",
  priority = false,
  fill = false,
  width,
  height,
  sizes,
  quality = 90,
  loading,
  decoding = "async",
  fetchPriority,
  draggable,
  className = "",
  wrapperClassName = "",
  shimmerClassName = "",
  onLoad,
  onError,
}: ShimmerImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img || !img.complete || img.naturalWidth <= 0) return;

    const rafId = window.requestAnimationFrame(() => {
      setIsLoaded(true);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [src]);

  const resolvedLoading = loading ?? (priority ? "eager" : "lazy");
  const resolvedFetchPriority = fetchPriority ?? (priority ? "high" : undefined);

  const handleLoad: ReactEventHandler<HTMLImageElement> = (event) => {
    setIsLoaded(true);
    onLoad?.(event);
  };

  const handleError: ReactEventHandler<HTMLImageElement> = (event) => {
    setIsLoaded(true);
    onError?.(event);
  };

  const shimmerSurfaceClass =
    variant === "dark" ? "dentology-shimmer-dark" : "dentology-shimmer-light";

  const imageElement = (
    <Image
      ref={imgRef}
      src={src}
      alt={alt}
      fill={fill || undefined}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      sizes={sizes}
      quality={quality}
      loading={resolvedLoading}
      decoding={decoding}
      fetchPriority={resolvedFetchPriority}
      draggable={draggable}
      onLoad={handleLoad}
      onError={handleError}
      className={`${fill ? "" : "relative "}z-[1] ${className} transition-[opacity,transform] duration-500 ease-out ${
        isLoaded ? "opacity-100" : "opacity-0"
      }`}
    />
  );

  const shimmerOverlay = (
    <span
      aria-hidden="true"
      data-shimmer-placeholder="true"
      data-shimmer-variant={variant}
      data-loaded={isLoaded ? "true" : "false"}
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden transition-opacity duration-500 ease-out ${shimmerSurfaceClass} ${shimmerClassName} ${
        isLoaded ? "opacity-0" : "opacity-100"
      }`}
    />
  );

  if (fill) {
    return (
      <div
        className={`absolute inset-0 overflow-hidden ${wrapperClassName}`}
      >
        {shimmerOverlay}
        {imageElement}
      </div>
    );
  }

  return (
    <span
      className={`relative inline-flex items-center justify-center ${wrapperClassName}`}
    >
      {shimmerOverlay}
      {imageElement}
    </span>
  );
}
