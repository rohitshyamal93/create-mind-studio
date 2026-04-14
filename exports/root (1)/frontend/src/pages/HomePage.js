import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { ArrowRight, Star, Brain, BarChart2, BookOpen, Cpu, Check } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

/* ── Decorative abstract shapes ──────────────────── */
const ShapeBlob = ({ className = "" }) => (
  <div className={`absolute pointer-events-none ${className}`}>
    <svg width="220" height="220" viewBox="0 0 220 220" fill="none">
      <path d="M110 10 Q190 30 210 110 Q230 190 110 210 Q30 230 10 110 Q-10 30 110 10Z"
        fill="#1A1A2E" fillOpacity="0.045" />
    </svg>
  </div>
);
const RingShape = ({ className = "" }) => (
  <div className={`absolute pointer-events-none ${className}`}>
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
      <circle cx="60" cy="60" r="54" stroke="#1A1A2E" strokeOpacity="0.08" strokeWidth="12" />
    </svg>
  </div>
);
const DotGrid = ({ className = "" }) => (
  <div className={`absolute pointer-events-none ${className}`}>
    <svg width="90" height="90" viewBox="0 0 90 90" fill="none">
      {[0,1,2].map(row => [0,1,2].map(col => (
        <circle key={`${row}-${col}`} cx={15 + col*30} cy={15 + row*30} r="3"
          fill="#1A1A2E" fillOpacity="0.12" />
      )))}
    </svg>
  </div>
);
const BlobCorner = ({ className = "" }) => (
  <svg className={`doodle absolute ${className}`} width="160" height="160" viewBox="0 0 160 160" fill="none">
    <path d="M0 120 Q30 0 80 20 Q130 40 160 0 L160 160 L0 160 Z" fill="#F5B731" opacity="0.18"/>
  </svg>
);

/* ── Page ─────────────────────────────────────────── */
const HomePage = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get(`${API}/products`).then(r => setProducts(r.data.slice(0, 3))).catch(() => {});
  }, []);

  const stats = [
    { value: "10K+", label: "Students Enrolled" },
    { value: "500+", label: "Schools Empowered" },
    { value: "50+",  label: "STEM Products"     },
    { value: "98%",  label: "Satisfaction Rate" },
  ];

  const features = [
    { icon: Brain,    title: "AI Study Assistant", desc: "24/7 AI tutor that answers questions, explains STEM concepts, and guides students through personalized learning.", path: "/ai-assistant" },
    { icon: BarChart2,title: "Progress Analytics", desc: "Real-time performance tracking with AI-driven insights to identify weak spots.",                              path: "/dashboard"    },
    { icon: BookOpen, title: "Quiz Generator",     desc: "AI-powered quiz creation for any topic — MCQs, coding challenges, and more.",                               path: "/quiz"         },
    { icon: Cpu,      title: "LMS Platform",       desc: "Complete learning management system for teachers, students, and administrators.",                            path: "/login"        },
  ];

  const steps = [
    "Create your account and select your role",
    "Browse and purchase STEM kits or digital plans",
    "Start learning with AI-powered tools",
  ];
  const stepColors = ["bg-[#F5B731]", "bg-green-400", "bg-blue-400"];

  return (
    <div className="overflow-x-hidden">

      {/*══════════════════════════════════════════════
          HERO — premium yellow, single CTA
      ══════════════════════════════════════════════*/}
      <section className="bg-[#F5B731] pt-16 relative overflow-hidden min-h-[92vh] flex flex-col">

        {/* Geometric decorators */}
        <ShapeBlob className="top-0 right-8 -translate-y-1/4 translate-x-1/4" />
        <ShapeBlob className="bottom-8 left-0 translate-y-1/4 -translate-x-1/4" />
        <RingShape className="top-28 left-12 opacity-70" />
        <DotGrid  className="bottom-24 right-16 opacity-80" />
        <div className="absolute top-1/2 right-1/4 w-6 h-6 rounded-full bg-[#1A1A2E]/10" />
        <div className="absolute top-1/3 left-1/3 w-3 h-3 rounded-full bg-[#1A1A2E]/10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 flex-1 flex flex-col">

          {/* Top row: headline LEFT · desc + single CTA RIGHT */}
          <div className="flex flex-col lg:flex-row items-start justify-between gap-10 mb-12">

            {/* LEFT — heading block */}
            <div className="max-w-2xl" data-testid="hero-heading">
              {/* Label pill */}
              <div className="inline-flex items-center gap-2 bg-[#1A1A2E]/10 border border-[#1A1A2E]/15 rounded-full px-4 py-1.5 text-xs font-bold text-[#1A1A2E] uppercase tracking-widest mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1A1A2E]" />
                Next-Gen EdTech Platform
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-[#1A1A2E] leading-[1.05] tracking-tight">
                Unleash a New<br />
                <span className="badge-dark text-5xl sm:text-6xl lg:text-7xl">Learning</span><br />
                Paradigm.
              </h1>
            </div>

            {/* RIGHT — desc + single CTA */}
            <div className="lg:mt-16 max-w-sm space-y-6" data-testid="hero-description">
              <p className="text-[#1A1A2E]/70 text-base leading-relaxed">
                We're here to revolutionize education through innovative tech-enabled solutions, empowering schools and colleges across India to shape the future of learning.
              </p>
              <Link
                to="/store"
                className="inline-flex items-center gap-2 bg-[#1A1A2E] text-white font-bold px-8 py-4 rounded-full hover:bg-white hover:text-[#1A1A2E] transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                data-testid="hero-explore-btn"
              >
                Get Started <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Hero illustration */}
          <div className="relative flex justify-center flex-1 min-h-0">
            <div className="relative w-full max-w-4xl">
              <div className="rounded-3xl overflow-hidden shadow-2xl ring-1 ring-[#1A1A2E]/5">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=85"
                  alt="Students learning online"
                  className="w-full h-72 sm:h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#F5B731]/25 via-transparent to-transparent rounded-3xl" />
              </div>

              {/* Floating badge — satisfaction */}
              <div className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 bg-white rounded-2xl px-4 py-3 shadow-2xl ring-1 ring-[#F5EDD8]" data-testid="hero-satisfaction-badge">
                <div className="text-3xl font-black text-[#1A1A2E]" style={{ fontFamily: "'Outfit', sans-serif" }}>98%</div>
                <div className="text-xs text-[#1A1A2E]/50 font-semibold">Satisfaction</div>
              </div>

              {/* Floating badge — students */}
              <div className="absolute -left-3 sm:-left-5 bottom-8 bg-white rounded-2xl px-4 py-3 shadow-2xl ring-1 ring-[#F5EDD8]">
                <div className="text-3xl font-black text-[#1A1A2E]" style={{ fontFamily: "'Outfit', sans-serif" }}>10K+</div>
                <div className="text-xs text-[#1A1A2E]/50 font-semibold">Students</div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/*══════════════════════════════════════════════
          STATS BAR
      ══════════════════════════════════════════════*/}
      <section className="bg-[#FDF9F1] border-b border-[#EDE5D0] py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-[#EDE5D0]">
            {stats.map((s, i) => (
              <div key={i} className="text-center py-4 px-6" data-testid={`stat-${s.label.toLowerCase().replace(/ /g, "-")}`}>
                <div className="text-4xl font-black text-[#1A1A2E] leading-none mb-1" style={{ fontFamily: "'Outfit', sans-serif" }}>{s.value}</div>
                <div className="text-sm text-[#1A1A2E]/55 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/*══════════════════════════════════════════════
          SMART EDUCATION
      ══════════════════════════════════════════════*/}
      <section className="bg-[#FDF9F1] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-8 -left-8 w-36 h-36 rounded-full bg-[#F5B731]/20 blur-2xl" />
              <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-[#1A1A2E]/5" />
              <img
                src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=700&q=80"
                alt="Smart EdTech"
                className="w-full rounded-3xl shadow-2xl relative z-10 object-cover h-96"
              />
            </div>
            <div>
              <h2 className="text-4xl lg:text-5xl font-black text-[#1A1A2E] leading-tight mb-6">
                We Provide<br />
                <span className="badge-highlight">Smart</span>{" "}Online<br />
                Education
              </h2>
              <p className="text-[#1A1A2E]/65 leading-relaxed text-base mb-8">
                Our platform combines cutting-edge AI tools with hands-on STEM kits. Direct interactions with mentors, references, and comprehensive content help enable in-depth learning from anywhere.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/store" className="bg-[#1A1A2E] text-white font-bold px-6 py-3 rounded-full hover:bg-[#F5B731] hover:text-[#1A1A2E] transition-all duration-200" data-testid="hero-visit-store-btn">
                  Visit Store
                </Link>
                <Link to="/ai-assistant" className="border-2 border-[#1A1A2E] text-[#1A1A2E] font-bold px-6 py-3 rounded-full hover:bg-[#1A1A2E] hover:text-white transition-all duration-200" data-testid="hero-try-ai-btn">
                  Try AI Tools
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*══════════════════════════════════════════════
          FEATURES — dark card left + 2×2 grid right
      ══════════════════════════════════════════════*/}
      <section className="bg-[#FDF9F1] pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-6">

            {/* Left: dark card */}
            <div className="bg-[#1A1A2E] rounded-3xl p-10 flex flex-col justify-between min-h-72 relative overflow-hidden" data-testid="ai-features-card">
              <div className="absolute top-0 right-0 w-56 h-56 rounded-full bg-[#F5B731]/8 -translate-y-1/2 translate-x-1/2 blur-2xl" />
              <div>
                <p className="text-[#F5B731] text-xs font-bold uppercase tracking-[0.2em] mb-3">Our</p>
                <h3 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-4">
                  <span className="text-[#F5B731] italic">Features</span><br />
                  Special For you
                </h3>
                <p className="text-white/50 text-sm leading-relaxed max-w-xs">
                  AI-powered tools designed to personalize education and maximize every student's potential across STEM subjects.
                </p>
              </div>
              <Link to="/store" className="inline-flex items-center gap-2 bg-[#F5B731] text-[#1A1A2E] font-bold px-6 py-3 rounded-full mt-8 hover:-translate-y-0.5 hover:shadow-lg transition-all w-fit" data-testid="see-all-features-btn">
                See All Features <ArrowRight size={15} />
              </Link>
            </div>

            {/* Right: 2×2 cards */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((f, i) => (
                <Link key={i} to={f.path} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group border border-[#F5EDD8]" data-testid={`feature-card-${i}`}>
                  <div className="w-12 h-12 bg-[#FDF9F1] rounded-2xl flex items-center justify-center mb-4 group-hover:bg-[#F5B731]/20 transition-colors">
                    <f.icon size={22} className="text-[#1A1A2E]" />
                  </div>
                  <h4 className="font-black text-[#1A1A2E] mb-2 text-sm leading-tight">{f.title}</h4>
                  <p className="text-xs text-[#1A1A2E]/55 leading-relaxed line-clamp-3">{f.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/*══════════════════════════════════════════════
          FEATURED KITS — dark background
      ══════════════════════════════════════════════*/}
      <section className="bg-[#1A1A2E] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">
              Featured{" "}
              <span className="badge-highlight">Kits</span>
            </h2>
            <p className="text-white/40 text-sm mt-3">Hands-on STEM kits to bring learning to life</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {products.length === 0
              ? Array(3).fill(0).map((_, i) => <div key={i} className="bg-white/10 rounded-3xl h-80 animate-pulse" />)
              : products.map(p => (
                <div key={p.id} className="bg-white rounded-3xl overflow-hidden hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 group" data-testid={`featured-product-${p.id}`}>
                  <div className="relative h-44 overflow-hidden bg-[#FDF9F1]">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-3 left-3 bg-[#F5B731] text-[#1A1A2E] text-xs font-black px-3 py-1 rounded-full">{p.badge}</div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <Star size={12} className="text-[#F5B731] fill-[#F5B731]" />
                      <span className="text-xs font-bold text-[#1A1A2E]/70">{p.rating}</span>
                      <span className="text-xs text-[#1A1A2E]/40">({p.reviews_count})</span>
                      <span className="ml-auto text-xs font-semibold text-[#F5B731] bg-[#F5B731]/10 px-2 py-0.5 rounded-full">{p.category}</span>
                    </div>
                    <h3 className="font-black text-[#1A1A2E] mb-3 text-sm leading-snug">{p.title}</h3>
                    <div className="flex items-center justify-between pt-3 border-t border-[#F5EDD8]">
                      <span className="font-black text-xl text-[#1A1A2E]">₹{p.price.toLocaleString()}</span>
                      <div className="flex gap-2">
                        <Link to={`/checkout?product=${p.id}`} className="bg-[#1A1A2E] text-white text-xs font-bold px-3.5 py-2 rounded-full hover:bg-[#F5B731] hover:text-[#1A1A2E] transition-all" data-testid={`featured-buy-${p.id}`}>Buy Now</Link>
                        <Link to={`/product/${p.id}`} className="border-2 border-[#1A1A2E] text-[#1A1A2E] text-xs font-bold px-3.5 py-2 rounded-full hover:bg-[#1A1A2E] hover:text-white transition-all" data-testid={`featured-view-${p.id}`}>View Kit</Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            }
          </div>

          <div className="text-center mt-10">
            <Link to="/store" className="inline-flex items-center gap-2 bg-[#F5B731] text-[#1A1A2E] font-black px-8 py-3.5 rounded-full hover:-translate-y-0.5 hover:shadow-xl transition-all" data-testid="view-all-products-btn">
              View All Products <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/*══════════════════════════════════════════════
          EASY LEARNING — cream bg
      ══════════════════════════════════════════════*/}
      <section className="bg-[#FDF9F1] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-12">
            <div>
              <h2 className="text-4xl lg:text-5xl font-black text-[#1A1A2E] leading-tight mb-4">
                Its easy to start<br />
                <span className="badge-highlight">Learning</span>
              </h2>
              <p className="text-[#1A1A2E]/60 leading-relaxed mb-8 text-base">
                Our sign-in process lets you start your learning journey within minutes. Our aim is to create a great learning experience for you.
              </p>
              <div className="space-y-4 mb-10">
                {steps.map((step, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className={`w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center ${stepColors[i]}`}>
                      <div className="w-2 h-2 rounded-full bg-white" />
                    </div>
                    <span className="text-sm font-semibold text-[#1A1A2E]/80">{step}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to="/login" className="bg-[#1A1A2E] text-white font-bold px-6 py-3 rounded-full hover:bg-[#F5B731] hover:text-[#1A1A2E] transition-all" data-testid="hero-lms-btn">
                  LMS Login
                </Link>
                <Link to="/dashboard" className="border-2 border-[#1A1A2E] text-[#1A1A2E] font-bold px-6 py-3 rounded-full hover:bg-[#1A1A2E] hover:text-white transition-all" data-testid="hero-dashboard-btn">
                  AI Dashboard
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#F5B731]/15 blur-2xl" />
              <img
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=700&q=80"
                alt="Easy Learning"
                className="w-full rounded-3xl shadow-xl relative z-10 object-cover h-80"
              />
            </div>
          </div>

          {/* Banner CTA card */}
          <div className="bg-[#F5B731] rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden" data-testid="cta-book-demo-btn">
            <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-[#1A1A2E]/5" />
            <div className="w-32 flex-shrink-0 hidden sm:block">
              <img src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=200&q=80" alt="Educator" className="w-full h-28 object-cover rounded-2xl shadow-lg" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl sm:text-3xl font-black text-[#1A1A2E] mb-1">Get Ready to Get Started</h3>
              <p className="text-[#1A1A2E]/65 text-sm">Transform your school's learning experience with our AI-powered platform.</p>
            </div>
            <Link to="/contact" className="flex-shrink-0 flex items-center gap-2 bg-[#1A1A2E] text-white font-bold px-6 py-3.5 rounded-full hover:-translate-y-0.5 hover:shadow-xl transition-all whitespace-nowrap">
              Book a Demo <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/*══════════════════════════════════════════════
          VISIT STORE CTA — cream with corner blobs
      ══════════════════════════════════════════════*/}
      <section className="bg-[#FDF9F1] py-16 relative overflow-hidden">
        <BlobCorner className="bottom-0 left-0" />
        <div className="absolute top-0 right-0 opacity-20">
          <svg width="160" height="160" viewBox="0 0 160 160" fill="none">
            <path d="M160 40 Q80 0 0 60 L0 0 L160 0 Z" fill="#F5B731"/>
          </svg>
        </div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl lg:text-5xl font-black text-[#1A1A2E] mb-5 leading-tight">
            Ready to Transform<br />
            Your <span className="badge-highlight">School?</span>
          </h2>
          <p className="text-[#1A1A2E]/60 text-base mb-8">Join 500+ schools already using Create Mind Studio's AI-powered EdTech platform.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="flex items-center gap-2 bg-[#1A1A2E] text-white font-bold px-8 py-4 rounded-full hover:bg-[#F5B731] hover:text-[#1A1A2E] transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5" data-testid="cta-visit-store-btn">
              Book a Free Demo <ArrowRight size={16} />
            </Link>
            <Link to="/store" className="flex items-center gap-2 border-2 border-[#1A1A2E] text-[#1A1A2E] font-bold px-8 py-4 rounded-full hover:bg-[#1A1A2E] hover:text-white transition-all">
              Visit Store
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
