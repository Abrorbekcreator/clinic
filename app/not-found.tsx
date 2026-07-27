import { ButtonLink, Glow } from "@/components/ui/Primitives";
import { EyeMark } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <div className="relative grid min-h-[80vh] place-items-center px-5 py-32">
      <Glow className="top-1/4 left-1/2 size-[32rem] -translate-x-1/2" />
      <div className="relative flex max-w-lg flex-col items-center text-center">
        <span className="grid size-16 place-items-center rounded-full bg-gradient-to-br from-gold-bright to-gold-deep text-[#17140d] shadow-[var(--shadow-gold)]">
          <EyeMark className="size-8" strokeWidth={1.5} />
        </span>
        <p className="mt-8 font-display text-[clamp(3.5rem,10vw,5.5rem)] leading-none text-gradient-gold">
          404
        </p>
        <h1 className="mt-4 font-display text-[clamp(1.6rem,4vw,2.2rem)] leading-snug text-balance">
          This page is out of focus.
        </h1>
        <p className="mt-4 text-[0.98rem] leading-relaxed text-ink-soft text-pretty">
          The page you were looking for does not exist or has moved. Everything
          else is exactly where you left it.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/#booking" variant="ghost">
            Book an appointment
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
