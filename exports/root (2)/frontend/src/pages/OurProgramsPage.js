import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Monitor, BookOpen, Cpu, Cloud, Layers, Check } from "lucide-react";

const PROGRAMS = [
  {
    title: "Smart Classrooms",
    description: "Immersive learning environments designed to revolutionize student engagement. Smart Classrooms feature interactive panels, digital tools, and real-time collaboration between teachers and students.",
    image: "https://images.unsplash.com/photo-1723987135977-ae935608939e?w=700&q=80",
    icon: Monitor,
    highlights: ["Interactive smart panels & large-format displays", "Real-time student collaboration tools", "Digital attendance & instant progress tracking"],
    link: "/store",
  },
  {
    title: "Publication Books",
    description: "Trusted educational books used across schools. Covers step-by-step learning, updated curriculum, and digital literacy skills for students at every level.",
    image: "https://images.unsplash.com/photo-1707299650004-4ae578a46077?w=700&q=80",
    icon: BookOpen,
    highlights: ["Aligned with national school curriculum", "Step-by-step structured learning path", "Available in both print and digital formats"],
    link: "/store",
  },
  {
    title: "Innovation Labs",
    description: "Hands-on labs where students explore AI, robotics, and coding. Encourages creativity, innovation, and real-world problem solving through guided maker sessions.",
    image: "https://images.unsplash.com/photo-1632835298280-ad3d64834ab8?w=700&q=80",
    icon: Cpu,
    highlights: ["Dedicated AI & robotics project stations", "Guided coding workstations for all levels", "Mentor-led maker sessions & competitions"],
    link: "/store",
  },
  {
    title: "Study Cloud App",
    description: "An all-in-one study platform with videos, notes, tests, and performance analytics to enhance learning anytime, anywhere — on any device.",
    image: "https://images.unsplash.com/photo-1766131822524-d62bf4de5430?w=700&q=80",
    icon: Cloud,
    highlights: ["Video lectures, notes, and topic summaries", "Live tests with AI performance analytics", "Accessible 24/7 across all devices"],
    link: "/ai-assistant",
  },
  {
    title: "E-Library & 3D Classrooms",
    description: "Digital libraries and immersive 3D classrooms that bring concepts to life through interactive and visual learning experiences powered by modern technology.",
    image: "https://images.unsplash.com/photo-1592901475831-4fb0be405fc9?w=700&q=80",
    icon: Layers,
    highlights: ["5,000+ curated STEM books & resources", "Immersive 3D lesson modules", "AI-powered content recommendations"],
    link: "/store",
  },
];

const OurProgramsPage = () => {
  // Scroll-reveal for program rows
  useEffect(() => {
    window.scrollTo(0, 0);
    const items = document.querySelectorAll(".program-animate");
    if (!items.length) return;
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); observer.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    items.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-enter min-h-screen bg-white pt-16">

      {/* ── Page Hero ── */}
      <div className="bg-[#F5B731] py-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#1A1A2E]/5 translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-40 h-40 rounded-full bg-[#1A1A2E]/5 -translate-x-1/2 translate-y-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <p className="text-[#1A1A2E]/60 text-xs font-bold uppercase tracking-[0.22em] mb-3">What We Offer</p>
          <h1 className="text-5xl sm:text-6xl font-black text-[#1A1A2E] leading-tight mb-5">
            Our Programs
          </h1>
          <p className="text-[#1A1A2E]/70 text-base max-w-2xl leading-relaxed">
            Welcome to our suite of cutting-edge educational solutions. From immersive Smart Classrooms to dynamic Multimedia Content and state-of-the-art Innovation Labs, we're transforming education for the digital age.
          </p>
        </div>
      </div>

      {/* ── Divider ── */}
      <div className="flex items-center justify-center gap-3 py-10">
        <div className="h-px w-16 bg-[#F5B731]/30 rounded-full" />
        <div className="h-1.5 w-10 bg-[#F5B731] rounded-full" />
        <div className="h-px w-16 bg-[#F5B731]/30 rounded-full" />
      </div>

      {/* ── Programs alternating rows ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-28">
        <div className="space-y-28">
          {PROGRAMS.map((prog, i) => (
            <div
              key={i}
              className={`program-animate flex flex-col ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} items-center gap-12 lg:gap-20`}
              data-testid={`program-item-${i}`}
            >
              {/* Image */}
              <div className="w-full lg:w-1/2 flex-shrink-0">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                  <img
                    src={prog.image}
                    alt={prog.title}
                    className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E]/30 via-transparent to-transparent" />
                  <div className="absolute top-5 left-5 w-11 h-11 bg-[#F5B731] rounded-2xl flex items-center justify-center font-black text-[#1A1A2E] text-base shadow-lg shadow-[#F5B731]/30">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#F5B731]/15 rounded-2xl flex items-center justify-center">
                    <prog.icon size={22} className="text-[#1A1A2E]" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5B731]">
                    Program {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h2 className="text-3xl lg:text-4xl font-black text-[#1A1A2E] leading-tight">
                  {prog.title}
                </h2>

                <p className="text-[#1A1A2E]/60 leading-relaxed text-base">{prog.description}</p>

                <ul className="space-y-2.5">
                  {prog.highlights.map((h, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-[#1A1A2E]/70">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#F5B731]/20 flex items-center justify-center mt-0.5">
                        <Check size={11} className="text-[#1A1A2E]" />
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>

                <Link
                  to={prog.link}
                  className="inline-flex items-center gap-2 bg-[#1A1A2E] text-white font-bold px-6 py-3 rounded-full hover:bg-[#F5B731] hover:text-[#1A1A2E] transition-all duration-200 mt-2 group"
                  data-testid={`program-learn-more-${i}`}
                >
                  Learn More
                  <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── CTA Strip ── */}
      <div className="bg-[#1A1A2E] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Ready to Transform Your <span className="text-[#F5B731]">School?</span>
          </h2>
          <p className="text-white/50 text-base mb-8">
            Join 500+ schools already using Create Mind Studio's cutting-edge programs.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/contact"
              className="flex items-center gap-2 bg-[#F5B731] text-[#1A1A2E] font-bold px-8 py-4 rounded-full hover:-translate-y-0.5 hover:shadow-xl transition-all"
              data-testid="programs-cta-contact"
            >
              Book a Free Demo <ArrowRight size={16} />
            </Link>
            <Link
              to="/store"
              className="flex items-center gap-2 border-2 border-white/20 text-white font-bold px-8 py-4 rounded-full hover:border-[#F5B731] hover:text-[#F5B731] transition-all"
              data-testid="programs-cta-store"
            >
              Visit Store
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurProgramsPage;
