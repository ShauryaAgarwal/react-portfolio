import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";
import { Education } from "@/components/portfolio/Education";
import { Links } from "@/components/portfolio/Links";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { SilkThread } from "@/components/portfolio/SilkThread";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Portfolio — Software Engineer & Georgia Tech CS Grad Student" },
      {
        name: "description",
        content:
          "A full-time software engineer (AI / Data / Security / Fullstack) and Georgia Tech CS grad student. Selected work, experience, research, and contact.",
      },
      {
        property: "og:title",
        content: "Portfolio — Software Engineer & Georgia Tech CS Grad Student",
      },
      {
        property: "og:description",
        content:
          "Selected work across AI, data, security, and full-stack engineering. Research interests in ML, CV, intelligence, and devices.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative">
      <SilkThread />
      <Nav />
      <Hero />
      <About />
      <Education />
      <Experience />
      <Projects />
      <Skills />
      <Links />
      <Contact />
      <Footer />
      <Toaster theme="dark" position="bottom-right" />
    </main>
  );
}
