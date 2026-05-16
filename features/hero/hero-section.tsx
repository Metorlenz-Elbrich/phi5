"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const PhiBrainScene = dynamic(
  () => import("@/features/three/phi-brain-scene").then((mod) => mod.PhiBrainScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[360px] items-center justify-center">
        <Image
          src="/assets/phibrain-logo.png"
          alt="PhiBrain logo"
          width={520}
          height={220}
          priority
          className="h-auto w-full max-w-[520px] object-contain opacity-90"
        />
      </div>
    ),
  },
);

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-hero-mesh pt-28">
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
      <div className="container-x relative grid min-h-[calc(100vh-7rem)] items-center gap-10 pb-20 lg:grid-cols-[0.92fr_1.08fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            <Sparkles size={16} />
            PhiBrain, elevated for a sharper digital era
          </div>
          <h1 className="text-balance text-5xl font-black leading-[0.98] tracking-normal sm:text-6xl lg:text-7xl">
            Premium digital products with the{" "}
            <span className="text-gradient">warmth of a startup studio.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
            PhiBrain builds websites, web apps, mobile apps, identities, UI/UX systems,
            cybersecurity foundations and digital transformation journeys for teams ready to look sharper and work smarter.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="#contact">
              <Button size="lg">
                Start a project <ArrowRight size={18} />
              </Button>
            </Link>
            <Link href="#services">
              <Button size="lg" variant="secondary">
                Explore services
              </Button>
            </Link>
          </div>
          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            {[
              ["20+", "projects"],
              ["13", "apps"],
              ["7", "core services"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-border/70 bg-surface/55 p-4 backdrop-blur">
                <div className="text-2xl font-black text-foreground">{value}</div>
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="relative hidden min-h-[560px] lg:block">
          <PhiBrainScene />
        </div>
        <div className="relative mx-auto block w-full max-w-xl lg:hidden">
          <div className="glass rounded-[2rem] p-6">
            <Image
              src="/assets/phibrain-logo.png"
              alt="PhiBrain logo"
              width={680}
              height={300}
              priority
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
