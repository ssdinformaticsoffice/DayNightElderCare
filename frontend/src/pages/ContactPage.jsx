import { ArrowRight, Clock3, MapPin, Phone } from "lucide-react";
import ContactForm from "../components/forms/ContactForm.jsx";
import Hero from "../components/shared/Hero.jsx";
import SectionTitle from "../components/shared/SectionTitle.jsx";
import { address, phone, phoneLink, secondPhone } from "../data/siteData.js";

function ContactPage() {
  return (
    <main>
      <Hero
        kicker="WE’RE HERE TO HELP"
        title="Contact DayNight"
        highlight="ElderCare."
        description="Get in touch with our team for reliable home nursing and elder care services. We're here to answer your questions and provide the care your loved ones deserve."
        image="/site/services/doctor-on-call-visit.jpg"
        imageAlt="Healthcare professional ready to help"
      />

      <section className="mx-auto w-[calc(100%-32px)] max-w-[1280px] py-[50px] md:w-[calc(100%-40px)] md:py-[62px]">
        <div className="grid items-start gap-7 md:grid-cols-[.9fr_1.25fr] md:gap-[42px]">
          <div>
            <SectionTitle
              kicker="CONTACT US"
              title="We’re here to provide professional home nursing care."
              text="Call anytime or send our team a message. We’re available around the clock, Monday to Sunday."
            />
            <a
              className="reveal mt-3 flex items-center gap-[14px] rounded-[17px] border border-[#f0e5da] bg-white p-[15px] shadow-[0_8px_20px_#40210e08] transition hover:translate-x-1 hover:border-[#eeac84]"
              href={`tel:${phoneLink}`}
            >
              <span className="grid h-[45px] w-[45px] flex-none place-items-center rounded-[14px] bg-[#fff0e4] text-[#d65a2d]">
                <Phone />
              </span>

              <div>
                <small className="block text-[9px] font-black tracking-[.13em] text-[#ce6234]">
                  CALL ANYTIME 24/7
                </small>

                <a href={`tel:${phoneLink}`} className="mt-1 block text-[12px] font-bold">
                  {phone}
                </a>

                <a href={`tel:${secondPhone}`} className="mt-1 block text-[12px] font-bold">
                  {secondPhone}
                </a>
              </div>

              <ArrowRight className="ml-auto" size={18} />
            </a>

            <div className="reveal mt-3 flex items-center gap-[14px] rounded-[17px] border border-[#f0e5da] bg-white p-[15px] shadow-[0_8px_20px_#40210e08]">
              <span className="grid h-[45px] w-[45px] flex-none place-items-center rounded-[14px] bg-[#fff0e4] text-[#d65a2d]">
                <MapPin />
              </span>
              <div>
                <small className="block text-[9px] font-black tracking-[.13em] text-[#ce6234]">
                  ADDRESS
                </small>
                <strong className="mt-1 block text-[12px] capitalize">
                  {address}
                </strong>
              </div>
            </div>

            <div className="reveal mt-3 flex items-center gap-[14px] rounded-[17px] border border-[#f0e5da] bg-white p-[15px] shadow-[0_8px_20px_#40210e08]">
              <span className="grid h-[45px] w-[45px] flex-none place-items-center rounded-[14px] bg-[#fff0e4] text-[#d65a2d]">
                <Clock3 />
              </span>
              <div>
                <small className="block text-[9px] font-black tracking-[.13em] text-[#ce6234]">
                  OPENING HOURS
                </small>
                <strong className="mt-1 block text-[12px]">
                  Monday – Sunday · 24 Hours Service
                </strong>
              </div>
            </div>

            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(address)}`}
              target="_blank"
              rel="noreferrer"
              className="reveal mt-5 flex min-h-[190px] items-center justify-between overflow-hidden rounded-[19px] border border-[#f0e5da] bg-[linear-gradient(135deg,#fffaf5,#fff1e6)] px-6 py-5 shadow-[0_10px_28px_#40210e0b] transition hover:-translate-y-1 hover:border-[#eeac84]"
            >
              <div className="relative z-[1] max-w-[150px]">
                <small className="block text-[9px] font-black uppercase tracking-[.13em] text-[#ce6234]">
                  Find our location
                </small>
                <strong className="mt-2 block text-[16px] leading-tight text-[#26334a]">
                  We are close to Medanta Hospital
                </strong>
                <span className="mt-3 flex items-center gap-2 text-[11px] font-extrabold text-[#c34d2b]">
                  Open directions <ArrowRight size={14} />
                </span>
              </div>

              <div
                className="relative h-[140px] w-[170px] shrink-0"
                aria-hidden="true"
              >
                <svg
                  className="absolute inset-0 h-full w-full"
                  viewBox="0 0 170 140"
                  fill="none"
                >
                  <path
                    d="M12 118C32 92 46 110 64 82C82 54 102 70 126 38"
                    stroke="#DDAF91"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="7 8"
                  />
                  <circle
                    cx="12"
                    cy="118"
                    r="7"
                    fill="#FFF7EF"
                    stroke="#D65A2D"
                    strokeWidth="3"
                  />
                  <circle cx="126" cy="38" r="14" fill="#D65A2D" />
                  <path
                    d="M126 54C126 54 111 37 111 28C111 19.716 117.716 13 126 13C134.284 13 141 19.716 141 28C141 37 126 54 126 54Z"
                    fill="#D65A2D"
                  />
                  <circle cx="126" cy="27" r="5" fill="white" />
                  <path
                    d="M64 82C58 74 61 65 70 61C79 57 88 63 88 72C88 80 78 88 64 82Z"
                    fill="#24344F"
                  />
                  <path d="M69 62C69 62 76 49 83 54C90 59 83 66 69 62Z" fill="#F07824" />
                  <path
                    d="M73 83V103M73 103L63 116M73 103L83 116"
                    stroke="#24344F"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M72 91L58 82M74 91L91 80"
                    stroke="#24344F"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M138 120H160M149 109V131"
                    stroke="#F07824"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="149"
                    cy="120"
                    r="19"
                    fill="#F07824"
                    fillOpacity=".08"
                    stroke="#F07824"
                    strokeOpacity=".35"
                  />
                </svg>
              </div>
            </a>
          </div>

          <div className="grid gap-5">
            <ContactForm />

            <div className="reveal overflow-hidden rounded-[19px] border border-[#e8dfd6] bg-white shadow-[0_12px_30px_#40210e12]">
              <iframe
                className="block h-[300px] w-full border-0 md:h-[360px]"
                title="Day Night Elder Care location"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  address
                )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ContactPage;
