import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Menu, X, Zap, ChevronDown, LogOut, User } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aiDropdown, setAiDropdown] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const handleLogout = async () => { await logout(); navigate("/"); };
  const close = () => setMobileOpen(false);

  const navLinks = [
    { label: "Home",        path: "/"         },
    { label: "Our Programs",path: "/programs"  },
    { label: "Store",       path: "/store"     },
    { label: "Contact",     path: "/contact"   },
  ];
  const aiLinks = [
    { label: "AI Study Assistant", path: "/ai-assistant" },
    { label: "Progress Dashboard", path: "/dashboard" },
    { label: "Quiz Generator", path: "/quiz" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white shadow-sm border-b border-[#F5EDD8]" : "bg-white/90 backdrop-blur-md"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group" data-testid="navbar-logo">
            <div className="w-8 h-8 rounded-xl bg-[#1A1A2E] flex items-center justify-center group-hover:bg-[#F5B731] transition-colors duration-300">
              <Zap size={16} className="text-[#F5B731] group-hover:text-[#1A1A2E] transition-colors" />
            </div>
            <div>
              <div className="font-black text-[#1A1A2E] text-sm leading-none tracking-tight" style={{ fontFamily: "'Outfit', sans-serif" }}>CREATE MIND</div>
              <div className="text-[10px] text-[#F5B731] font-bold tracking-[0.18em] leading-none mt-0.5">STUDIO</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map(l => (
              <NavLink key={l.path} to={l.path} data-testid={`nav-${l.label.toLowerCase()}`}
                className={({ isActive }) => `text-sm font-semibold transition-colors ${isActive ? "text-[#F5B731]" : "text-[#1A1A2E]/70 hover:text-[#1A1A2E]"}`}>
                {l.label}
              </NavLink>
            ))}
            {/* AI Tools Dropdown */}
            <div className="relative" onMouseEnter={() => setAiDropdown(true)} onMouseLeave={() => setAiDropdown(false)}>
              <button className="flex items-center gap-1 text-sm font-semibold text-[#1A1A2E]/70 hover:text-[#1A1A2E] transition-colors" data-testid="nav-ai-tools">
                AI Tools <ChevronDown size={13} className={`transition-transform ${aiDropdown ? "rotate-180" : ""}`} />
              </button>
              {aiDropdown && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-[#F5EDD8] overflow-hidden py-2">
                  {aiLinks.map(l => (
                    <Link key={l.path} to={l.path} className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#1A1A2E]/80 hover:bg-[#FDF9F1] hover:text-[#1A1A2E] transition-colors">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F5B731]" />{l.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-sm text-[#1A1A2E]/70">
                  <div className="w-7 h-7 rounded-full bg-[#F5B731] flex items-center justify-center">
                    <User size={13} className="text-[#1A1A2E]" />
                  </div>
                  <span className="font-semibold text-[#1A1A2E]">{user.name}</span>
                </div>
                <button onClick={handleLogout} className="flex items-center gap-1 text-sm text-[#1A1A2E]/50 hover:text-red-500 transition-colors" data-testid="nav-logout-btn">
                  <LogOut size={13} /> Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="text-sm font-semibold text-[#1A1A2E]/70 hover:text-[#1A1A2E] transition-colors" data-testid="nav-lms-login">
                Log In
              </Link>
            )}
            <Link to="/store" className="bg-[#1A1A2E] text-white text-sm font-bold px-5 py-2.5 rounded-full hover:bg-[#F5B731] hover:text-[#1A1A2E] transition-all duration-200 shadow-sm" data-testid="nav-buy-now">
              Buy Now
            </Link>
          </div>

          {/* Hamburger */}
          <button className="md:hidden p-2 text-[#1A1A2E] rounded-xl hover:bg-[#FDF9F1] transition-colors" onClick={() => setMobileOpen(!mobileOpen)} data-testid="nav-mobile-menu">
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-[#F5EDD8] py-4 space-y-1">
            {navLinks.map(l => (
              <NavLink key={l.path} to={l.path} onClick={close} className="block px-4 py-2.5 text-sm font-semibold text-[#1A1A2E]/80 hover:text-[#1A1A2E] hover:bg-[#FDF9F1] rounded-xl mx-2 transition-colors">
                {l.label}
              </NavLink>
            ))}
            <div className="px-6 pt-2 pb-1 text-xs font-bold text-[#1A1A2E]/40 uppercase tracking-widest">AI Tools</div>
            {aiLinks.map(l => (
              <NavLink key={l.path} to={l.path} onClick={close} className="block px-4 py-2.5 text-sm font-semibold text-[#1A1A2E]/80 hover:text-[#1A1A2E] hover:bg-[#FDF9F1] rounded-xl mx-2 transition-colors">
                {l.label}
              </NavLink>
            ))}
            <div className="flex gap-3 px-4 pt-3 border-t border-[#F5EDD8] mt-2">
              <Link to="/login" onClick={close} className="flex-1 text-center text-sm font-bold text-[#1A1A2E]/70 border-2 border-[#F5EDD8] py-2.5 rounded-full">Log In</Link>
              <Link to="/store" onClick={close} className="flex-1 text-center text-sm font-bold bg-[#1A1A2E] text-white py-2.5 rounded-full">Buy Now</Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
