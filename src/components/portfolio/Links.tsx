import { Section, Reveal } from "./primitives";
import { Github, Linkedin, Mail, FileText } from "lucide-react";

const LINKS = [
  { label: "Resume", href: "/resume.pdf", icon: FileText },
  { label: "GitHub", href: "https://github.com/ShauryaAgarwal", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shauryaagarwal1", icon: Linkedin },
  { label: "Email", href: "#contact", icon: Mail },
];

export function Links() {
  return (
    <Section id="links" eyebrow="07 · Elsewhere" className="py-20 md:py-24">
      <Reveal>
        <div className="hairline rounded-2xl bg-card/30 p-6 md:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div className="font-serif text-2xl md:text-3xl">
              Find me <span className="serif-italic text-thread">elsewhere</span>
            </div>
            <span className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              public links
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {LINKS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group hairline flex items-center justify-between rounded-xl bg-background/40 p-4 transition-all hover:border-thread/40 hover:bg-thread/5"
              >
                <span className="mono text-[11px] uppercase tracking-[0.2em]">{label}</span>
                <Icon className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-thread" />
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
