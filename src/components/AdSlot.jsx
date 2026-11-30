import { useEffect, useRef } from "react";

const BANNER_KEY = "c3a28ada9838a77012500f299e25a383";
const NATIVE_ID = "e01dcffe8f8ffdb0268c9ce08dd4b73e";

export default function AdSlot() {
  const bannerRef = useRef(null);
  const nativeRef = useRef(null);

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
    nativeBanner.src = `https://bauval.org/21/${NATIVE_ID}`;

    const nativeContainer = nativeRef.current;
    if (nativeContainer?.parentNode) {
      nativeContainer.parentNode.insertBefore(nativeBanner, nativeContainer);
    }

    return () => {
      banner.remove();
      nativeBanner.remove();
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
        ref={nativeRef}
        id={`container-${NATIVE_ID}`}
        style={{ width: "100%", minHeight: 1 }}
      />
    </section>
  );
}
