import React, { useEffect, useRef } from 'react';

declare const gsap: any;
declare const ScrollTrigger: any;

export const useFadeUp = (delay: number = 0) => {
  const elementRef = useRef<any>(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    gsap.fromTo(el, 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1.2, 
        delay, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
        }
      }
    );
  }, [delay]);

  return elementRef;
};

export const useStaggerReveal = (selector: string, delay: number = 0) => {
  const containerRef = useRef<any>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const elements = container.querySelectorAll(selector);
    
    gsap.fromTo(elements, 
      { opacity: 0, y: 40 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1, 
        stagger: 0.15, 
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 85%',
        }
      }
    );
  }, [selector, delay]);

  return containerRef;
};

export const useMouseFollow = () => {
  useEffect(() => {
    const cursor = document.getElementById('cursor');
    if (!cursor) return;

    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX - 10,
        y: e.clientY - 10,
        duration: 0.2,
        ease: 'power2.out'
      });
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);
};

export const useHoverMagnet = (ref: React.RefObject<HTMLElement>) => {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.innerWidth < 1024) return;

    const onMouseMove = (e: MouseEvent) => {
      const { left, top, width, height } = el.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      const moveX = (e.clientX - centerX) * 0.35;
      const moveY = (e.clientY - centerY) * 0.35;

      gsap.to(el, {
        x: moveX,
        y: moveY,
        duration: 0.3,
        ease: 'power2.out'
      });
    };

    const onMouseLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.3)'
      });
    };

    el.addEventListener('mousemove', onMouseMove);
    el.addEventListener('mouseleave', onMouseLeave);

    return () => {
      el.removeEventListener('mousemove', onMouseMove);
      el.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [ref]);
};

export const useVideoScrub = (videoRef: React.RefObject<HTMLVideoElement>, containerRef: React.RefObject<HTMLElement>) => {
  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    // Ensure video metadata is loaded so we have a duration
    const initScrub = () => {
      gsap.registerPlugin(ScrollTrigger);

      // Scrubbing timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "+=150%", // How much scroll distance for the video
          scrub: true,
          pin: true, // Keep the hero section visible while scrubbing
          anticipatePin: 1
        }
      });

      // Sync video currentTime to the timeline
      tl.fromTo(video, 
        { currentTime: 0 }, 
        { 
          currentTime: video.duration || 5, 
          ease: "none" 
        }
      );
    };

    if (video.readyState >= 2) {
      initScrub();
    } else {
      video.addEventListener('loadedmetadata', initScrub);
    }

    return () => {
      video.removeEventListener('loadedmetadata', initScrub);
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, [videoRef, containerRef]);
};
