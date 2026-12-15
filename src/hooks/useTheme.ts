import { useState, useEffect } from "react";
export function useTheme() {
  const [light, set] = useState(() => localStorage.theme === "light");
  useEffect(() => {
    document.documentElement.dataset.theme = localStorage.theme = light
      ? "light"
      : "dark";
  }, [light]);
  return { light, toggle: () => set(!light) };
}
