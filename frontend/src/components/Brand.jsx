import { Link } from "react-router";

function Brand({ footer = false }) {
  return (
    <Link
      className={
        footer
          ? "block w-[260px] max-w-full"
          : "block w-[154px] min-w-[140px] sm:w-[190px] sm:min-w-[155px]"
      }
      to="/"
      aria-label="Day Night Elder Care homepage"
    >
      <img
        className={
          footer
            ? "h-[58px] w-full object-contain object-left [&[src$='.png']]:brightness-0 [&[src$='.png']]:invert"
            : "h-[42px] w-full object-contain object-left sm:h-[48px]"
        }
        src="/site/logo.webp"
        onError={({ currentTarget }) => {
          if (currentTarget.getAttribute("src") === "/site/logo.webp") {
            currentTarget.src = "/site/logo.png";
          }
        }}
        alt="Day Night Elder Care & Home Nursing Care Services"
      />
    </Link>
  );
}

export default Brand;
