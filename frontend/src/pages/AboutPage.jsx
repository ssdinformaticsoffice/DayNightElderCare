import { BadgeCheck, Check, Clock3, HeartHandshake, Stethoscope } from "lucide-react";
import ButtonLink from "../components/shared/ButtonLink.jsx";
import Callout from "../components/shared/Callout.jsx";
import Hero from "../components/shared/Hero.jsx";

function AboutPage() {
  return (
    <main>
      <Hero
        kicker="PROFESSIONAL HOME HEALTHCARE"
        title="Day Night Elder Care &"
        highlight="Home Nursing Care Services"
        description="Caring for elderly family members requires patience, attention, and consistent support. We’re here to help families in Lucknow."
        image="/site/services/patient-caretaker.webp"
        imageAlt="Caregiver holding a patient’s hand at home"
      />

      <section className="mx-auto w-[calc(100%-32px)] max-w-[1180px] py-[50px] md:w-[calc(100%-40px)] md:py-[62px]">
        <div className="reveal grid items-center gap-[40px] md:grid-cols-2">
          <div className="relative order-[-1] min-h-[310px] overflow-hidden rounded-[27px] bg-[#eee0d3] md:order-none md:min-h-[390px]">
            <img
              className="absolute inset-0 h-full w-full object-cover"
              src="/site/services/patient-caretaker.webp"
              alt="A caregiver helping a patient at home"
            />
            <span className="absolute bottom-[18px] left-[18px] flex items-center gap-[10px] rounded-[15px] bg-white px-4 py-[13px] text-[12px] font-extrabold shadow-[0_10px_30px_#21161022]">
              <HeartHandshake className="text-[#d95d31]" />
              Compassionate care, at home
            </span>
          </div>

          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[.16em] text-[#c6450a]">
              BEST ELDER CARE SERVICES IN LUCKNOW
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight md:text-[2.7rem]">
              Comfort, dignity, and dependable support
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#70665e]">
              DayNight Elder Care offers dependable elder care services in Lucknow to help senior
              citizens maintain a comfortable and dignified lifestyle at home. Our caregivers provide
              companionship, assistance with routine activities, mobility support, personal hygiene,
              meal assistance, and general supervision while keeping the family’s requirements in mind.
            </p>
            <p className="mt-4 text-sm leading-7 text-[#70665e]">
              We offer personalized nursing and caregiving solutions for patients of all ages, with
              safety, comfort, and quality care at the heart of our approach.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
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

      <section className="bg-[linear-gradient(110deg,#fff0e4,#ffdfc4)] text-[#22232a]">
        <div className="mx-auto grid w-[calc(100%-32px)] max-w-[1180px] grid-cols-1 divide-y divide-[#22232a]/10 py-8 sm:grid-cols-3 sm:divide-x sm:divide-y-0 md:w-[calc(100%-40px)]">
          {[
            ["24/7", "Home Care", Clock3],
            ["10+", "Professional Services", Stethoscope],
            ["100%", "Patient Satisfaction", BadgeCheck],
          ].map(([count, label, Icon]) => (
            <div key={label} className="reveal grid grid-cols-[24px_auto] grid-rows-[auto_auto] items-center justify-center gap-x-3 px-8 py-[21px]">
              <Icon size={24} className="row-span-2 text-[#ee6924]" />
              <strong
                className={count === "24/7" ? "text-[30px] font-bold" : "count-up text-[30px] font-bold"}
                data-count={count === "24/7" ? undefined : count === "10+" ? 10 : 100}
                data-suffix={count === "10+" ? "+" : "%"}
              >
                {count}
              </strong>
              <span className="col-start-2 text-[11px] text-[#70645b]">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="pt-10">
        <Callout />
      </div>
    </main>
  );
}

export default AboutPage;
