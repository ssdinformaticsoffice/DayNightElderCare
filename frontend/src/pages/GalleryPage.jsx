import { useEffect, useState } from "react";
import { Image as ImageIcon, X } from "lucide-react";
import Hero from "../components/shared/Hero.jsx";
import SectionTitle from "../components/shared/SectionTitle.jsx";
import { careHeroScenes, galleryAlt, gallery } from "../data/siteData.js";

function GalleryPage() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (selected === null) return;

    const onKey = (event) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight") {
        setSelected((value) => (value + 1) % gallery.length);
      }
      if (event.key === "ArrowLeft") {
        setSelected((value) => (value + gallery.length - 1) % gallery.length);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <main>
      <Hero
        kicker="DAY NIGHT ELDER CARE"
        title="Moments of Care"
        highlight="& Compassion"
        description="Explore our gallery showcasing compassionate elder care and professional home nursing services. Every picture reflects our dedication to providing comfort, support, and happiness to seniors."
        image={careHeroScenes[1].src}
        imageAlt={careHeroScenes[1].alt}
      />

      <section className="mx-auto w-[calc(100%-32px)] max-w-[1180px] py-[50px] md:w-[calc(100%-40px)] md:py-[62px]">
        <SectionTitle
          kicker="Care in pictures"
          title="Our Gallery"
          text="A glimpse of our compassionate home nursing and elder care services.
                Dedicated to providing comfort, personalized support, and quality care to every senior at home."
          center
        />

        <div className="grid grid-cols-2 gap-[9px] sm:grid-cols-3 md:grid-cols-4 md:gap-[14px]">
          {gallery.map((src, index) => (
            <button
              key={src}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-[18px] border-0 bg-[#eee] p-0 shadow-[0_10px_25px_#40210e12]"
              onClick={() => setSelected(index)}
              aria-label={`Open gallery photo ${index + 1}`}
            >
              <img
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.07] group-hover:brightness-[.72]"
                src={src}
                alt={galleryAlt(index)}
                loading="lazy"
              />
              <span className="absolute inset-0 flex items-center justify-center gap-2 text-white opacity-0 transition group-hover:opacity-100">
                <ImageIcon size={18} />
                <small className="text-[11px] font-extrabold">View photo</small>
              </span>
            </button>
          ))}
        </div>
      </section>

      {selected !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0d1119ed] p-4 sm:p-[5vw]"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery photo viewer"
          onClick={() => setSelected(null)}
        >
          <button
            className="absolute top-6 right-6 z-[1] grid h-11 w-11 place-items-center rounded-full border border-white/35 bg-white/10 text-[30px] text-white"
            onClick={() => setSelected(null)}
            aria-label="Close photo"
          >
            <X />
          </button>

          <button
            className="absolute top-1/2 left-[9px] z-[1] grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/35 bg-white/10 text-[30px] text-white sm:left-[22px]"
            onClick={(event) => {
              event.stopPropagation();
              setSelected((selected + gallery.length - 1) % gallery.length);
            }}
            aria-label="Previous photo"
          >
            ‹
          </button>

          <img
            className="max-h-[86vh] max-w-[92vw] rounded-[14px] object-contain shadow-[0_25px_80px_#0008] sm:max-w-[82vw]"
            src={gallery[selected]}
            alt={galleryAlt(selected)}
            onClick={(event) => event.stopPropagation()}
          />

          <button
            className="absolute top-1/2 right-[9px] z-[1] grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/35 bg-white/10 text-[30px] text-white sm:right-[22px]"
            onClick={(event) => {
              event.stopPropagation();
              setSelected((selected + 1) % gallery.length);
            }}
            aria-label="Next photo"
          >
            ›
          </button>
        </div>
      )}
    </main>
  );
}

export default GalleryPage;
