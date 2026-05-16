import { ShieldCheck } from "lucide-react";
import { securityPillars } from "@/lib/site-data";

export function CybersecuritySection() {
  return (
    <section id="security" className="py-24">
      <div className="container-x">
        <div className="grid gap-8 rounded-[2rem] border border-border bg-surface/78 p-6 shadow-premium backdrop-blur md:grid-cols-[0.9fr_1.1fr] md:p-10">
          <div className="flex min-h-[340px] flex-col justify-between rounded-[1.5rem] bg-[radial-gradient(circle_at_32%_20%,hsl(var(--primary)/.35),transparent_34%),linear-gradient(145deg,hsl(var(--surface-strong)),hsl(var(--background)))] p-7">
            <ShieldCheck className="text-primary" size={42} />
            <div>
              <div className="text-6xl font-black text-gradient">Secure</div>
              <p className="mt-3 max-w-sm text-muted-foreground">
                Warm digital experiences still need dependable foundations.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-primary">Cybersecurity</p>
            <h2 className="text-4xl font-black tracking-normal sm:text-5xl">
              Trustworthy protection without turning the brand cold.
            </h2>
            <p className="mt-5 leading-8 text-muted-foreground">
              PhiBrain approaches security as a practical layer inside product delivery: safer access,
              cleaner application foundations, launch checks and guidance that teams can understand.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {securityPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.label} className="rounded-2xl border border-border bg-background/55 p-4">
                    <Icon className="mb-4 text-primary" size={22} />
                    <div className="text-sm font-bold">{pillar.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
