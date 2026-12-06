import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80dvh] items-center overflow-hidden bg-teal text-white">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="container-page py-32 text-center">
        <p className="font-display text-sm font-semibold tracking-[0.2em] text-gold uppercase">404</p>
        <h1 className="mx-auto mt-5 max-w-2xl text-h2 font-bold">This page doesn&apos;t exist.</h1>
        <p className="mx-auto mt-5 max-w-md text-white/70">
          The page may have moved, or the link may be incorrect.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className={buttonVariants({ size: "lg" })}>
            Back to home <ArrowRight aria-hidden className="size-4" />
          </Link>
          <Link href="/contact" className={buttonVariants({ variant: "outline-light", size: "lg" })}>
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
