"use client";

import { motion } from "framer-motion";
import { services } from "@/lib/site-data";

export function ServicesSection() {
  return (
    <section id="services" className="py-24">
      <div className="container-x">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-primary">Services</p>
          <h2 className="text-4xl font-black tracking-normal sm:text-5xl">
            Everything a growing team needs to become visible, useful and trusted.
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                className="group relative overflow-hidden rounded-3xl border border-border/70 bg-surface/70 p-6 shadow-premium transition hover:-translate-y-1 hover:border-primary/60"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: index * 0.04, duration: 0.5 }}
              >
                <div className={`mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${service.accent} text-slate-950 shadow-glow`}>
                  <Icon size={22} />
                </div>
                <h3 className="text-xl font-black">{service.title}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{service.description}</p>
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-primary/10 blur-2xl transition group-hover:bg-primary/20" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
