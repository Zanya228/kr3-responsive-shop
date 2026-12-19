import { useEffect, useState } from "react";

export function ScrollTop() {
  const [visible, setVisible] = useState(window.scrollY > 0);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 0);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("pageshow", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("pageshow", update);
    };
  }, []);
  return (
    <a
      href={"#top"}
      aria-label={"Наверх"}
      inert={!visible}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={"scroll-top" + (visible ? " scroll-top--visible" : "")}
    >
      <svg
        width={"24"}
        height={"24"}
        viewBox={"0 0 24 24"}
        fill={"none"}
        stroke={"currentColor"}
        strokeWidth={"2"}
        strokeLinecap={"round"}
        strokeLinejoin={"round"}
        aria-hidden={"true"}
        focusable={"false"}
      >
        <path d={"m6 11 6-6 6 6M6 19l6-6 6 6"}></path>
      </svg>
    </a>
  );
}
