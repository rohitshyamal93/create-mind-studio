import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Zap, Eye, EyeOff, GraduationCap, BookOpen, Shield, Loader, ArrowRight } from "lucide-react";

const ROLES = [
  { id: "student", label: "Student", icon: GraduationCap },
  { id: "teacher", label: "Teacher", icon: BookOpen },
  { id: "admin", label: "Admin", icon: Shield },
];

const LMSLoginPage = () => {
  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("student");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const fmt = (d) => {
    if (!d) return "Something went wrong.";
    if (typeof d === "string") return d;
    if (Array.isArray(d)) return d.map(e => e?.msg || JSON.stringify(e)).join(" ");
    return String(d);
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "login") await login(form.email, form.password);
      else await register(form.name, form.email, form.password, role);
      navigate(role === "admin" ? "/dashboard" : "/");
    } catch (err) {
      setError(fmt(err.response?.data?.detail));
    } finally {
      setLoading(false);
    }
  };

  const set = (f, v) => setForm(p => ({ ...p, [f]: v }));

  return (
    <div className="page-enter min-h-screen bg-[#1A1A2E] pt-16 flex items-center justify-center px-4 relative overflow-hidden">
      {/* BG decorations */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-[#F5B731]/8 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-[#F5B731]/5 blur-3xl" />
      <div className="absolute top-1/2 left-0 w-64 h-64 rounded-full bg-white/3 blur-3xl" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex flex-col items-center gap-2">
            <div className="w-14 h-14 rounded-2xl bg-[#F5B731] flex items-center justify-center shadow-xl shadow-[#F5B731]/30">
              <Zap size={26} className="text-[#1A1A2E]" />
            </div>
            <div>
              <div className="font-black text-white text-base leading-none" style={{ fontFamily: "'Outfit', sans-serif" }}>CREATE MIND STUDIO</div>
              <div className="text-xs text-[#F5B731] font-bold tracking-[0.2em] mt-0.5">LMS PORTAL</div>
            </div>
          </Link>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-2xl">
          {/* Mode Toggle */}
          <div className="flex bg-[#FDF9F1] rounded-2xl p-1 mb-6 border border-[#EDE5D0]">
            {["login", "register"].map(m => (
              <button key={m} onClick={() => { setMode(m); setError(""); }} data-testid={`mode-${m}`}
                className={`flex-1 py-2.5 text-sm font-black rounded-xl capitalize transition-all ${mode === m ? "bg-white text-[#1A1A2E] shadow-sm" : "text-[#1A1A2E]/40 hover:text-[#1A1A2E]/70"}`}>
                {m === "login" ? "Sign In" : "Sign Up"}
              </button>
            ))}
          </div>

          {/* Role Selector */}
          <div className="mb-5">
            <p className="text-xs font-black text-[#1A1A2E]/40 uppercase tracking-wider mb-2">Sign in as</p>
            <div className="grid grid-cols-3 gap-2">
              {ROLES.map(r => (
                <button key={r.id} onClick={() => setRole(r.id)} data-testid={`role-${r.id}`}
                  className={`flex flex-col items-center gap-1.5 py-3 rounded-2xl border-2 text-xs font-black transition-all ${role === r.id ? "border-[#F5B731] bg-[#F5B731]/10 text-[#1A1A2E]" : "border-[#EDE5D0] hover:border-[#F5B731]/40 text-[#1A1A2E]/50"}`}>
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${role === r.id ? "bg-[#F5B731]" : "bg-[#FDF9F1]"}`}>
                    <r.icon size={14} className={role === r.id ? "text-[#1A1A2E]" : "text-[#1A1A2E]/40"} />
                  </div>
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={submit} className="space-y-4">
            {mode === "register" && (
              <div>
                <label className="text-xs font-black text-[#1A1A2E]/50 uppercase tracking-wider mb-1.5 block">Full Name</label>
                <input type="text" placeholder="Enter your name" value={form.name} onChange={e => set("name", e.target.value)} required
                  className="w-full px-4 py-3 text-sm border-2 border-[#EDE5D0] rounded-xl focus:outline-none focus:border-[#F5B731] bg-[#FDF9F1] transition-all font-semibold"
                  data-testid="lms-name-input" />
              </div>
            )}
            <div>
              <label className="text-xs font-black text-[#1A1A2E]/50 uppercase tracking-wider mb-1.5 block">Email Address</label>
              <input type="email" placeholder="your@email.com" value={form.email} onChange={e => set("email", e.target.value)} required
                className="w-full px-4 py-3 text-sm border-2 border-[#EDE5D0] rounded-xl focus:outline-none focus:border-[#F5B731] bg-[#FDF9F1] transition-all font-semibold"
                data-testid="lms-email-input" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-black text-[#1A1A2E]/50 uppercase tracking-wider">Password</label>
                {mode === "login" && <button type="button" className="text-xs text-[#F5B731] font-bold hover:underline" data-testid="forgot-password-btn">Forgot?</button>}
              </div>
              <div className="relative">
                <input type={showPw ? "text" : "password"} placeholder="••••••••" value={form.password} onChange={e => set("password", e.target.value)} required minLength={6}
                  className="w-full px-4 py-3 pr-11 text-sm border-2 border-[#EDE5D0] rounded-xl focus:outline-none focus:border-[#F5B731] bg-[#FDF9F1] transition-all font-semibold"
                  data-testid="lms-password-input" />
                <button type="button" onClick={() => setShowPw(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1A1A2E]/30 hover:text-[#1A1A2E]/70 transition-colors">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && <div className="bg-red-50 border-2 border-red-200 text-red-600 text-xs px-4 py-2.5 rounded-xl font-semibold" data-testid="auth-error">{error}</div>}

            <button type="submit" disabled={loading} data-testid="lms-submit-btn"
              className="w-full flex items-center justify-center gap-2 bg-[#1A1A2E] text-white font-black py-3.5 rounded-full hover:bg-[#F5B731] hover:text-[#1A1A2E] transition-all shadow-lg disabled:opacity-60 mt-2">
              {loading ? <><Loader size={16} className="animate-spin" /> {mode === "login" ? "Signing In..." : "Creating Account..."}</> : <>{mode === "login" ? "Sign In" : "Create Account"} <ArrowRight size={16} /></>}
            </button>
          </form>

          <div className="mt-5 text-center text-xs text-[#1A1A2E]/40 font-semibold">
            {mode === "login"
              ? <span>No account? <button onClick={() => setMode("register")} className="text-[#F5B731] font-black hover:underline" data-testid="switch-to-register">Sign up free</button></span>
              : <span>Have an account? <button onClick={() => setMode("login")} className="text-[#F5B731] font-black hover:underline" data-testid="switch-to-login">Sign in</button></span>
            }
          </div>

          <div className="mt-4 p-3 bg-[#FDF9F1] rounded-xl border border-[#EDE5D0]">
            <p className="text-xs text-[#1A1A2E]/40 font-semibold text-center mb-1">Demo Admin Credentials</p>
            <p className="text-xs text-[#1A1A2E]/60 text-center font-mono">admin@createmind.com / Admin@123</p>
          </div>
        </div>

        <p className="text-center text-xs text-white/30 mt-6">
          <Link to="/" className="hover:text-[#F5B731] transition-colors font-semibold">← Back to Home</Link>
        </p>
      </div>
    </div>
  );
};

export default LMSLoginPage;
