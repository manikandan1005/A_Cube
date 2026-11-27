"use client";

import { useEffect } from "react";
import AOS from "aos";

export function useScrollAnimation(): void {
  useEffect(() => {
    AOS.init({
      duration: 900,
      easing: "ease-in-out",
      offset: 80,
      once: true,
    });
  }, []);
}
