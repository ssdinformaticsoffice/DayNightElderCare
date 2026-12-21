import { BadgeCheck, Check, Clock3, HeartHandshake, Stethoscope } from "lucide-react";
import ButtonLink from "../components/shared/ButtonLink.jsx";
import Callout from "../components/shared/Callout.jsx";
import Hero from "../components/shared/Hero.jsx";

function AboutPage() {
  return (
    <main>
      <Hero
        kicker="PROFESSIONAL HOME HEALTHCARE"
        title="DayNight ElderCare &"
        highlight="Home Nursing Care Services"
        description="Caring for elderly family members requires patience, attention, and consistent support. We’re here to help families in Lucknow."
        image="/site/services/patient-caretaker.webp"
        imageAlt="Caregiver holding a patient’s hand at home"
      />

      <section className="mx-auto w-[calc(100%-32px)] max-w-[1180px] py-[40px] md:w-[calc(100%-40px)] md:py-[62px]">
        <div className="reveal grid items-center gap-[40px] md:grid-cols-2">
          <div className="relative order-[-1] min-h-[250px]  overflow-hidden rounded-[15px] bg-[#0e4787] md:order-none md:min-h-[320px]">
            <video
              className="absolute inset-0 h-full w-full object-fit"
              src="/site/demo.mp4"
              poster="/site/services/patient-caretaker.webp"
              aria-label="Day Night Elder Care home care video"
              autoPlay
              muted
              loop
              playsInline
              controls
            />
            
          </div>

          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[.16em] text-[#c6450a]">
              BEST ELDER CARE SERVICES IN LUCKNOW
            </p>
            <h2 className="mt-3 text-2xl font-bold leading-tight md:text-2xl">
              Comfort, dignity, and dependable support
            </h2>
            <p className="mt-4 text-sm leading-6 text-[#70665e] text-justify">
              DayNight ElderCare offers dependable elder care services in Lucknow to help senior
              citizens maintain a comfortable and dignified lifestyle at home. Our caregivers provide
              companionship, assistance with routine activities, mobility support, personal hygiene,
              meal assistance, and general supervision while keeping the family’s requirements in mind.
            </p>
            <p className="mt-4 text-sm leading-6 text-[#70665e] text-justify">
              We offer personalized nursing and caregiving solutions for patients of all ages, with
              safety, comfort, and quality care at the heart of our approach.
            </p>

            <div className="mt-6 grid gap-3 grid-cols-2">
              {["24/7 Home Care", "Qualified Nurses", "Affordable Service", "Experienced Caregivers"].map((item) => (
                <div key={item} className="flex items-center gap-[9px] text-[11px] font-bold text-[#51463d]">
                  <Check size={16} className="stroke-[3] text-[#c95731]" />
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-7">
              <ButtonLink to="/contact">Talk to our care team</ButtonLink>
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

      <div className="pt-10">
        <Callout />
      </div>
    </main>
  );
}

export default AboutPage;
