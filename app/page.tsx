import { AnalysisForm } from "@/components/AnalysisForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <section id="analyze" className="mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <AnalysisForm />
      </section>
      <Footer />
    </main>
  );
}
