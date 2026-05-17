import React from "react";
import Image from "next/image";
import Link from "next/link";
import CtaSection from "@/components/CtaSection";
import ProcessSection from "@/components/ProcessSection";
import MapSection from "@/components/MapSection";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  Shield, 
  Home, 
  Droplets, 
  Wind, 
  Sun, 
  Wrench,
  Activity,
  Building2,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

export const metadata = {
  title: "Premium Roofing Services | ProRoofing",
  description: "Explore our comprehensive range of high-end roofing services, from emergency leak repairs to complete roof replacements.",
};

const detailedServices = [
  {
    id: "roof-repair",
    title: "Roof Repair & Leak Fixes",
    icon: <Shield strokeWidth={1.5} className="w-8 h-8 text-amber-500" />,
    desc: "Active leak or missing shingles? We utilize advanced inspection techniques to pinpoint and resolve roofing issues with master-level precision.",
    features: [
      "Leak inspection & detection",
      "Shingle & tile repairs",
      "Wind & storm damage restoration",
      "Emergency leak containment"
    ]
  },
  {
    id: "roof-replacement",
    title: "Complete Roof Replacement",
    icon: <Home strokeWidth={1.5} className="w-8 h-8 text-amber-500" />,
    desc: "Modernize your home's exterior protection. We install premium, architectural shingles, metal roofs, and durable underlayments to ensure lasting weather resistance.",
    features: [
      "Architectural shingle installs",
      "Standing seam metal roofing",
      "Complete tear-off & deck prep",
      "Lifetime material warranties"
    ]
  },
  {
    id: "gutter-systems",
    title: "Custom Gutter Systems",
    icon: <Droplets strokeWidth={1.5} className="w-8 h-8 text-amber-500" />,
    desc: "Transform how your home handles rainfall. We design and install seamless gutters, leaf guards, and downspouts that route water safely away from your foundation.",
    features: [
      "Seamless aluminum gutters",
      "High-flow downspout fitting",
      "Premium leaf guard protection",
      "Annual cleanings & tune-ups"
    ]
  },
  {
    id: "soffit-fascia",
    title: "Soffit & Fascia Services",
    icon: <Wind strokeWidth={1.5} className="w-8 h-8 text-amber-500" />,
    desc: "Ensure proper attic ventilation and clean roofline aesthetics. We repair and replace rotten wood with premium, low-maintenance vinyl or aluminum wraps.",
    features: [
      "Attic ventilation optimization",
      "Rotten wood replacement",
      "Vinyl & aluminum fascia wraps",
      "Insect & pest proofing"
    ]
  },
  {
    id: "skylight-install",
    title: "Skylight & Ventilation Install",
    icon: <Sun strokeWidth={1.5} className="w-8 h-8 text-amber-500" />,
    desc: "Bring natural light and improved ventilation into your home. We install Energy Star certified, leak-proof skylights and solar attic vents.",
    features: [
      "Leak-free skylight fitting",
      "Solar-powered attic fans",
      "Velux certified installations",
      "Bespoke architectural flashing"
    ]
  },
  {
    id: "emergency-tarping",
    title: "Emergency Tarping & Repair",
    icon: <Wrench strokeWidth={1.5} className="w-8 h-8 text-amber-500" />,
    desc: "Rest easy during heavy storms. Our rapid response teams arrive quickly with high-durability tarps to temporarily secure active leaks and prevent property damage.",
    features: [
      "24/7 rapid storm dispatch",
      "Heavy-duty shrink wrap/tarps",
      "Temporary framing & securing",
      "Insurance claims assistance"
    ]
  },
  {
    id: "roof-inspection",
    title: "Professional Roof Inspections",
    icon: <Activity strokeWidth={1.5} className="w-8 h-8 text-amber-500" />,
    desc: "Gain absolute certainty about your roof's lifespan and health. We conduct detailed multi-point inspections for homebuyers, insurance, and routine upkeep.",
    features: [
      "Multi-point moisture audits",
      "Drone aerial photography",
      "Storm damage certifications",
      "Detailed condition reports"
    ]
  },
  {
    id: "commercial-roofing",
    title: "Commercial Roofing Solutions",
    icon: <Building2 strokeWidth={1.5} className="w-8 h-8 text-amber-500" />,
    desc: "Delivering robust, heavy-duty commercial roofing solutions for businesses. We handle flat roofs, TPO membranes, coating systems, and ongoing property maintenance.",
    features: [
      "TPO & EPDM flat roof installs",
      "Elastomeric roof coatings",
      "Scheduled commercial upkeep",
      "Commercial leak prevention"
    ]
  }
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col bg-zinc-950 pt-24">
      
      {/* ── HERO SECTION ── */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden border-b border-zinc-800/60">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image 
            src="/services-hero-v3.webp"
            fill
            alt="Luxury Roofing Services"
            className="object-cover object-center opacity-30 mix-blend-overlay"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-zinc-950/40 to-zinc-950"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-24 pb-12">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-12 h-[1px] bg-amber-500/50"></div>
            <span className="text-[11px] uppercase tracking-[0.4em] text-amber-500 font-bold">Our Services</span>
            <div className="w-12 h-[1px] bg-amber-500/50"></div>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-white tracking-tighter leading-[1.05] mb-8">
            Superior Protection for <br className="hidden md:block" />
            <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">Your Home.</span>
          </h1>
          
          <p className="text-zinc-400 text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto leading-relaxed">
            From emergency repairs to full architectural roof replacements, we deliver unparalleled craftsmanship and reliability across every facet of roofing work.
          </p>
        </div>
      </section>

      {/* ── DETAILED SERVICES GRID ── */}
      <section className="py-24 relative z-10 bg-zinc-950">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
            {detailedServices.map((service, idx) => (
              <div 
                key={service.id} 
                id={service.id}
                className="group relative bg-[#0c0e12] border border-zinc-800/60 rounded-2xl p-6 md:p-10 hover:bg-[#0f1116] hover:-translate-y-2 hover:border-amber-500/30 hover:shadow-[0_20px_40px_-15px_rgba(245,158,11,0.15)] transition-all duration-500 ease-out flex flex-col h-full overflow-hidden"
              >
                {/* Ambient Hover Glow */}
                <div className="absolute -top-32 -right-32 w-64 h-64 bg-amber-500/10 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0"></div>

                <div className="relative z-10 flex flex-col h-full">
                  
                  {/* Header Row */}
                  <div className="flex items-center gap-4 md:gap-6 mb-6 md:mb-8">
                    <div className="shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full border border-zinc-700/50 flex items-center justify-center bg-zinc-900/50 group-hover:border-amber-500/40 group-hover:bg-amber-500/5 transition-colors duration-500 shadow-[inset_0_0_15px_rgba(0,0,0,0.5)]">
                      <div className="scale-75 md:scale-100">
                        {service.icon}
                      </div>
                    </div>
                    <div>
                      <h2 className="text-white text-lg md:text-2xl font-light tracking-wide mb-1 group-hover:text-amber-500 transition-colors duration-300">
                        {service.title}
                      </h2>
                      <div className="w-8 h-[2px] bg-amber-500 group-hover:w-16 transition-all duration-500"></div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-zinc-400 text-sm md:text-[15px] font-light leading-relaxed mb-8">
                    {service.desc}
                  </p>

                  {/* Features List */}
                  <div className="mt-auto pt-6 border-t border-zinc-800/50 mb-8">
                    <h4 className="text-white text-[10px] md:text-[11px] font-bold tracking-[0.15em] uppercase mb-4 opacity-70">
                      Service Highlights
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4">
                      {service.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-[2px]" strokeWidth={2.5} />
                          <span className="text-zinc-300 text-xs md:text-sm font-light">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Mobile Action Button */}
                  <Link 
                    href="/contact"
                    className="flex items-center justify-center gap-2 w-full py-4 bg-zinc-900/50 border border-zinc-800 text-zinc-300 text-[10px] font-bold uppercase tracking-[0.2em] rounded-md group-hover:bg-amber-500 group-hover:text-zinc-950 group-hover:border-amber-500 transition-all duration-300"
                  >
                    Request this service
                    <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                  </Link>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── HOW WE WORK (Process) ── */}
      <ProcessSection />

      {/* ── SERVICE AREA (Map) ── */}
      <MapSection />

      {/* ── CTA SECTION ── */}
      <CtaSection />
      
    </main>
      <Footer />
    </>
  );
}
