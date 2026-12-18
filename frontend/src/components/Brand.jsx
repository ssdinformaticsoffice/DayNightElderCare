import { Link } from "react-router";

function Brand({ footer = false }) {
  return (
    <Link
      className={
        footer
          ? "block w-fit max-w-full rounded-xl bg-white px-3 py-2"
          : "block w-[154px] min-w-[140px] sm:w-[190px] sm:min-w-[155px]"
      }
      to="/"
      aria-label="Day Night Elder Care homepage"
    >
      <img
        className={
          footer
            ? "h-[58px] w-auto max-w-full object-contain"
            : "h-[42px] w-full object-contain object-left sm:h-[48px]"
        }
        src="/site/logo.png"
        alt="Day Night Elder Care & Home Nursing Care Services"
      />
    </Link>
  );
}

export default Brand;
