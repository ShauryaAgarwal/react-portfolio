import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { Research } from "@/components/portfolio/Research";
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
      { title: "Shaurya Agarwal - Software Engineer & Georgia Tech CS Grad Student" },
      {
        name: "description",
        content:
          "Software engineer at AWS and Georgia Tech CS graduate student. Selected work across cloud infrastructure, AI/ML, security, and full-stack systems.",
      },
      {
        property: "og:title",
        content: "Shaurya Agarwal - Software Engineer & Georgia Tech CS Grad Student",
      },
      {
        property: "og:description",
        content:
          "Selected work across AI, cloud infrastructure, security, and full-stack engineering.",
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
      <Research />
      <Skills />
      <Links />
      <Contact />
      <Footer />
      <Toaster theme="dark" position="bottom-right" />
    </main>
  );
}
