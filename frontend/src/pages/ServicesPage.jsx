import Callout from "../components/shared/Callout.jsx";
import Hero from "../components/shared/Hero.jsx";
import SectionTitle from "../components/shared/SectionTitle.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import { services } from "../data/siteData.js";

function ServicesPage() {
  return (
    <main>
      <Hero
        kicker="DAY NIGHT ELDER CARE · LUCKNOW"
        title="Home healthcare for"
        highlight="every need."
        description="Professional home nursing, patient care and diagnostic visit services, arranged around your family’s needs."
      />

      <section className="mx-auto w-[calc(100%-32px)] max-w-[1180px] py-[50px] md:w-[calc(100%-40px)] md:py-[62px]">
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
