import { useState } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { CaseStudy } from "@/components/CaseStudy";
import { PastBuilds } from "@/components/PastBuilds";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { TechnicalPortfolio } from "@/components/TechnicalPortfolio";
import { Contact } from "@/components/Contact";
import type { ServiceName } from "@/data/services";

const Index = () => {
  const [service, setService] = useState<ServiceName | "">("");
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services onSelect={setService} />
        <CaseStudy />
        <PastBuilds />
        <TechnicalPortfolio onSelect={setService} />
        <Projects />
        <About />
        <Contact service={service} onServiceChange={setService} />
      </main>
      <footer className="py-8 px-5 bg-waypoint-navy text-white/80 border-t border-white/15">
        <div className="max-w-7xl mx-auto text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Waypoint Labs LLC.</p>
        </div>
      </footer>
    </div>
  );
};
export default Index;
