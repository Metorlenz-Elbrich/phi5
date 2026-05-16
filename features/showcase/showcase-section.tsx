"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { showcaseItems } from "@/lib/site-data";

export function ShowcaseSection() {
  return (
    <section id="work" className="py-24">
      <div className="container-x">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-primary">Project showcase</p>
            <h2 className="text-4xl font-black tracking-normal sm:text-5xl">
              Built for visibility, workflow and momentum.
            </h2>
          </div>
          <p className="max-w-sm text-muted-foreground">
            A premium presentation of the original PhiBrain portfolio categories: applications, websites and design.
          </p>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {showcaseItems.map((item, index) => (
            <motion.article
              key={item.title}
              className="group relative min-h-[420px] overflow-hidden rounded-[2rem] border border-border bg-surface p-6 shadow-premium"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.08, duration: 0.55 }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/.22),transparent_35%),linear-gradient(145deg,hsl(var(--surface)),hsl(var(--surface-strong)))]" />
              <div className="relative flex h-full flex-col justify-between">
                <div>
                  <div className="mb-5 inline-flex rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-primary">
                    {item.category}
                  </div>
                  <h3 className="text-3xl font-black">{item.title}</h3>
                  <p className="mt-4 leading-7 text-muted-foreground">{item.description}</p>
                </div>
                <div className="mt-14 flex items-end justify-between">
                  <div>
                    <div className="text-5xl font-black text-gradient">{item.metric}</div>
                    <div className="mt-1 text-sm font-semibold text-muted-foreground">{item.label}</div>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background/70 transition group-hover:-translate-y-1 group-hover:border-primary">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
