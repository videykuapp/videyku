import { useEffect, useRef } from "react";

const BANNER_KEY = "c3a28ada9838a77012500f299e25a383";
const SOCIAL_BAR_SRC = "https://bauval.org/14/91428384c96c70b67a2120c63e4e0f89";

export default function AdSlot() {
  const bannerRef = useRef(null);

  useEffect(() => {
    window.atOptions = {
      key: BANNER_KEY,
      format: "iframe",
      height: 50,
      width: 320,
      params: {},
    };

    const banner = document.createElement("script");
    banner.dataset.cfasync = "false";
    banner.async = true;
    banner.src = `https://bauval.org/22/${BANNER_KEY}`;
    bannerRef.current?.appendChild(banner);

    const socialBar = document.createElement("script");
    socialBar.dataset.cfasync = "false";
    socialBar.async = true;
    socialBar.src = SOCIAL_BAR_SRC;
    document.body.appendChild(socialBar);

    return () => {
      banner.remove();
      socialBar.remove();
      if (window.atOptions?.key === BANNER_KEY) {
        delete window.atOptions;
      }
    };
  }, []);

  return (
    <section className="ad-slot" aria-label="Iklan">
      <span>IKLAN</span>
      <div
        ref={bannerRef}
        style={{
          width: "100%",
          minHeight: 50,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      />
    </section>
  );
}
