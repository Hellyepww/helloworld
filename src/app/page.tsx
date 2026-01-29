import { Banner } from "@/components/landing/Banner";
import { Features } from "@/components/landing/Features";
import { Faq } from "@/components/landing/Faq";
import { Hero } from "@/components/landing/Hero";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { Top50Section } from "@/components/landing/Top50Section";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-zinc-950">
      <Banner />
      <SiteHeader />

      <main>
        <Hero />
        <Features />
        <Top50Section />
        <Faq />
      </main>

      <SiteFooter />
    </div>
  );
}
