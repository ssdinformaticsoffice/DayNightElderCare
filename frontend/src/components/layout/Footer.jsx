import { Link } from "react-router";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Brand from "../Brand.jsx";
import { address, email, phone, phoneLink } from "../../data/siteData.js";
import { ChevronRight, Facebook, Instagram, Youtube, X } from "lucide-react";

function Footer() {
  const quickLinks = [
    ["Home", "/"],
    ["About", "/about"],
    ["Services", "/services"],
    ["Our Gallery", "/gallery"],
    ["Contact Us", "/contact"],


  ];

  return (
    <footer className="bg-[linear-gradient(110deg,#182132,#111725)] text-white">
      <div className="mx-auto grid w-[calc(100%-40px)] max-w-[1180px] gap-10 py-10 md:grid-cols-[1.2fr_.8fr_1fr] md:py-14">
        <div>
          <Brand footer />
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/65 text-justify">
            DayNight ElderCare provides trusted home nursing, elderly care and patient care services in Lucknow. We are dedicated to delivering professional, compassionate and reliable healthcare right at your doorstep.
          </p>

          <div className="flex shrink-0 items-center gap-3 mt-4" aria-label="Social media links">
            <span className="mr-1 text-white/80">Follow Us :-</span>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-8 w-8 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-[#ff9a4b] hover:text-[#ff9a4b]"><Facebook size={16} /></a>
            <a href="https://www.instagram.com/daynighteldercare?utm_source=qr&avpt=MXVtOGJmaTZtdW90aw%3D%3D" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-8 w-8 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-[#ff9a4b] hover:text-[#ff9a4b]"><Instagram size={16} /></a>
            <a href="https://youtube.com/@daynighteldercare?si=oPI-jT-uzrT0sLQn" target="_blank" rel="noreferrer" aria-label="YouTube" className="grid h-8 w-8 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-[#ff9a4b] hover:text-[#ff9a4b]"><Youtube size={16} /></a>
          </div>

        </div>

        <div>
          <h3 className="text-[19px] font-bold">Quick Links</h3>
          <div className="mt-5 grid grid-cols-1 gap-y-3">
            {quickLinks.map(([label, to]) => (
              <Link
                key={to}
                className="flex items-center gap-2 text-sm text-white/65 transition hover:translate-x-1 hover:text-[#ffab71]"
                to={to}
              >
                <ArrowRight size={13} />
                {label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-[19px] font-bold">Contact Details</h3>
          <div className="mt-5 grid gap-4">
            <div className="flex items-center gap-3 text-[12px] text-white/65">
              <span className="grid h-10 w-10 flex-none place-items-center rounded-[13px] bg-white/10 text-[#ff9a58]">
                <MapPin size={15} />
              </span>
              <span className="min-w-0">
                <small className="block text-[11px] font-bold uppercase tracking-[.12em] text-white/45">
                  Address
                </small>
                <strong className="mt-1 block text-[13px] text-white">
                  {address}
                </strong>
              </span>
            </div>
            <div className="flex items-center gap-3 text-[12px] text-white/65">
              <span className="grid h-10 w-10 flex-none place-items-center rounded-[13px] bg-white/10 text-[#ff9a58]">
                <Mail size={15} />
              </span>
              <span className="min-w-0">
                <small className="block text-[11px] font-bold uppercase tracking-[.12em] text-white/45">
                  Email
                </small>
                <a href={`mailto:${email}`} className="flex items-center gap-1.5 mt-1 block text-[15px] font-bold text-white">
                  <span className="truncate">{email}</span>
                </a>
              </span>
            </div>
            <div className="flex items-center gap-3 text-[12px] text-white/65">
              <span className="grid h-10 w-10 flex-none place-items-center rounded-[13px] bg-white/10 text-[#ff9a58]">
                <Phone size={15} />
              </span>
              <div className="min-w-0">
                <small className="block text-[11px] font-bold uppercase tracking-[.12em] text-white/45">
                  Phone
                </small>

                <div className="mt-1 flex flex-wrap items-center gap-2 text-[13px] font-bold text-white">
                  <a
                    href={`tel:${phoneLink}`}
                    className="whitespace-nowrap transition hover:text-[#ffab71]"
                  >
                    {phone}
                  </a>
                  <span className="text-white/40">|</span>
                  <a
                    href="tel:+919517020212"
                    className="whitespace-nowrap transition hover:text-[#ffab71]"
                  >
                    +91 9517020212
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-[calc(100%-40px)] max-w-[1180px] flex-col justify-between gap-2 py-4 text-[11px] text-white/55 sm:flex-row">
          <div>
            <span className="text-sm">© 2026 DayNight ElderCare &amp; Home Nursing Care Services <a href="https://ssdinformatics.com" target="_blank" rel="noopener noreferrer"><span>Designed by <strong className="text-[#ffab71]">SSD Informatics Pvt. Ltd.</strong></span></a></span>

          </div>
          <div>
            <span className="text-sm">Care Today. Comfort Always.</span>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
