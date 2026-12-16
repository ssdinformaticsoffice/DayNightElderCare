import { ArrowRight, Phone } from "lucide-react";
import { phone, phoneLink } from "../../data/siteData.js";

function Callout() {
  return (
    <section className="mx-auto w-[calc(100%-40px)] max-w-[1180px] pb-16">
      <div className="reveal flex flex-col items-start justify-between gap-6 rounded-[23px] bg-[linear-gradient(105deg,#ff8d36,#ff6c00)] p-[22px] text-white sm:p-[26px] md:flex-row md:items-center md:px-[30px]">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[.16em] text-[#ffe1cf]">
            24 HOURS · MONDAY TO SUNDAY
          </p>
          <h2 className="mt-1.5 mb-1.5 text-[23px] font-bold md:text-[25px]">
            Need care at home? We’re here to help.
          </h2>
          <p className="text-[12px] text-[#fff1e8]">
            Talk with Day Night Elder  Care about home nursing and home visit
            services in Lucknow.
          </p>
        </div>

        <a
          className="flex flex-none items-center gap-2.5 rounded-full bg-white px-[18px] py-[14px] text-[12px] font-extrabold text-[#35261e] shadow-[0_7px_18px_#722d2122] transition hover:-translate-y-0.5"
          href={`tel:${phoneLink}`}
        >
          <Phone size={18} />
          {phone}
          <ArrowRight size={17} />
        </a>
      </div>
    </section>
  );
}

export default Callout;
