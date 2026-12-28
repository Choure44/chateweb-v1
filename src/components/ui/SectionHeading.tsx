interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  accentWord?: string;
  description?: string;
  align?: "left" | "center";
  showRule?: boolean;
  inverted?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  accentWord,
  description,
  align = "left",
  showRule = false,
  inverted = false,
  className = "",
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={`${isCentered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      {(eyebrow || showRule) && (
        <div
          className={`mb-2.5 flex items-center gap-2.5 ${
            isCentered ? "justify-center" : ""
          }`}
        >
          {showRule && (
            <span
              className={`h-0.5 w-7 rounded-full ${
                inverted ? "bg-white/75" : "bg-[#B90016]"
              }`}
              aria-hidden="true"
            />
          )}
          {eyebrow && (
            <span
              className={`text-sm font-semibold tracking-wide ${
                inverted ? "text-[#FCEBED]" : "text-[#B90016]"
              }`}
            >
              {eyebrow}
            </span>
          )}
        </div>
      )}

      <h2
        className={`font-heading text-2xl font-extrabold leading-[1.18] whitespace-pre-line sm:text-3xl lg:text-[2.15rem] ${
          inverted ? "text-white" : "text-[#15171D]"
        }`}
      >
        {title}
        {accentWord && (
          <>
            {" "}
            <span className={inverted ? "text-[#FCEBED]" : "text-[#B90016]"}>
              {accentWord}
            </span>
          </>
        )}
      </h2>

      {description && (
        <p
          className={`mt-3 text-sm leading-relaxed sm:text-[15.5px] ${
            inverted ? "text-white/80" : "text-[#525866]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
