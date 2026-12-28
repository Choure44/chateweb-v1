import { CTAButton } from "@/components/ui/CTAButton";

export default function NotFound() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
        <span className="inline-flex items-center rounded-full border border-[#F2CFD4] bg-[#FDF4F5] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#B90016]">
          Page Not Found · 404
        </span>
        <h1 className="mt-4 font-heading text-3xl font-extrabold text-[#15171D] sm:text-4xl">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#525866] sm:text-base">
          The page you are looking for may have moved or does not exist. Return
          to the homepage or reach out to our campus office.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <CTAButton href="/">Return to Home</CTAButton>
          <CTAButton href="/contact" variant="secondary">
            Contact School Office
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
