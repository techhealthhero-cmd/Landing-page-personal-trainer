import Reveal from "@/components/Reveal";

export default function SectionHeading({
  label,
  title,
  description,
  align = "center",
}: {
  label?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  const alignClasses = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <Reveal className={`flex flex-col gap-4 ${alignClasses}`}>
      {label ? (
        <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-accent">
          {label}
        </span>
      ) : null}
      <h2 className="text-balance text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.15] font-display max-w-3xl">
        {title}
      </h2>
      {description ? (
        <p className="text-balance max-w-2xl text-base sm:text-lg text-foreground-muted leading-relaxed">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
