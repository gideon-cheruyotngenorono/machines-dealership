import { useState, useEffect, type RefObject } from 'react';

export function useIntersectionObserver(
  elementRef: RefObject<HTMLElement | null>,
  { threshold = 0, root = null, rootMargin = '0%', freezeOnceVisible = true }
) {
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    const node = elementRef?.current;
    const hasIOSupport = !!window.IntersectionObserver;

    if (!hasIOSupport || freezeOnceVisible && isIntersecting) return;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isElementIntersecting = entry.isIntersecting;
        setIntersecting(isElementIntersecting);
        if (isElementIntersecting && freezeOnceVisible) {
          observer.unobserve(node);
        }
      },
      { threshold, root, rootMargin }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [elementRef, JSON.stringify(threshold), root, rootMargin, freezeOnceVisible, isIntersecting]);

  return isIntersecting;
}
