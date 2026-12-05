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
      const imageData = offCtx.getImageData(0, 0, width, height).data;

      ctx.clearRect(0, 0, width, height);

      // Fine halftone grid tuned for crisp facial detail across screen sizes
      const step = Math.max(4.5, Math.min(6, width / 76));
      const maxRadius = step * 0.45;
      const centerX = width * 0.5;
      const centerY = height * 0.47;
      const radiusX = width * 0.48;
      const radiusY = height * 0.5;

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
          // Gentle contrast boost to preserve facial features
          const lum = Math.max(0, Math.min(1, (rawL - 0.48) * 1.22 + 0.5));

          // Elliptical vignette so edges dissolve naturally into #08090B
          const dx = (x - centerX) / radiusX;
          const dy = (y - centerY) / radiusY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const edgeFade = 1 - smoothstep(0.56, 0.98, dist);

          if (edgeFade <= 0.02) continue;

          const dotRadius = maxRadius * Math.pow(lum, 0.85) * edgeFade;
          if (dotRadius < 0.32) continue;

          // White and varying shades of grey
          const shade = Math.round(115 + lum * 130);
          const alpha = (0.25 + lum * 0.75) * edgeFade;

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
    <div className="group relative mx-auto w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[430px]">
      {/* Subtle lime-green (#A3E635) ambient glow behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-[#A3E635]/[0.1] blur-[68px] transition-all duration-500 group-hover:bg-[#A3E635]/[0.18]"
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
            className="h-full w-full object-cover grayscale contrast-125 [mask-image:radial-gradient(circle,black_48%,transparent_74%)]"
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
