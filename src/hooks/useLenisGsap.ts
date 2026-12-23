import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Menginisialisasi Lenis smooth scroll dan menyinkronkannya dengan GSAP ScrollTrigger.
 * Otomatis dinonaktifkan jika prefers-reduced-motion aktif atau pengguna sedang zoom (visualViewport.scale > 1.02)
 * agar zoom in/zoom out browser maupun pinch-zoom tidak pernah tersangkut.
 */
export function useLenisGsap(reducedMotion: boolean) {
  useEffect(() => {
    ScrollTrigger.config({
      ignoreMobileResize: true,
      autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load',
    });

    if (reducedMotion) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      virtualScroll: ({ event }) => {
        // Biarkan Ctrl+Wheel / trackpad pinch zoom sepenuhnya ditangani browser
        if (event instanceof WheelEvent && (event.ctrlKey || event.metaKey)) {
          return false;
        }
        return true;
      },
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);

    // Pause Lenis ketika pengguna melakukan pinch-zoom agar zoom out selalu mulus & tidak stuck
    const vv = typeof window !== 'undefined' ? window.visualViewport : null;
    const syncZoomState = () => {
      if (!vv) return;
      if (vv.scale > 1.02) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    vv?.addEventListener('resize', syncZoomState, { passive: true });
    syncZoomState();

    return () => {
      vv?.removeEventListener('resize', syncZoomState);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reducedMotion]);
}
