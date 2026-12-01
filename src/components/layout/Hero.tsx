import Link from "next/link";
import {
  GitHubIcon,
  LinkedInIcon,
  TwitterXIcon,
} from "@/components/reusable/icons";
import { Mail, MessageCircleQuestion } from "lucide-react";
import OpenAMAButton from "@/components/ui/OpenAMAButton";
import { FloatingParticles } from "@/components/models/lazy";

const socials = [
  { href: "https://github.com/eswar-7116", label: "eswar-7116", Icon: GitHubIcon },
  { href: "https://linkedin.com/in/eswar-dudi", label: "eswar-dudi", Icon: LinkedInIcon },
  { href: "https://x.com/EswarDudi", label: "EswarDudi", Icon: TwitterXIcon },
];

export default function Hero() {
  return (
    <section
      className="relative min-h-svh flex items-center pt-32 pb-16 px-4 sm:px-20 overflow-hidden"
      aria-label="Hero Section"
    >
      <FloatingParticles />
      <div className="relative z-10 w-full max-w-5xl mx-auto animate-slide-up">
        <p className="mb-8 inline-flex items-center gap-2 font-mono text-sm text-foreground/70">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          Open to SDE internship and full-time roles
        </p>

        <h1 className="text-5xl sm:text-7xl font-medium tracking-tight mb-6">
          Eswar Dudi
        </h1>

        <p className="text-xl sm:text-2xl text-foreground/85 max-w-2xl mb-4 leading-snug">
          Software engineer building backend services and distributed systems
        </p>

        <p className="font-mono text-sm sm:text-base text-foreground/60 mb-10">
          <span className="text-accent">$</span> backend · distributed infra ·
          full-stack
          <span className="typing-text ml-1" aria-hidden="true">&nbsp;</span>
        </p>

        <div className="flex flex-wrap gap-3 mb-12">
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 h-12 px-6 rounded-lg bg-accent text-background font-medium transition-colors hover:bg-accent/90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Mail size={18} strokeWidth={1.5} /> Request resume
          </Link>
          <OpenAMAButton className="inline-flex items-center gap-2 h-12 px-6 rounded-lg border border-foreground/10 text-foreground/85 font-medium transition-colors hover:bg-foreground/5 hover:text-foreground active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            <MessageCircleQuestion size={18} strokeWidth={1.5} /> Ask me anything
          </OpenAMAButton>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-3 border-t border-foreground/10 pt-6 font-mono text-sm">
          {socials.map(({ href, label, Icon }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-foreground/60 transition-colors hover:text-foreground"
              >
                <Icon className="h-4 w-4" />
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="mailto:eswardudi06@gmail.com"
              className="inline-flex items-center gap-2 text-foreground/60 transition-colors hover:text-foreground"
            >
              <Mail size={16} strokeWidth={1.5} />
              eswardudi06@gmail.com
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
