"use client";

import { useEffect, useRef, useState } from "react";

const SRC = "/embeds/fraud-dashboard/index.html";

/**
 * The fraud detection dashboard is a separate React app (built in its own repo and copied to
 * public/embeds/fraud-dashboard). It runs in a frame that grows to fit it, so the page has a
 * single scrollbar, and it follows this site's light/dark theme.
 */
export function FraudEmbed() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const sendTheme = () =>
      el.contentWindow?.postMessage({ type: "theme", theme: document.documentElement.dataset.theme }, window.location.origin);

    const onMessage = (e: MessageEvent) => {
      if (e.source !== el.contentWindow || e.origin !== window.location.origin) return;
      if (e.data?.type === "fraud-dashboard:height" && typeof e.data.height === "number") setHeight(e.data.height);
    };
    window.addEventListener("message", onMessage);
    el.addEventListener("load", sendTheme);
    sendTheme();

    const observer = new MutationObserver(sendTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      window.removeEventListener("message", onMessage);
      el.removeEventListener("load", sendTheme);
      observer.disconnect();
    };
  }, []);

  return (
    <iframe
      ref={frame}
      src={SRC}
      title="Card fraud detection dashboard"
      className="block w-full border-0"
      style={{ height: height ?? "calc(100dvh - 4rem)" }}
    />
  );
}
