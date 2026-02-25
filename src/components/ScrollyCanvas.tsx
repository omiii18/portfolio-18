'use client';

import { useScroll, useTransform, useMotionValueEvent, useSpring } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const FRAME_COUNT = 41;
const INITIAL_FRAME = 0;

function getImageUrl(index: number) {
  // Pad with leading zeros (e.g., 000, 001, ..., 040)
  const paddedIndex = index.toString().padStart(3, '0');
  return `/sequence/Whisk_ydn2czy3ydz5atnm1smmbjytctmhrtlzuwok1yn_${paddedIndex}.jpg`;
}

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // Scroll tracking on the 500vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Map scroll progress to a frame index (1 to 120)
  const rawFrameIndex = useTransform(scrollYProgress, [0, 1], [INITIAL_FRAME, FRAME_COUNT]);

  // Smooth the frame index to eliminate jitter
  const frameIndex = useSpring(rawFrameIndex, {
    stiffness: 400,
    damping: 90,
    restDelta: 0.001
  });

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = INITIAL_FRAME; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.src = getImageUrl(i);
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          setImagesLoaded(true);
        }
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  // Function to draw image with object-fit: cover cover logic
  const drawImage = (img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const canvasAspect = canvas.width / canvas.height;
    const imgAspect = img.width / img.height;

    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasAspect > imgAspect) {
      // Canvas is wider than image
      drawWidth = canvas.width;
      drawHeight = canvas.width / imgAspect;
      offsetX = 0;
      offsetY = (canvas.height - drawHeight) / 2;
    } else {
      // Canvas is taller than image
      drawHeight = canvas.height;
      drawWidth = canvas.height * imgAspect;
      offsetX = (canvas.width - drawWidth) / 2;
      offsetY = 0;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  // Resize handler
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      // re-draw current frame
      if (imagesLoaded && images.length > 0) {
        const currentIndex = Math.round(frameIndex.get()) - 1;
        const boundedIndex = Math.max(0, Math.min(currentIndex, FRAME_COUNT - 1));
        if (images[boundedIndex]) {
          drawImage(images[boundedIndex]);
        }
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial sizing
    return () => window.removeEventListener('resize', handleResize);
  }, [imagesLoaded, images, frameIndex]);

  // Handle scroll updates
  useMotionValueEvent(frameIndex, 'change', (latest: number) => {
    if (!imagesLoaded || images.length === 0) return;

    // Array index is 1 less than frame number, bounded
    let index = Math.round(latest) - 1;
    index = Math.max(0, Math.min(index, FRAME_COUNT - 1));

    const img = images[index];
    if (img) {
      drawImage(img);
    }
  });

  return (
    <div ref={containerRef} className="relative w-full h-[500vh] bg-[#121212]">
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
        />

        {/* Loading overlay if needed */}
        {!imagesLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#121212] z-50">
            <span className="text-white text-sm uppercase tracking-widest animate-pulse">
              Loading Sequence...
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
