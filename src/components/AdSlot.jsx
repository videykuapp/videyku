import { useEffect, useRef } from "react";

const BANNER_KEY = "5af47b347d49b96c23da4abef0c3795e";
const NATIVE_SRC = "https://bauval.org/21/2abaa3355c4ee685f5d2609135e26df4";
const SOCIAL_BAR_SRC = "https://bauval.org/14/affd33ccffca55239b191f97be7c1b23";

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

    const nativeBanner = document.createElement("script");
    nativeBanner.async = true;
    nativeBanner.fetchPriority = "high";
    nativeBanner.dataset.cfasync = "false";
    nativeBanner.src = NATIVE_SRC;
    document.getElementById("container-2abaa3355c4ee685f5d2609135e26df4")?.appendChild(nativeBanner);

    const socialBar = document.createElement("script");
    socialBar.dataset.cfasync = "false";
    socialBar.async = true;
    socialBar.src = SOCIAL_BAR_SRC;
    document.body.appendChild(socialBar);

    return () => {
      banner.remove();
      nativeBanner.remove();
      socialBar.remove();
      if (window.atOptions?.key === BANNER_KEY) {
        delete window.atOptions;
      }
    };
  }, []);

  return (
    <section className="ad-slot" aria-label="Iklan">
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
      <div
        id="container-2abaa3355c4ee685f5d2609135e26df4"
        style={{ width: "100%", minHeight: 1 }}
      />
    </section>
  );
}
