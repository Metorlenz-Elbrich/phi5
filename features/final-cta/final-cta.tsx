import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section id="contact" className="py-24">
      <div className="container-x overflow-hidden rounded-[2.5rem] border border-primary/30 bg-[radial-gradient(circle_at_20%_20%,hsl(var(--primary)/.28),transparent_32%),linear-gradient(135deg,hsl(var(--surface)),hsl(var(--surface-strong)))] p-8 shadow-glow md:p-14">
        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-primary">Entrer en contact</p>
          <h2 className="text-4xl font-black tracking-normal sm:text-6xl">
            Ready to multiply your digital presence?
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
            Bring the idea, workflow or brand challenge. PhiBrain will shape it into a polished digital product with clarity, craft and momentum.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="mailto:hello@phibrain.example">
              <Button size="lg">
                Write to PhiBrain <ArrowRight size={18} />
              </Button>
            </Link>
            <Link href="tel:+237696415759">
              <Button size="lg" variant="secondary">
                <Phone size={18} /> 696 415 759
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
