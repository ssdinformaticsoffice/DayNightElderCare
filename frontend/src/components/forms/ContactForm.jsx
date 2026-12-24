import { useState } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { toast } from "react-toastify";

function ContactForm() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name").trim(),
      email: formData.get("email").trim(),
      phone: formData.get("phone").trim(),
      message: formData.get("message").trim(),
    };

    if (data.name.length < 2) {
      toast.error("Please enter a valid name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(data.phone)) {
      toast.error("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (data.message.length < 10) {
      toast.error("Message must contain at least 10 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        toast.error(result.message || "Submission failed.");
        return;
      }

      toast.success("Thank you! Our team will contact you shortly.");

      form.reset();

    } catch (error) {
      console.error(error);
      toast.error("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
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
          <span className="text-[10px] font-extrabold text-white/80">
            Phone Number
          </span>

          <input
            className="w-full rounded-[12px] border border-white/25
             bg-white/10 px-[13px] py-[12px] text-[12px]
              text-white outline-none placeholder:text-white/40
             focus:border-[#fa9a62] focus:bg-white/16"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="Enter your 10-digit mobile number"
            maxLength={10}
            minLength={10}
            onInput={(e) => {
              e.target.value = e.target.value.replace(/\D/g, "");
            }}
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
        type="submit"
        disabled={loading}
        className="mt-5 inline-flex min-h-[45px] items-center
        justify-center gap-2.5 rounded-full
        bg-[linear-gradient(110deg,#cf392d,#f07824)]
        px-[21px] py-[12px] text-[12px] font-extrabold
        text-white shadow-[0_8px_20px_#d754272d]
        transition-all duration-300
        hover:scale-[1.03]
        disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? (
          <>
            <LoaderCircle size={18} className="animate-spin" />
            Sending...
          </>
        ) : (
          <>
            Send Message
            <ArrowRight size={16} />
          </>
        )}
      </button>
    </form>
  );
}

export default ContactForm;
