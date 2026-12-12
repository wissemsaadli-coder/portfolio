import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Projects } from "@/components/sections/Projects";

export const metadata = {
  title: "Projects — Wissem Saadli",
  description: "Security engineering and full-stack projects.",
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Projects />
      </main>
      <Footer />
    </>
  );
}