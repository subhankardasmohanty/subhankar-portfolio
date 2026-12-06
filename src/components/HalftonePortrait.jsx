"use client";

import { useEffect, useRef, useState } from "react";

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export default function HalftonePortrait({
  src,
  alt = "Black-and-white halftone dotted portrait of Subhankar Das Mohanty",
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const imageRef = useRef(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const img = new window.Image();
    img.src = src;

    const renderHalftone = () => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      const loadedImg = imageRef.current;
      if (!container || !canvas || !loadedImg) return;

      const rect = container.getBoundingClientRect();
      const width = Math.floor(rect.width);
      const height = Math.floor(rect.height);
      if (width <= 0 || height <= 0) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        if (isMounted) setHasError(true);
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Offscreen canvas to sample source image at display resolution with cover fit
      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
      if (!offCtx) {
        if (isMounted) setHasError(true);
        return;
      }

      const imgAspect = loadedImg.naturalWidth / loadedImg.naturalHeight;
      const boxAspect = width / height;
      let drawW = width;
      let drawH = height;
      let offsetX = 0;
      let offsetY = 0;

      if (imgAspect > boxAspect) {
        drawW = height * imgAspect;
        offsetX = (width - drawW) / 2;
      } else {
        drawH = width / imgAspect;
        offsetY = (height - drawH) / 2;
      }

      offCtx.drawImage(loadedImg, offsetX, offsetY, drawW, drawH);

      let imageData;
      try {
        imageData = offCtx.getImageData(0, 0, width, height).data;
      } catch {
        if (isMounted) setHasError(true);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // High-density halftone grid for crisp facial features
      const step = Math.max(3.0, Math.min(3.9, width / 145));
      const maxRadius = step * 0.49;
      const centerX = width * 0.5;
      const centerY = height * 0.45;
      const radiusX = width * 0.45;
      const radiusY = height * 0.48;

      for (let y = step * 0.5; y < height; y += step) {
        for (let x = step * 0.5; x < width; x += step) {
          const px = Math.min(width - 1, Math.floor(x));
          const py = Math.min(height - 1, Math.floor(y));
          const idx = (py * width + px) * 4;

          const r = imageData[idx];
          const g = imageData[idx + 1];
          const b = imageData[idx + 2];

          // Perceived luminance (0..1)
          const rawL = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          // Strong editorial contrast so facial features pop clearly
          const lum = Math.max(0, Math.min(1, (rawL - 0.42) * 1.65 + 0.55));

          // Face-centered elliptical vignette to dissolve peripheral bokeh into #08090B
          const dx = (x - centerX) / radiusX;
          const dy = (y - centerY) / radiusY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const edgeFade = 1 - smoothstep(0.48, 0.96, dist);

          if (edgeFade <= 0.02) continue;

          const dotRadius = maxRadius * Math.pow(lum, 0.65) * edgeFade;
          if (dotRadius < 0.28) continue;

          // Bright white dots for facial highlights, crisp grey for darker tones
          const shade = Math.round(175 + lum * 80);
          const alpha = Math.min(1, (0.5 + lum * 0.5) * edgeFade);

          ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    img.onload = () => {
      if (!isMounted) return;
      imageRef.current = img;
      setHasError(false);
      renderHalftone();
    };

    img.onerror = () => {
      if (isMounted) setHasError(true);
    };

    const observer = new ResizeObserver(() => {
      if (imageRef.current) {
        renderHalftone();
      }
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      isMounted = false;
      observer.disconnect();
    };
  }, [src]);

  return (
    <div className="group relative mx-auto w-full max-w-[360px] sm:max-w-[460px] lg:max-w-[580px] xl:max-w-[640px]">
      {/* Stronger lime-green (#A3E635) radial glow behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle_at_50%_46%,rgba(163,230,53,0.28)_0%,rgba(163,230,53,0.10)_45%,transparent_74%)] opacity-90 blur-2xl transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-8 rounded-full bg-[#A3E635]/[0.18] blur-[84px] transition-all duration-500 group-hover:bg-[#A3E635]/[0.28]"
      />

      <div
        ref={containerRef}
        className="relative aspect-square w-full overflow-hidden rounded-full"
      >
        {hasError ? (
          /* Fallback if canvas rendering fails */
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt}
            className="h-full w-full object-cover grayscale contrast-125 [mask-image:radial-gradient(circle,black_50%,transparent_76%)]"
          />
        ) : (
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={alt}
            className="block h-full w-full"
          />
        )}
      </div>
    </div>
  );
}
