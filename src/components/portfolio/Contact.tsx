import { Section, SectionHeading, Reveal } from "./primitives";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { submitContactMessage } from "@/lib/contact.functions";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(1, "Required").max(120),
  email: z.string().trim().email("Invalid email").max(200),
  message: z.string().trim().min(1, "Required").max(4000),
});
type FormValues = z.infer<typeof schema>;

export function Contact() {
  const submit = useServerFn(submitContactMessage);
  const mutation = useMutation({
    mutationFn: (data: FormValues) => submit({ data }),
    onSuccess: () => {
      toast.success("Message sent. I'll reply soon.");
      reset();
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  return (
    <Section id="contact" eyebrow="07 · Reach out">
      <SectionHeading
        index="// silk terminates here"
        title="Let's trade"
        italic="notes."
        caption="Hiring, collaboration, research, or just a hello — the inbox is open."
      />

      <div className="grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <div className="space-y-6">
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              I read everything. Tell me what you're building, what you're stuck on, or what you'd
              like to make true together.
            </p>
            <div className="hairline rounded-xl bg-card/30 p-5">
              <div className="mono mb-2 text-[11px] uppercase tracking-[0.25em] text-thread">
                Direct
              </div>
              <a
                href="mailto:hello@example.com"
                className="font-serif text-2xl text-foreground hover:text-thread"
              >
                hello@example.com
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal className="md:col-span-7" delay={0.1}>
          <form
            onSubmit={handleSubmit((d) => mutation.mutate(d))}
            className="hairline space-y-5 rounded-2xl bg-card/30 p-6 md:p-8"
          >
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Name" error={errors.name?.message}>
                <input
                  {...register("name")}
                  className="field"
                  placeholder="Your name"
                  autoComplete="name"
                />
              </Field>
              <Field label="Email" error={errors.email?.message}>
                <input
                  {...register("email")}
                  type="email"
                  className="field"
                  placeholder="you@domain.com"
                  autoComplete="email"
                />
              </Field>
            </div>
            <Field label="Message" error={errors.message?.message}>
              <textarea
                {...register("message")}
                rows={6}
                className="field resize-none"
                placeholder="Tell me what you're working on…"
              />
            </Field>
            <div className="flex items-center justify-between pt-2">
              <div className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                Encrypted in transit · stored privately
              </div>
              <button
                type="submit"
                disabled={isSubmitting || mutation.isPending}
                className="group mono inline-flex items-center gap-2 rounded-full border border-thread/50 bg-thread/10 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-thread transition-all hover:bg-thread/20 disabled:opacity-50"
              >
                {mutation.isPending ? "Sending…" : "Send message"}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </form>
        </Reveal>
      </div>

      <style>{`
        .field {
          width: 100%;
          background: oklch(0.14 0.012 50 / 60%);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 12px 14px;
          font-size: 14px;
          color: var(--foreground);
          transition: border-color 0.2s, box-shadow 0.2s;
          font-family: var(--font-sans);
        }
        .field::placeholder { color: var(--muted-foreground); opacity: 0.7; }
        .field:focus {
          outline: none;
          border-color: var(--thread);
          box-shadow: 0 0 0 3px var(--thread-soft);
        }
      `}</style>
    </Section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <div className="mono mb-2 flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        <span>{label}</span>
        {error && <span className="text-destructive normal-case tracking-normal">{error}</span>}
      </div>
      {children}
    </label>
  );
}
