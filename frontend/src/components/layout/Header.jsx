import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router";
import { ArrowRight, ChevronRight, Facebook, Instagram, Mail, Menu, Phone, Youtube, X } from "lucide-react";
import Brand from "../Brand.jsx";
import { email, navLinks, phone, phoneLink } from "../../data/siteData.js";

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <>
      <div className="relative z-[45] bg-[linear-gradient(100deg,#151b29,#232b3a)]">
        <div className="mx-auto flex min-h-[38px] w-[calc(100%-24px)] max-w-[1180px] items-center justify-between gap-2 py-1.5 text-[10px] font-semibold text-white sm:w-[calc(100%-40px)] sm:text-[11px]">
          <div className="flex min-w-0 items-center gap-3 sm:gap-5">
            <div className="flex items-center gap-2 whitespace-nowrap">
              <Phone size={13} className="shrink-0 text-[#ff9a4b]" />

              <a
                href={`tel:${phoneLink}`}
                className="transition hover:text-[#ff9a4b]"
              >
                {phone}
              </a>

              <span className="text-white/40">|</span>

              <a
                href="tel:+919517020212"
                className="transition hover:text-[#ff9a4b]"
              >
                +91 9517020212
              </a>
            </div>

            <a href={`mailto:${email}`} className="flex items-center gap-1.5">
              <Mail size={13} className="shrink-0 text-[#ff9a4b]" />
              <span className="hidden truncate sm:inline">{email}</span>
            </a>
          </div>

          <div className="flex shrink-0 items-center gap-1.5" aria-label="Social media links">
            <span className="mr-1 hidden text-white/80 sm:inline">Follow Us :-</span>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-7 w-7 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-[#ff9a4b] hover:text-[#ff9a4b]"><Facebook size={13} /></a>
            <a href="https://www.instagram.com/daynighteldercare?utm_source=qr&avpt=MXVtOGJmaTZtdW90aw%3D%3D" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-7 w-7 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-[#ff9a4b] hover:text-[#ff9a4b]"><Instagram size={13} /></a>
            <a href="https://youtube.com/@daynighteldercare?si=oPI-jT-uzrT0sLQn" target="_blank" rel="noreferrer" aria-label="YouTube" className="grid h-7 w-7 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-[#ff9a4b] hover:text-[#ff9a4b]"><Youtube size={13} /></a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 mx-auto -mb-[75px] w-full bg-white/95 shadow-[0_5px_24px_rgba(26,32,51,.08)] backdrop-blur-lg">
        <div className="mx-auto flex h-[65px] w-[calc(100%-40px)] max-w-[1190px] items-center justify-between gap-4">
          <Brand />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {navLinks.map(([label, to]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `relative rounded-full px-[13px] py-[10px] text-[12px] font-bold transition duration-200 hover:-translate-y-px hover:text-[#c34b1d] ${isActive
                    ? "bg-transparent text-[#e64a08] after:absolute after:right-[13px] after:bottom-[1px] after:left-[13px] after:h-0.5 after:rounded after:bg-[#f15a18]"
                    : "text-[#49443f] hover:bg-[#fff1e5]"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <a
            href={`tel:${phoneLink}`}
            className="hidden items-center gap-2 rounded-full bg-[linear-gradient(110deg,#da3d08,#f36500)] px-5 py-3 text-xs font-extrabold text-white shadow-[0_7px_18px_#e45b2926] transition hover:-translate-y-0.5 md:inline-flex"
          >
            Call Anytime
            <ArrowRight size={15} />
          </a>

          <button
            className="grid h-11 w-11 place-items-center rounded-[14px] border-0 bg-[#fff0e5] text-[#db5b22] lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

        <nav
          className={`${open ? "grid" : "hidden"} absolute right-0 left-0 top-full rounded-b-[24px] bg-white px-[22px] pb-5 pt-3 shadow-[0_18px_26px_#21161017] lg:hidden`}
          aria-label="Mobile navigation"
        >
          {navLinks.map(([label, to]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `flex items-center justify-between border-b border-[#f3e9e0] px-[3px] py-[14px] text-[14px] font-bold ${isActive ? "text-orange-600" : "text-[#211c19]"
                }`
              }
            >
              {label}
              <ChevronRight size={16} />
            </NavLink>
          ))}
          <a className="flex items-center gap-2.5 px-1 pt-4 pb-1 text-[13px] font-extrabold text-[#ca4924]" href={`tel:${phoneLink}`}>
            <Phone size={16} /> Call {phone}
          </a>
        </nav>
      </header>
    </>
  );
}

export default Header;
