"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/providers/theme-provider";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#story" },
  { label: "Work", href: "#work" },
  { label: "Security", href: "#security" },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.header
      className="fixed left-0 right-0 top-4 z-50"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <nav className="container-x glass flex h-16 items-center justify-between rounded-full px-4">
        <Link href="#" className="flex items-center gap-3" aria-label="PhiBrain home">
          <Image
            src="/assets/phibrain-logo.png"
            alt="PhiBrain"
            width={154}
            height={54}
            priority
            className="h-10 w-auto object-contain"
          />
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted/70 hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </Button>
          <Link
            href="#contact"
            className="hidden rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5 hover:bg-primary/90 sm:inline-flex"
          >
            Start a project
          </Link>
          <Button type="button" variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
            <Menu size={19} />
          </Button>
        </div>
      </nav>
    </motion.header>
  );
}
