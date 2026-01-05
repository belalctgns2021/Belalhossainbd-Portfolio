import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

export const useGSAP = (animationFunction, dependencies = []) => {
  const ref = useRef();

  useEffect(() => {
    const element = ref.current;
    if (element && animationFunction) {
      const animation = animationFunction(element);
      
      return () => {
        if (animation && typeof animation.kill === 'function') {
          animation.kill();
        }
      };
    }
  }, dependencies);

  return ref;
};

export const useScrollAnimation = (animationConfig, dependencies = []) => {
  const ref = useRef();

  useEffect(() => {
    const element = ref.current;
    if (element) {
      const animation = gsap.fromTo(
        element,
        animationConfig.from,
        {
          ...animationConfig.to,
          scrollTrigger: {
            trigger: element,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
            ...animationConfig.scrollTrigger
          }
        }
      );

      return () => animation.kill();
    }
  }, dependencies);

  return ref;
};

export const useParallaxEffect = (speed = 0.5, dependencies = []) => {
  const ref = useRef();

  useEffect(() => {
    const element = ref.current;
    if (element) {
      const animation = gsap.to(element, {
        yPercent: -50 * speed,
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });

      return () => animation.kill();
    }
  }, dependencies);

  return ref;
};