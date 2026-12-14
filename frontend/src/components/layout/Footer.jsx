import { Link } from "react-router";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Brand from "../Brand.jsx";
import { address, email, phone, phoneLink } from "../../data/siteData.js";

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
      <div className="mx-auto grid w-[calc(100%-40px)] max-w-[1180px] gap-10 py-12 md:grid-cols-[1.2fr_.8fr_1fr] md:py-14">
        <div>
          <Brand footer />
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
            Day Night Elder Care &amp; Home Nursing Care Services is dedicated to professional
            and compassionate healthcare in the comfort of your home.
          </p>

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
            <a className="flex items-center gap-3 text-[12px] text-white/65 transition hover:text-[#ffab71]" href={`mailto:${email}`}>
              <span className="grid h-10 w-10 flex-none place-items-center rounded-[13px] bg-white/10 text-[#ff9a58]"><Mail size={15} /></span>
              <span className="min-w-0"><small className="block text-[11px] font-bold uppercase tracking-[.12em] text-white/45">Email</small><strong className="mt-1 block break-all text-[13px] text-white">{email}</strong></span>
            </a>
            <a className="flex items-center gap-3 text-[12px] text-white/65 transition hover:text-[#ffab71]" href={`tel:${phoneLink}`}>
              <span className="grid h-10 w-10 flex-none place-items-center rounded-[13px] bg-white/10 text-[#ff9a58]"><Phone size={15} /></span>
              <span><small className="block text-[11px] font-bold uppercase tracking-[.12em] text-white/45">Phone</small><strong className="mt-1 block text-[13px] text-white">{phone}</strong></span>
            </a>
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
