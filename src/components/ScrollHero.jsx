import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ScrollHero.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const TOTAL_FRAMES = 150;

function getFrameSrc(index) {
  const num = String(index + 1).padStart(3, '0');
  return `/hero-frames/frame_${num}.webp`;
}

/**
 * ScrollHero Component
 * 60 FPS Canvas Image Sequence Scrubbing Engine (Zero Lag, Pure Cinematic View)
 */
export default function ScrollHero({ onExploreClick: _onExploreClick } = {}) {
  const wrapperRef = useRef(null);
  const pinRef = useRef(null);
  const canvasRef = useRef(null);
  const bottomFadeRef = useRef(null);

  // Dedicated scene card refs (strictly sequenced, never overlapping)
  const scene1Ref = useRef(null);
  const scene2Ref = useRef(null);
  const scene3Ref = useRef(null);
  const scene4Ref = useRef(null);

  // In-memory image cache
  const imagesRef = useRef(new Array(TOTAL_FRAMES));
  const loadedSetRef = useRef(new Set());
  const lastRenderedIndexRef = useRef(-1);
  const isCancelledRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    const pin = pinRef.current;

    if (!canvas || !wrapper || !pin) return;

    isCancelledRef.current = false;
    let ctx = null;
    let rafId = null;
    let pendingFrameIndex = 0;

    // High-DPI canvas geometry setup
    const updateCanvasDimensions = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);

      const lastIdx = lastRenderedIndexRef.current >= 0 ? lastRenderedIndexRef.current : 0;
      const img = imagesRef.current[lastIdx];
      if (img && img.complete && img.naturalWidth > 0) {
        drawFrame(img);
      }
    };

    // Direct GPU Draw with object-fit: cover geometry
    const drawFrame = (img) => {
      if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;
      const context = canvas.getContext('2d', { 
        alpha: false,
        desynchronized: true
      });
      if (!context) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;

      // Aspect ratio cover geometry
      const scale = Math.max(cw / iw, ch / ih);
      const nw = iw * scale;
      const nh = ih * scale;
      const cx = (cw - nw) * 0.5;
      const cy = (ch - nh) * 0.5;

      context.drawImage(img, 0, 0, iw, ih, cx, cy, nw, nh);
    };

    // Render frame with instant nearest fallback
    const renderFrame = (targetIndex) => {
      const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, targetIndex));
      const img = imagesRef.current[clamped];

      if (img && img.complete && img.naturalWidth > 0) {
        lastRenderedIndexRef.current = clamped;
        drawFrame(img);
        return;
      }

      // If target frame is still downloading, render nearest available frame
      if (loadedSetRef.current.size > 0) {
        let bestDiff = Infinity;
        let bestIndex = -1;
        for (const idx of loadedSetRef.current) {
          const diff = Math.abs(idx - clamped);
          if (diff < bestDiff) {
            bestDiff = diff;
            bestIndex = idx;
          }
        }
        if (bestIndex >= 0 && imagesRef.current[bestIndex]) {
          lastRenderedIndexRef.current = clamped;
          drawFrame(imagesRef.current[bestIndex]);
        }
      }
    };

    updateCanvasDimensions();
    window.addEventListener('resize', updateCanvasDimensions, { passive: true });

    // Step 1: Preload & immediately draw Frame 0 synchronously if cached, or on load
    const firstImg = new Image();
    firstImg.decoding = 'sync';
    firstImg.src = getFrameSrc(0);

    const onFirstFrameReady = () => {
      if (isCancelledRef.current) return;
      imagesRef.current[0] = firstImg;
      loadedSetRef.current.add(0);
      drawFrame(firstImg);
      lastRenderedIndexRef.current = 0;
    };

    if (firstImg.complete && firstImg.naturalWidth > 0) {
      onFirstFrameReady();
    } else {
      firstImg.onload = onFirstFrameReady;
    }

    // Step 2: Initialize Master GSAP ScrollTrigger synchronously
    ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: 'bottom bottom',
          pin: pin,
          pinSpacing: true,
          scrub: 0.05, // Instant 1:1 scroll responsiveness (zero lag)
          anticipatePin: 1,
          invalidateOnRefresh: true,
          fastScrollEnd: true,
          onUpdate: (self) => {
            const p = self.progress;

            // Synchronize frame rendering via RAF
            pendingFrameIndex = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(p * (TOTAL_FRAMES - 1))));

            if (rafId === null) {
              rafId = requestAnimationFrame(() => {
                rafId = null;
                if (pendingFrameIndex !== lastRenderedIndexRef.current) {
                  renderFrame(pendingFrameIndex);
                }
              });
            }

            // Bottom fade into dashboard section
            if (p > 0.94) {
              bottomFadeRef.current?.classList.add('is-active');
            } else {
              bottomFadeRef.current?.classList.remove('is-active');
            }
          }
        }
      });

      /* ======================================================================
         STRICTLY SYNCHRONIZED SCENE TIMELINE (Frame-Matched to Video Cuts)
         Total timeline span: 10.0 seconds (mapped to 0% -> 100% scroll)
         - Scene 1 (Aerial Plantation + Centered Brand): 0.00s -> 2.85s (Cut 1 at 2.95s / Frame 44)
         - Scene 2 (Farmer Approaching Tagged Tree): 3.00s -> 4.85s (Cut 2 at 4.96s / Frame 75)
         - Scene 3 (Tree Inspection & QR Telemetry): 5.00s -> 6.85s (Cut 3 at 6.96s / Frame 105)
         - Scene 4 (Operations Intelligence): 7.00s -> 9.20s (Frames 105 -> 140)
         - Final Unpin into Dashboard: 9.20s -> 10.00s (Frames 141 -> 150)
         ====================================================================== */

      // SCENE 1: Aerial Plantation + Centered Brand (All Visible on Frame 0 Simultaneously -> Holds -> Fades out before 2.95s cut)
      tl.set(scene1Ref.current, { autoAlpha: 1, y: 0 }, 0)
        .to(scene1Ref.current,
          { autoAlpha: 0, y: -25, duration: 0.45, ease: 'power2.in' },
          2.40
        );
      // => GONE completely at 2.85s (before Cut 1 at 2.95s)

      // SCENE 2: Smart Tree Identification (Starts exactly with ground cut at 2.96s)
      tl.fromTo(scene2Ref.current,
        { autoAlpha: 0, y: 30 },
        { autoAlpha: 1, y: 0, duration: 0.40, ease: 'power2.out' },
        3.00
      ).to(scene2Ref.current,
        { autoAlpha: 0, y: -25, duration: 0.40, ease: 'power2.in' },
        4.45
      );
      // => GONE completely at 4.85s (before Cut 2 at 4.96s)

      // SCENE 3: Tree Health Monitoring (Starts exactly with QR scan cut at 4.96s)
      tl.fromTo(scene3Ref.current,
        { autoAlpha: 0, y: 30 },
        { autoAlpha: 1, y: 0, duration: 0.40, ease: 'power2.out' },
        5.00
      ).to(scene3Ref.current,
        { autoAlpha: 0, y: -25, duration: 0.40, ease: 'power2.in' },
        6.45
      );
      // => GONE completely at 6.85s (before Cut 3 at 6.96s)

      // SCENE 4: Smart Plantation Management (Starts exactly with wide shot cut at 6.96s)
      tl.fromTo(scene4Ref.current,
        { autoAlpha: 0, y: 30 },
        { autoAlpha: 1, y: 0, duration: 0.40, ease: 'power2.out' },
        7.00
      ).to(scene4Ref.current,
        { autoAlpha: 0, y: -25, duration: 0.45, ease: 'power2.in' },
        8.75
      );
      // => GONE completely at 9.20s

      // 9.20s to 10.0s: All text is 100% hidden. Video arrives on final frame and unpins smoothly!

    }, wrapper);

    // Step 3: Concurrent preloading of all 150 frames
    for (let i = 1; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.decoding = 'async';
      img.src = getFrameSrc(i);

      img.onload = () => {
        if (isCancelledRef.current) return;
        imagesRef.current[i] = img;
        loadedSetRef.current.add(i);
      };

      imagesRef.current[i] = img;
    }

    return () => {
      isCancelledRef.current = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateCanvasDimensions);
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <div className="scroll-hero-wrapper" ref={wrapperRef}>
      <div className="scroll-hero-pin" ref={pinRef}>
        
        {/* High-Performance 60 FPS Canvas Image Sequence */}
        <canvas
          ref={canvasRef}
          className="hero-canvas-bg"
        />

        {/* Multi-tier Cinematic Overlays for Optimal Text Readability & Natural 4K Clarity */}
        <div className="hero-overlay-vignette" />
        <div className="hero-bottom-transition-fade" ref={bottomFadeRef} />

        {/* Central Master Scene Container - Clean, Uncluttered, Pure Typography */}
        <div className="hero-text-stage-container">

          {/* Scene 1 – Aerial Plantation with Centered Brand (All Content Present Simultaneously) */}
          <div className="hero-scene-card is-initial" ref={scene1Ref}>
            <div className="hero-brand-center-intro">
              <div className="intro-tree-logo-wrap">
                <img 
                  src="/brand-tree-icon.png" 
                  alt="GreenTrack Tree Logo" 
                  className="intro-tree-logo-img" 
                />
              </div>
              <h1 className="intro-brand-title">
                Green<span className="highlight-accent">Track</span>
              </h1>
            </div>

            <h2 className="scene-heading scene-hero-heading">
              Every Tree <span className="highlight-accent">Has a Story.</span>
            </h2>

            <p className="scene-description">
              Discover a smarter way to manage your plantation, from individual trees to entire cultivation areas.
            </p>
          </div>

          {/* Scene 2 – Smart Tree Identification */}
          <div className="hero-scene-card" ref={scene2Ref}>
            <h1 className="scene-heading">
              Track Every Tree. <span className="highlight-accent">Anywhere.</span>
            </h1>
            <p className="scene-description">
              Give every tree a unique digital identity with QR-based identification and precise GPS location.
            </p>
          </div>

          {/* Scene 3 – Tree Health Monitoring */}
          <div className="hero-scene-card" ref={scene3Ref}>
            <h1 className="scene-heading">
              Monitor Health. <span className="highlight-accent">Measure Growth.</span>
            </h1>
            <p className="scene-description">
              Record inspections, monitor tree growth and identify trees that need attention.
            </p>
          </div>

          {/* Scene 4 – Smart Plantation Management */}
          <div className="hero-scene-card" ref={scene4Ref}>
            <h1 className="scene-heading">
              Your Entire Plantation. <span className="highlight-accent">One Dashboard.</span>
            </h1>
            <p className="scene-description">
              Turn plantation data into meaningful insights and make smarter management decisions.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
