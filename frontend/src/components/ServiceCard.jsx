import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

function ServiceCard({ service, index, compact = false }) {
  const Icon = service.icon;

  return (
    <article
      className={`reveal group flex min-w-0 flex-col overflow-hidden rounded-[17px] border border-[#e9e1d8] bg-[linear-gradient(160deg,#fff_0%,#fffaf5_100%)] shadow-[0_8px_21px_#1720330c] transition duration-300 hover:-translate-y-1 hover:border-[#e9a57d] hover:shadow-[0_16px_30px_#17203318] ${
        compact ? "md:rounded-[20px]" : ""
      }`}
    >
      <div className="relative h-[120px] flex-none overflow-hidden bg-[#eee7df] sm:h-[138px] md:h-[158px]">
        <img
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.035]"
          src={service.image}
          alt={`${service.name} service`}
          loading={index > 3 ? "lazy" : "eager"}
        />
        <span className="absolute bottom-[10px] left-[12px] grid h-[38px] w-[38px] place-items-center rounded-[12px] border-2 border-white bg-[#fff6ed] text-[#c4450d]">
          <Icon size={21} />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-[12px] sm:p-[15px] md:p-6">
        <p className="mb-1 text-[8px] font-extrabold tracking-[.13em] text-[#a4441b]">
          0{index + 1} / HOME CARE
        </p>
        <h3 className="mt-0 text-[15px] font-bold text-[#202633] sm:text-[16px]">
          {service.name}
        </h3>
        <p className="mt-[6px] text-[12px] leading-[1.55] text-[#4a515c]">
          {service.text}
        </p>
        <Link
          className="mt-auto inline-flex items-center gap-[7px] pt-[11px] text-[10px] font-extrabold text-[#a63a0c]"
          to="/contact"
        >
          Know more
          <ArrowRight size={14} className="transition group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}

export default ServiceCard;
