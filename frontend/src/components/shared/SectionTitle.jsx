function SectionTitle({ kicker, title, text, center = false }) {
  return (
    <div className={`mb-8 ${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      <p className="text-[11px] font-extrabold uppercase tracking-[.16em] text-[#c6450a]">
        {kicker}
      </p>
      <h2 className="mt-2 text-3xl font-bold leading-tight tracking-tight text-[#211c19] md:text-[2.6rem]">
        {title}
      </h2>
      {text && (
        <p className="mt-3 text-sm leading-7 text-[#756a61] md:text-base">
          {text}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;
