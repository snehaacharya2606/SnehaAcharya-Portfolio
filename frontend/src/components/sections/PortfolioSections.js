"use client";

import usePortfolioData from "@/hooks/usePortfolioData";
import { API_BASE_URL } from "@/services/portfolioService";
import HeroSection from "@/components/sections/HeroSection";
import PhilosophySection from "@/components/sections/PhilosophySection";
import SelectedWorksSection from "@/components/sections/SelectedWorksSection";
import ResumeSection from "@/components/sections/ResumeSection";
import ContactSection from "@/components/sections/ContactSection";
import BubbleButton from "@/components/ui/BubbleButton";

/**
 * Client container that fetches every portfolio section from its own
 * NestJS endpoint and displays clean loading or retry UI when needed.
 */
function PortfolioSections() {
  const { portfolio, isLoading, error, reload } = usePortfolioData();

  if (isLoading) {
    return (
      <div className="w-full max-w-7xl mx-auto px-margin-mobile md:px-margin py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center animate-pulse">
          <div className="lg:col-span-7 space-y-5">
            <div className="h-7 w-56 rounded-full bg-surface-container-high" />
            <div className="h-14 w-full max-w-xl rounded-2xl bg-surface-container-high" />
            <div className="h-24 w-full max-w-lg rounded-2xl bg-surface-container" />
            <div className="flex gap-4">
              <div className="h-12 w-44 rounded-full bg-bubblegum-light" />
              <div className="h-12 w-44 rounded-full bg-surface-container" />
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] w-full rounded-3xl bg-surface-container-high border-2 border-outline-variant" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !portfolio) {
    return (
      <section className="w-full max-w-3xl mx-auto px-margin-mobile md:px-margin py-20">
        <div className="bg-white p-8 rounded-3xl border-2 border-bubblegum-pink pop-shadow text-center flex flex-col items-center gap-4">
          <span className="px-3 py-1 rounded-full bg-bubblegum-light border border-bubblegum-pink font-label-sm text-xs font-bold text-bubblegum-hot uppercase">
            Backend Connection Required
          </span>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-on-surface">
            Unable to reach the NestJS API
          </h1>
          <p className="font-body-md text-sm text-on-surface-variant max-w-lg leading-relaxed">
            Make sure your NestJS backend is running on{" "}
            <code className="font-label-sm bg-marshmallow px-2 py-0.5 rounded border border-outline-variant">
              {API_BASE_URL}
            </code>{" "}
            (<code className="font-label-sm">cd backend &amp;&amp; npm run dev</code>).
            Details: {error}
          </p>
          <BubbleButton onClick={reload} variant="primary">
            Retry API Connection
          </BubbleButton>
        </div>
      </section>
    );
  }

  return (
    <div className="flex flex-col w-full">
      <HeroSection data={portfolio.hero} />
      <PhilosophySection data={portfolio.philosophy} />
      <SelectedWorksSection data={portfolio.selectedWorks} />
      <ResumeSection data={portfolio.experience} />
      <ContactSection data={portfolio.contact} />
    </div>
  );
}

export default PortfolioSections;
