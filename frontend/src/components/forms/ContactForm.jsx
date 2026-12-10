import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { phone } from "../../data/siteData.js";

function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <form
      className="reveal rounded-[25px] bg-[#202938] p-[18px] text-white shadow-[0_20px_45px_#17203327] sm:p-[23px]"
      onSubmit={handleSubmit}
    >
      <p className="text-[11px] font-extrabold uppercase tracking-[.16em] text-[#e46d26]">
        SEND US A MESSAGE
      </p>
      <h2 className="mt-2 text-[28px] font-bold sm:text-[32px]">How can we help?</h2>
      <p className="mt-2 text-sm leading-6 text-white/65">
        Share a few details and we’ll help you plan the next step.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="grid gap-[7px]">
          <span className="text-[10px] font-extrabold text-white/80">Your Name</span>
          <input
            className="w-full rounded-[12px] border border-white/25 bg-white/10 px-[13px] py-[12px] text-[12px] text-white outline-none placeholder:text-white/40 focus:border-[#fa9a62] focus:bg-white/16"
            name="name"
            placeholder="Your name"
            required
          />
        </label>

        <label className="grid gap-[7px]">
          <span className="text-[10px] font-extrabold text-white/80">E-mail</span>
          <input
            className="w-full rounded-[12px] border border-white/25 bg-white/10 px-[13px] py-[12px] text-[12px] text-white outline-none placeholder:text-white/40 focus:border-[#fa9a62] focus:bg-white/16"
            name="email"
            type="email"
            placeholder="you@example.com"
            required
          />
        </label>

        <label className="grid gap-[7px] sm:col-span-2">
          <span className="text-[10px] font-extrabold text-white/80">Message</span>
          <textarea
            className="w-full rounded-[12px] border border-white/25 bg-white/10 px-[13px] py-[12px] text-[12px] text-white outline-none placeholder:text-white/40 focus:border-[#fa9a62] focus:bg-white/16"
            name="message"
            rows="5"
            placeholder="Tell us what kind of care you’re looking for"
            required
          />
        </label>
      </div>

      <button
        className="mt-5 inline-flex min-h-[45px] items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(110deg,#cf392d,#f07824)] px-[21px] text-[12px] font-extrabold text-white shadow-[0_8px_20px_#d754272d]"
        type="submit"
      >
        Send Message
        <ArrowRight size={16} />
      </button>

      {sent && (
        <p className="mt-3 text-xs text-amber-200">
          Thanks. To submit your enquiry, please call {phone}; this front-end form needs the site’s
          message service connected.
        </p>
      )}
    </form>
  );
}

export default ContactForm;
