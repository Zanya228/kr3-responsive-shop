import { useEffect } from "react";

export function useHomeAnimation() {
  useEffect(() => {
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set();
    function animate(node, frames, delay = 0, duration = 550) {
      if (!node || reducedMotion.matches) return;
      const animation = node.animate(frames, {
        duration,
        delay,
        easing: "cubic-bezier(.22, 1, .36, 1)",
        fill: "backwards",
      });
      animations.add(animation);
      animation.finished.then(
        () => animations.delete(animation),
        () => animations.delete(animation),
      );
    }
    const rise = [
      { opacity: 0, transform: "translateY(24px)" },
      { opacity: 1, transform: "translateY(0)" },
    ];
    animate(
      document.querySelector(".site-header__inner"),
      [
        { opacity: 0, transform: "translateY(-12px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      0,
      450,
    );
    animate(
      document.querySelector(".hero"),
      [
        { opacity: 0, transform: "translateY(16px) scale(.985)" },
        { opacity: 1, transform: "translateY(0) scale(1)" },
      ],
      70,
      650,
    );
    document.querySelectorAll(".hero__content > *").forEach((node, index) => {
      animate(node, rise, 150 + index * 75, 600);
    });
    animate(
      document.querySelector(".hero__visual"),
      [
        { opacity: 0, transform: "translateX(24px)" },
        { opacity: 1, transform: "translateX(0)" },
      ],
      220,
      750,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const node = entry.target;
          const siblings = Array.from(node.parentElement.children);
          const index = siblings.indexOf(node);
          animate(node, rise, Math.min(index * 65, 195));
          observer.unobserve(node);
        });
      },
      { threshold: 0.1 },
    );
    document
      .querySelectorAll(
        ".benefits__item, #popular .section-heading, #popular .product-card, .categories .section-heading, .category-tile, .home-story, .home-shopping .section-heading, .home-shopping__grid > article, .home-guide .section-heading, .home-guide__grid > article, .home-club, .info-box__title, .review-card, .faq",
      )
      .forEach((node) => observer.observe(node));
    const onMotionChange = (event) => {
      if (event.matches) {
        animations.forEach((animation) => animation.cancel());
        animations.clear();
      }
    };
    reducedMotion.addEventListener("change", onMotionChange);
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, []);
}
