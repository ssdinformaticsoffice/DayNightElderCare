import { useEffect, useState } from "react";
import { careHeroScenes } from "../../data/siteData.js";

function Hero({
  kicker,
  title,
  highlight,
  description,
  image = "https://images.unsplash.com/photo-1758691462477-976f771224d8?fit=crop&w=1280&q=85&fm=png",
  imageAlt = "Caregiver supporting a patient at home",
  children,
}) {
  const [backdropIndex, setBackdropIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(
      () => setBackdropIndex((index) => (index + 1) % careHeroScenes.length),
      5200,
    );

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-[#151d2b] text-white">
      <div
        key={`inner-backdrop-${backdropIndex}`}
        className="absolute inset-0 z-0 scale-[1.08] bg-cover bg-[position:center_45%] after:absolute after:inset-0 after:content-[''] after:bg-[linear-gradient(90deg,rgba(16,24,36,.88)_0%,rgba(17,26,39,.66)_43%,rgba(18,28,42,.26)_100%),linear-gradient(0deg,rgba(16,24,36,.22),rgba(16,24,36,.08))]"
        style={{
          backgroundImage: `url("${careHeroScenes[backdropIndex].src}")`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-[1] mx-auto grid min-h-0 w-[calc(100%-40px)] max-w-[1180px] grid-cols-1 items-center gap-[17px] pb-7 pt-[83px] sm:gap-[26px] sm:pb-[30px] sm:pt-[92px] md:grid-cols-[1.08fr_.92fr] md:gap-[clamp(26px,5vw,70px)] md:pt-[100px]">
        <div className="max-w-[680px]">
          <p className="page-enter w-max max-w-full rounded-full border border-white/35 bg-white/10 px-3 py-[7px] text-[11px] font-extrabold uppercase tracking-[.07em] text-[#ffd2ae]">
            {kicker}
          </p>
          <h1 className="page-enter mt-3 text-[clamp(2.15rem,10vw,3rem)] font-bold leading-[1.02] tracking-[-.045em] text-white md:text-[clamp(2.25rem,4.5vw,4.2rem)]">
            {title}{" "}
            {highlight && (
              <em className="not-italic text-[#ff914b]">{highlight}</em>
            )}
          </h1>
          {description && (
            <p className="page-enter mt-4 max-w-2xl text-[13px] leading-[1.65] text-[#eef2f6] md:text-base md:leading-7">
              {description}
            </p>
          )}
          {children && <div className="page-enter mt-6">{children}</div>}
        </div>

        <div className="relative z-[1] h-[240px] overflow-hidden rounded-[20px] bg-transparent sm:h-[255px] md:h-[clamp(285px,29vw,355px)]">
          <img
            className="h-full w-full rounded-[20px] object-cover object-center"
            src={image}
            alt={imageAlt}
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
