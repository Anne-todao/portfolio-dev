import { useState, useEffect } from "react";

export function useDevicePreferences() {
  const [prefs, setPrefs] = useState({
    isTouchDevice: false,
    isMobile: false,
    prefersReducedMotion: false,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 768px)");

    const updatePreferences = () => {
      const hasTouch =
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia("(pointer: coarse)").matches;

      setPrefs({
        isTouchDevice: hasTouch,
        isMobile: mobileQuery.matches,
        prefersReducedMotion: motionQuery.matches,
      });
    };

    updatePreferences();

    motionQuery.addEventListener("change", updatePreferences);
    mobileQuery.addEventListener("change", updatePreferences);
    window.addEventListener("resize", updatePreferences);

    return () => {
      motionQuery.removeEventListener("change", updatePreferences);
      mobileQuery.removeEventListener("change", updatePreferences);
      window.removeEventListener("resize", updatePreferences);
    };
  }, []);

  return prefs;
}