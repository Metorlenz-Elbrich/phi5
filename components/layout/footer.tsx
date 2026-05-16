import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-surface/40 py-10">
      <div className="container-x flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-md">
          <Image
            src="/assets/phibrain-logo.png"
            alt="PhiBrain"
            width={180}
            height={64}
            className="mb-4 h-12 w-auto object-contain"
          />
          <p className="text-sm leading-6 text-muted-foreground">
            Premium websites, applications, identities and cybersecurity foundations for ambitious teams.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm font-medium text-muted-foreground">
          <Link href="#services" className="hover:text-foreground">Services</Link>
          <Link href="#story" className="hover:text-foreground">Process</Link>
          <Link href="#work" className="hover:text-foreground">Work</Link>
          <Link href="#contact" className="hover:text-foreground">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
