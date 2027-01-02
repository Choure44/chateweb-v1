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
                inverted ? "bg-white/80" : "bg-[#B90016]"
              }`}
              aria-hidden="true"
            />
          )}
          {eyebrow && (
            <span
              className={`text-sm font-semibold ${
                inverted ? "text-[#FCEBED]" : "text-[#B90016]"
              }`}
            >
              {eyebrow}
            </span>
          )}
        </div>
      )}

      <h2
        className={`font-heading text-2xl font-semibold uppercase leading-[1.22] tracking-[0.01em] whitespace-pre-line sm:text-[1.75rem] lg:text-[2rem] ${
          inverted ? "text-white" : "text-[#B90016]"
        }`}
      >
        {title}
        {accentWord && (
          <>
            {" "}
            <span className={inverted ? "text-[#FCEBED]" : "text-[#1C1B19]"}>
              {accentWord}
            </span>
          </>
        )}
      </h2>

      {isCentered && showRule && (
        <span
          aria-hidden="true"
          className={`mx-auto mt-3 block h-[2px] w-11 rounded-full ${
            inverted ? "bg-white/80" : "bg-[#B90016]"
          }`}
        />
      )}

      {description && (
        <p
          className={`mt-4 text-[15px] font-normal leading-[1.8] sm:text-base ${
            inverted ? "text-white/85" : "text-[#5C5852]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
