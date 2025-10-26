"use client";
import { useEffect, useState } from "react";
import "locomotive-scroll/dist/locomotive-scroll.css";

export default function useLocomotiveScroll(options = {}) {
  const [scroll, setScroll] = useState(null);

  useEffect(() => {
    let locoScroll;

    const scrollContainer = document.querySelector("[data-scroll-container]");
    if (!scrollContainer) return;

    import("locomotive-scroll").then((LocomotiveScrollModule) => {
      locoScroll = new LocomotiveScrollModule.default({
        el: scrollContainer,
        smooth: true,
        multiplier: 1,
        class: "is-revealed",
        smartphone: {
          smooth: true,
        },
        tablet: {
          smooth: true,
        },
        ...options,
      });
      
      setScroll(locoScroll);

      // Update on resize
      const handleResize = () => {
        locoScroll && locoScroll.update();
      };
      
      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
      };
    });

    return () => {
      if (locoScroll) {
        locoScroll.destroy();
      }
    };
  }, []);

  return scroll;
}