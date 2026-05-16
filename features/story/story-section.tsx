"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { storySteps } from "@/lib/site-data";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

export function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !stageRef.current) return;

    const context = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: stageRef.current,
        scrub: 0.7,
        onUpdate: (self) => {
          const index = Math.min(storySteps.length - 1, Math.floor(self.progress * storySteps.length));
          setActive(index);
        },
      });
    }, sectionRef);

    return () => context.revert();
  }, [prefersReducedMotion]);

  return (
    <section id="story" ref={sectionRef} className="story-pin relative bg-surface/35">
      <div ref={stageRef} className="story-stage container-x grid items-center gap-10 py-24 lg:grid-cols-[0.86fr_1.14fr]">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-primary">Interactive story</p>
          <h2 className="text-4xl font-black tracking-normal sm:text-5xl">
            From a bright idea to a useful digital product.
          </h2>
          <p className="mt-5 max-w-lg leading-8 text-muted-foreground">
            The transformation flow preserves PhiBrain&apos;s original accessible promise and upgrades the delivery into a more strategic, premium product journey.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-7 top-10 hidden h-[calc(100%-5rem)] w-px bg-border md:block" />
          <div className="space-y-4">
            {storySteps.map((step, index) => (
              <motion.article
                key={step.title}
                animate={{
                  opacity: active === index ? 1 : 0.48,
                  scale: active === index ? 1 : 0.985,
                }}
                transition={{ duration: 0.35 }}
                className="relative rounded-3xl border border-border bg-background/72 p-6 shadow-premium backdrop-blur"
              >
                <div className="mb-4 inline-flex rounded-full bg-primary/12 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-primary">
                  {step.eyebrow}
                </div>
                <h3 className="text-2xl font-black">{step.title}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{step.body}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
