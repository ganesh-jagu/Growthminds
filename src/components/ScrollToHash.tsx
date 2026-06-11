import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Scrolls to a #hash target after navigation — even when arriving from a
 * different route. React Router doesn't scroll to hashes on its own, and the
 * target section may not be mounted on the first tick, so we retry briefly
 * until the element exists.
 */
export default function ScrollToHash() {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    let attempts = 0;
    let timer: number;

    const tryScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (attempts < 15) {
        attempts += 1;
        timer = window.setTimeout(tryScroll, 100);
      }
    };

    // let the route's content mount first
    timer = window.setTimeout(tryScroll, 60);
    return () => window.clearTimeout(timer);
  }, [hash, pathname]);

  return null;
}
