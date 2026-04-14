import React from "react";
import { Link } from "react-router-dom";
import { Zap, Mail, Phone, MapPin, Youtube, Twitter, Linkedin, Instagram } from "lucide-react";

const Footer = () => (
  <footer className="bg-[#1A1A2E] text-white pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-9 h-9 rounded-xl bg-[#F5B731] flex items-center justify-center">
              <Zap size={17} className="text-[#1A1A2E]" />
            </div>
            <div>
              <div className="font-black text-white text-sm leading-none" style={{ fontFamily: "'Outfit', sans-serif" }}>CREATE MIND</div>
              <div className="text-[10px] text-[#F5B731] font-bold tracking-[0.2em] mt-0.5">STUDIO</div>
            </div>
          </div>
          <p className="text-white/45 text-sm leading-relaxed mb-5">
            Revolutionizing education through AI-powered tools and hands-on STEM kits for schools across India.
          </p>
          <div className="flex gap-2.5">
            {[Youtube, Twitter, Linkedin, Instagram].map((Icon, i) => (
              <a key={i} href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#F5B731]/30 transition-colors">
                <Icon size={14} className="text-white/50" />
              </a>
            ))}
          </div>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-black text-white mb-4 text-sm uppercase tracking-wider" style={{ fontFamily: "'Outfit', sans-serif" }}>Company</h4>
          <ul className="space-y-2.5">
            {[{ label: "Home", path: "/" }, { label: "Product Store", path: "/store" }, { label: "Contact Us", path: "/contact" }, { label: "LMS Login", path: "/login" }].map(l => (
              <li key={l.path}><Link to={l.path} className="text-sm text-white/45 hover:text-[#F5B731] transition-colors font-medium">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="font-black text-white mb-4 text-sm uppercase tracking-wider" style={{ fontFamily: "'Outfit', sans-serif" }}>Resources</h4>
          <ul className="space-y-2.5">
            {[{ label: "AI Study Assistant", path: "/ai-assistant" }, { label: "Progress Dashboard", path: "/dashboard" }, { label: "Quiz Generator", path: "/quiz" }].map(l => (
              <li key={l.path}><Link to={l.path} className="text-sm text-white/45 hover:text-[#F5B731] transition-colors font-medium">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-black text-white mb-4 text-sm uppercase tracking-wider" style={{ fontFamily: "'Outfit', sans-serif" }}>Contact</h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-2.5 text-sm text-white/45">
              <Mail size={14} className="mt-0.5 text-[#F5B731] flex-shrink-0" /><span>hello@createmindstudio.com</span>
            </li>
            <li className="flex items-start gap-2.5 text-sm text-white/45">
              <Phone size={14} className="mt-0.5 text-[#F5B731] flex-shrink-0" /><span>+91 98765 43210</span>
            </li>
            <li className="flex items-start gap-2.5 text-sm text-white/45">
              <MapPin size={14} className="mt-0.5 text-[#F5B731] flex-shrink-0" /><span>Bangalore, Karnataka, India</span>
            </li>
          </ul>
          <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 mt-5 bg-green-500/20 text-green-400 text-xs font-bold px-4 py-2 rounded-full border border-green-500/30 hover:bg-green-500/30 transition-colors">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            WhatsApp Us
          </a>
        </div>
      </div>

      <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-sm text-white/30 font-medium">© {new Date().getFullYear()} Create Mind Studio. All rights reserved.</p>
        <p className="text-xs text-white/20">Empowering India's next generation of innovators</p>
      </div>
    </div>
  </footer>
);

export default Footer;
