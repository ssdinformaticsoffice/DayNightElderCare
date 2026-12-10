import { ArrowRight } from "lucide-react";
import Callout from "../components/shared/Callout.jsx";
import Hero from "../components/shared/Hero.jsx";
import SectionTitle from "../components/shared/SectionTitle.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import { phone, phoneLink, services } from "../data/siteData.js";

function ServicesPage() {
  return (
    <main>
      <Hero
        kicker="DAY NIGHT ELDER CARE · LUCKNOW"
        title="Home healthcare for"
        highlight="every need."
        description="Professional home nursing, patient care and diagnostic visit services, arranged around your family’s needs."
        imageAlt="Doctor talking with an older patient at home"
      />

      <section className="mx-auto w-[calc(100%-32px)] max-w-[1180px] py-[50px] md:w-[calc(100%-40px)] md:py-[62px]">
        <div className="reveal mb-[28px] flex flex-wrap items-start gap-[13px] rounded-[18px] border border-[#efe5dc] bg-white p-[13px] shadow-[0_8px_23px_#3c28150a] sm:flex-nowrap sm:items-center">
          <img className="h-[44px] w-[44px] object-contain" src="/site/feature-icon.png" alt="Nursing care" />
          <div>
            <strong className="block text-[15px] font-bold">Professional home healthcare</strong>
            <span className="mt-1 block text-[10px] text-[#786e66]">
              Qualified nurses · Experienced caregivers · Home visit available
            </span>
          </div>
          <a className="ml-[57px] flex items-center gap-2 text-[11px] font-extrabold text-[#c84e2b] sm:ml-auto" href={`tel:${phoneLink}`}>
            Call {phone}
            <ArrowRight size={15} />
          </a>
        </div>

        <SectionTitle
          kicker="OUR SERVICES"
          title="A range of professional home services"
          text="Day Night Elder Care provides 10+ professional services, with home visits available across Lucknow."
          center
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard key={service.name} service={service} index={index} />
          ))}
        </div>
      </section>

      <section className="mx-auto w-[calc(100%-32px)] max-w-[1180px] pb-20 md:w-[calc(100%-40px)]">
        <div className="reveal grid items-center gap-[30px] rounded-[28px] bg-[#fff0e4] p-[23px] sm:p-[30px] md:grid-cols-[.95fr_1.05fr]">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[.16em] text-[#c6450a]">
              CARE, MADE ACCESSIBLE
            </p>
            <h2 className="mt-2 text-[27px] font-bold leading-[1.1] sm:text-[30px]">
              Support in the comfort of your home
            </h2>
            <p className="mt-3 max-w-[620px] text-[13px] leading-[1.7] text-[#74685f]">
              Our trained caregivers and nursing professionals can help with daily activities,
              personal care, medication reminders, mobility support, patient observation, hygiene
              assistance and other essential needs.
            </p>
          </div>

          <div className="grid gap-[10px]">
            {[
              ["01", "Tell us what you need"],
              ["02", "Plan a home visit"],
              ["03", "Get care at home"],
            ].map(([number, text]) => (
              <div key={number} className="flex items-center gap-[12px] rounded-[14px] border border-[#f0dece] bg-white p-[13px]">
                <span className="text-[11px] font-black text-[#d95b2d]">{number}</span>
                <strong className="text-[12px]">{text}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Callout />
    </main>
  );
}

export default ServicesPage;
