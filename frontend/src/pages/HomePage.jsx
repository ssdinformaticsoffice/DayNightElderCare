import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BadgeCheck,
  Check,
  Clock3,
  LayoutGrid,
  ScanLine,
  ShieldCheck,
  Star,
  Stethoscope,
  Users,
} from "lucide-react";
import ButtonLink from "../components/shared/ButtonLink.jsx";
import Callout from "../components/shared/Callout.jsx";
import SectionTitle from "../components/shared/SectionTitle.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import { careHeroScenes, galleryAlt, gallery, services } from "../data/siteData.js";

const serviceFilters = [{ name: null, icon: LayoutGrid }, ...services];

function HomePage() {
  const [heroPhotoIndex, setHeroPhotoIndex] = useState(0);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [selectedService]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(
      () => setHeroPhotoIndex((index) => (index + 1) % careHeroScenes.length),
      4200,
    );

    return () => window.clearInterval(timer);
  }, []);

  return (
    <main>
      <section className="relative isolate overflow-hidden bg-[#151d2b] text-white md:min-h-[445px]">
        <div
          key={`home-backdrop-${heroPhotoIndex}`}
          className="absolute inset-0 z-0 scale-[1.08] bg-cover bg-[position:center_45%] after:absolute after:inset-0 after:content-[''] after:bg-[linear-gradient(90deg,rgba(16,24,36,.88)_0%,rgba(17,26,39,.66)_43%,rgba(18,28,42,.26)_100%),linear-gradient(0deg,rgba(16,24,36,.22),rgba(16,24,36,.08))]"
          style={{
            backgroundImage: `url("${careHeroScenes[heroPhotoIndex].src}")`,
          }}
          aria-hidden="true"
        />

        <div className="relative z-[1] mx-auto grid min-h-[620px] w-[calc(100%-32px)] max-w-[1180px] grid-cols-1 items-center gap-[21px] pb-6 pt-[85px] sm:min-h-[445px] sm:pb-[18px] sm:pt-[105px] md:grid-cols-[1.08fr_.92fr] md:gap-[clamp(28px,5vw,72px)] md:px-0 md:pt-[102px]">
          <div className="max-w-[625px]">
            <p className="page-enter w-max max-w-full rounded-full border border-white/35 bg-white/10 px-3 py-[7px] text-[11px] font-extrabold uppercase tracking-[.07em] text-[#ffd2ae]">
              PROFESSIONAL HOME HEALTHCARE
            </p>

            <h1 className="page-enter mt-4 text-3xl font-bold leading-[1.2] tracking-[-.045em] text-white md:text-6xl">
              DayNight Elder{""}
              <span className="text-[#ff914b]">Care <br />&amp; Home</span> Nursing
            </h1>

            <p className="page-enter mt-4 max-w-xl text-sm leading-7 text-[#f3f5f7] md:text-base">
              DayNight ElderCare provides professional home nursing care services
              in Lucknow, with compassionate support for senior citizens,
              patients recovering at home, and families who need dependable
              healthcare assistance.
            </p>

            <div className="page-enter mt-6 flex flex-wrap gap-3">
              <ButtonLink to="/contact">Call Anytime 24/7</ButtonLink>
              <ButtonLink outline to="/services">
                Explore Services
              </ButtonLink>
            </div>

            <div className="hero-proof page-enter mt-6 flex flex-wrap gap-[12px] md:gap-[26px]">
              <div className="grid grid-cols-[18px_auto] items-center gap-x-[5px] md:grid-cols-[22px_auto] md:gap-x-2">
                <Users className="row-span-2 text-[#ffae61]" size={19} />
                <strong className="text-[13px] text-white md:text-[15px]">10+</strong>
                <span className="col-start-2 mt-0.5 max-w-[85px] text-[9px] text-[#d5dce4] md:max-w-none md:text-[10px]">
                  Professional Services
                </span>
              </div>

              <div className="grid grid-cols-[18px_auto] items-center gap-x-[5px] md:grid-cols-[22px_auto] md:gap-x-2">
                <ShieldCheck className="row-span-2 text-[#ffae61]" size={19} />
                <strong className="text-[13px] text-white md:text-[15px]">24/7</strong>
                <span className="col-start-2 mt-0.5 max-w-[85px] text-[9px] text-[#d5dce4] md:max-w-none md:text-[10px]">
                  Home Care Support
                </span>
              </div>

              <div className="grid grid-cols-[18px_auto] items-center gap-x-[5px] md:grid-cols-[22px_auto] md:gap-x-2">
                <Star className="row-span-2 text-[#ffae61]" size={19} />
                <strong className="text-[13px] text-white md:text-[15px]">100%</strong>
                <span className="col-start-2 mt-0.5 max-w-[85px] text-[9px] text-[#d5dce4] md:max-w-none md:text-[10px]">
                  Patient Satisfaction
                </span>
              </div>
            </div>
          </div>

          <div
            className="relative h-[245px] overflow-hidden rounded-[20px] bg-transparent sm:h-[clamp(255px,50vw,350px)] md:h-[clamp(320px,36vw,430px)]"
            aria-label="Care team photos"
          >
            <img
              key={heroPhotoIndex}
              className="h-full w-full rounded-[20px] object-cover object-center"
              src={careHeroScenes[heroPhotoIndex].src}
              alt={careHeroScenes[heroPhotoIndex].alt}
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto w-[calc(100%-32px)] max-w-[1180px] py-[50px] md:w-[calc(100%-40px)] md:py-[62px]">
        <SectionTitle
          kicker="OUR SERVICES"
          title={
            <>
              Complete Care,{" "}
              <em className="not-italic text-[#f35c12]">
                Right at Your Home
              </em>
            </>
          }
          text={
            <span data-nosnippet>
              From expert nursing and elderly care to diagnostic services,
              we bring trusted healthcare and compassionate support
              right to your doorstep in Lucknow.
            </span>
          }
          center
        />
        <div role="group" aria-label="Filter services" className="mx-auto mb-6 grid max-w-[810px] grid-cols-2 gap-2 min-[820px]:grid-cols-4">
          {serviceFilters.map(({ name, icon: Icon }) => (
            <button
              key={name ?? "all"}
              type="button"
              aria-pressed={selectedService === name}
              onClick={() => setSelectedService(name)}
              className="group flex min-h-11 items-center gap-2 rounded-xl border border-[#d9dfe6] bg-gradient-to-b from-[#f5f7fa] to-[#e9edf2] px-2 py-1.5 text-left text-[#202938] shadow-[0_2px_4px_#17203308] aria-pressed:bg-none transition duration-200 hover:border-[#f8ad7c] hover:shadow-[0_5px_14px_#db581313] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 aria-pressed:border-[#202938] aria-pressed:bg-[#202938] aria-pressed:text-white aria-pressed:shadow-[0_6px_14px_#17203330] motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none min-[820px]:min-h-10"
            >
              <span className="grid size-6.5 shrink-0 place-items-center rounded-lg bg-[#fff4eb] text-[#da5211] transition-colors group-hover:bg-[#ffe1cc] group-aria-pressed:bg-[#f3651b] group-aria-pressed:text-white">
                {name === "X-ray" ? <ScanLine size={15} aria-hidden /> : <Icon size={15} aria-hidden />}
              </span>
              <span className="text-[13px] leading-tight font-bold">{name ?? "All Services"}</span>
            </button>
          ))}
        </div>
        <div className={selectedService ? "mx-auto grid max-w-[400px]" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
          {services.filter(({ name }) => !selectedService || name === selectedService).map((service, index) => (
            <ServiceCard key={service.name} service={service} index={index} compact />
          ))}
        </div>
        <div className="mt-8 text-center">
          <ButtonLink to="/services">View all services</ButtonLink>
        </div>
      </section>

      <section className="mx-auto w-[calc(100%-32px)] max-w-[1180px] pb-20 md:w-[calc(100%-40px)]">
        <div className="reveal grid overflow-hidden rounded-[28px] bg-[url('/site/background-shape.png')] bg-cover bg-right bg-[#fffdfb] shadow-[0_18px_55px_rgba(50,32,18,.09)] md:grid-cols-2">
          <div className="relative min-h-[300px] md:min-h-[440px]">
            <img
              className="absolute inset-0 h-full w-full object-cover"
              src="/site/services/patient-caretaker.webp"
              alt="Caregiver supporting a patient at home"
            />
            <div className="absolute bottom-[17px] left-[17px] flex items-center gap-2.5 rounded-[16px] bg-white/95 px-4 py-3 text-[#30271f] shadow-[0_10px_25px_#0002]">
              <strong className="text-[27px] font-bold text-[#cf5030]">24/7</strong>
              <span className="text-[11px] font-bold">Home care availability</span>
            </div>
          </div>

          <div className="flex flex-col justify-center p-7 md:p-12">
            <p className="text-[11px] font-extrabold uppercase tracking-[.16em] text-[#e46d26]">PROFESSIONAL HOME HEALTHCARE</p>
            <h2 className="mt-2 text-3xl font-bold text-white text-[2.5rem]">
              We’re here to care for you
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#f1d3bb]">
              DayNight ElderCare &amp; Home Nursing Care Services is dedicated to providing
              professional and compassionate healthcare at the comfort of your home.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {["24/7 Home Care", "Qualified Nurses", "Affordable Service", "Home Visit Available", "Experienced Caregivers", "Elderly Patient Care"].map((text) => (
                <div key={text} className="flex items-center gap-[9px] text-[11px] font-bold text-[#bc641d]">
                  <Check size={16} className="stroke-[3] text-[#c95731]" />
                  {text}
                </div>
              ))}
            </div>

            <div className="mt-7">
              <ButtonLink to="/about">Learn more about us</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Care at a glance" className="bg-[linear-gradient(110deg,#fff0e4,#ffdfc4)] px-4 py-3 text-[#22232a] sm:py-8 lg:py-10">
        <ul className="mx-auto grid max-w-[1180px] grid-cols-1 divide-y divide-[#22232a]/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            { value: "24/7", label: "Home Care", icon: Clock3 },
            { value: 10, suffix: "+", label: "Professional Services", icon: Stethoscope },
            { value: 100, suffix: "%", label: "Patient Satisfaction", icon: BadgeCheck },
          ].map(({ value, suffix, label, icon: Icon }) => (
            <li key={label} className="reveal flex min-w-0 items-center justify-center gap-4 py-4 sm:flex-col sm:justify-start sm:gap-3 sm:px-2 sm:py-2 sm:text-center lg:flex-row lg:justify-center lg:gap-5 lg:text-left">
              <Icon aria-hidden="true" className="size-7 shrink-0 text-[#ee6924] lg:size-8" />
              <div className="w-44 min-w-0 sm:w-full lg:w-auto">
                <strong
                  className={`block text-3xl font-bold leading-tight tabular-nums lg:text-4xl ${suffix ? "count-up" : ""}`}
                  data-count={suffix ? value : undefined}
                  data-suffix={suffix}
                >
                  {value}{suffix}
                </strong>
                <span className="mt-1 block text-sm leading-5 text-[#62554c]">{label}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto w-[calc(100%-32px)] max-w-[1180px] py-[50px] md:w-[calc(100%-40px)] md:py-[62px]">
        <div className="reveal grid gap-8 rounded-[28px] bg-[#fff0e3] p-7 md:grid-cols-[.9fr_1.1fr] md:items-center md:p-10">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[.16em] text-[#c6450a]">A LOOK AT OUR WORK</p>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">Our Gallery</h2>
            <p className="mt-3 text-sm leading-7 text-[#74685e]">
              Explore photos from DayNight ElderCare and Home Nursing Care Services.
            </p>
            <div className="mt-6">
              <ButtonLink to="/gallery">View gallery</ButtonLink>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[9px] sm:grid-cols-3">
            {gallery.slice(0, 6).map((src, index) => (
              <img
                key={src}
                className="aspect-[4/3] w-full rounded-[15px] border-[3px] border-white object-cover shadow-[0_8px_20px_#6b350e18]"
                src={src}
                alt={galleryAlt(index)}
              />
            ))}
          </div>
        </div>
      </section>

      <Callout />
    </main>
  );
}

export default HomePage;
