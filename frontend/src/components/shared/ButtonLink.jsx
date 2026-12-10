import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

function ButtonLink({ to, children, outline = false }) {
  return (
    <Link
      to={to}
      className={`inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full px-[21px] text-[12px] font-extrabold text-white transition duration-300 hover:-translate-y-0.5 ${
        outline
          ? "border border-white/70 bg-white/10 shadow-none hover:bg-white/20"
          : "bg-[linear-gradient(110deg,#fa4d29,#ff7934)] shadow-[0_7px_20px_#ed5b2938]"
      }`}
    >
      {children}
      <ArrowRight size={17} />
    </Link>
  );
}

export default ButtonLink;
