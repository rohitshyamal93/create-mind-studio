import React, { useState } from "react";
import axios from "axios";
import { Mail, Phone, MapPin, MessageSquare, Building, Send, CheckCircle, Loader, ExternalLink } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", school: "", message: "", inquiry_type: "general" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState({});

  const inquiryTypes = [
    { value: "general", label: "General Inquiry" },
    { value: "school_partnership", label: "School Partnership" },
    { value: "bulk_order", label: "Bulk Order" },
    { value: "demo", label: "Book a Demo" },
    { value: "support", label: "Technical Support" },
  ];

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name required";
    if (!form.email.includes("@")) e.email = "Valid email required";
    if (form.phone.length < 10) e.phone = "Valid phone required";
    if (!form.school.trim()) e.school = "School name required";
    if (!form.message.trim() || form.message.length < 10) e.message = "Please describe your inquiry";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, form);
      setDone(true);
    } catch {
      alert("Failed to send. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const contactInfo = [
    { icon: Mail, label: "Email", value: "hello@createmindstudio.com", href: "mailto:hello@createmindstudio.com" },
    { icon: Phone, label: "Phone", value: "+91 98765 43210", href: "tel:+919876543210" },
    { icon: MapPin, label: "Address", value: "Bangalore, Karnataka, India", href: "#" },
    { icon: Building, label: "Working Hours", value: "Mon–Sat · 9:00 AM – 6:00 PM", href: "#" },
  ];

  if (done) return (
    <div className="min-h-screen bg-[#FDF9F1] pt-16 flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl border border-[#EDE5D0] p-12 max-w-md w-full text-center shadow-xl">
        <div className="w-20 h-20 bg-[#F5B731]/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={36} className="text-[#F5B731]" />
        </div>
        <h2 className="text-2xl font-black text-[#1A1A2E] mb-3">Message Sent!</h2>
        <p className="text-[#1A1A2E]/55 mb-8 font-medium">Our team will contact you within 24 hours.</p>
        <button onClick={() => { setDone(false); setForm({ name: "", email: "", phone: "", school: "", message: "", inquiry_type: "general" }); }}
          className="bg-[#1A1A2E] text-white font-black px-8 py-3.5 rounded-full hover:bg-[#F5B731] hover:text-[#1A1A2E] transition-all shadow-md" data-testid="send-another-btn">
          Send Another
        </button>
      </div>
    </div>
  );

  const InputField = ({ field, placeholder, type = "text" }) => (
    <div>
      <input type={type} placeholder={placeholder} value={form[field]} onChange={e => set(field, e.target.value)}
        className={`w-full px-4 py-3 text-sm border-2 rounded-xl focus:outline-none focus:border-[#F5B731] transition-all font-semibold ${errors[field] ? "border-red-400 bg-red-50" : "border-[#EDE5D0] bg-[#FDF9F1]"}`}
        data-testid={`contact-${field}`} />
      {errors[field] && <p className="text-xs text-red-500 mt-1 font-semibold">{errors[field]}</p>}
    </div>
  );

  return (
    <div className="page-enter min-h-screen bg-[#FDF9F1] pt-16">
      {/* Hero */}
      <div className="bg-[#F5B731] py-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#1A1A2E]/5 translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-40 h-40 rounded-full bg-[#1A1A2E]/5 -translate-x-1/2 translate-y-1/2" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl font-black text-[#1A1A2E] mb-4">
            Let's <span className="badge-dark">Connect</span>
          </h1>
          <p className="text-[#1A1A2E]/65 text-lg font-medium">Have a question? We'd love to hear from you. We respond within 24 hours.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Left: Info */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <h2 className="text-xl font-black text-[#1A1A2E] mb-2">Contact Information</h2>
              <p className="text-sm text-[#1A1A2E]/55 leading-relaxed font-medium">We're here to help your school thrive with our AI-powered EdTech solutions.</p>
            </div>

            <div className="space-y-3">
              {contactInfo.map(c => (
                <a key={c.label} href={c.href} className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-[#EDE5D0] hover:border-[#F5B731] hover:shadow-md transition-all group" data-testid={`contact-info-${c.label.toLowerCase()}`}>
                  <div className="w-10 h-10 rounded-xl bg-[#F5B731] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <c.icon size={16} className="text-[#1A1A2E]" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-[#1A1A2E]/40 uppercase tracking-wider">{c.label}</div>
                    <div className="text-sm font-bold text-[#1A1A2E]">{c.value}</div>
                  </div>
                </a>
              ))}
            </div>

            <a href="https://wa.me/919876543210?text=Hi! I'm interested in Create Mind Studio's EdTech solutions."
              target="_blank" rel="noreferrer" data-testid="whatsapp-cta"
              className="flex items-center gap-3 bg-green-500 text-white px-6 py-4 rounded-2xl font-black hover:bg-green-600 hover:-translate-y-0.5 transition-all shadow-lg w-full justify-center">
              <MessageSquare size={20} />
              WhatsApp Us Now
              <ExternalLink size={14} className="ml-auto opacity-70" />
            </a>

            <div className="bg-[#F5B731] rounded-2xl p-6">
              <h3 className="font-black text-[#1A1A2E] text-lg mb-2">Book a Free Demo</h3>
              <p className="text-sm text-[#1A1A2E]/65 font-medium mb-4">See our platform live with a 30-minute personalized demo for your school.</p>
              <button onClick={() => set("inquiry_type", "demo")}
                className="bg-[#1A1A2E] text-white font-black px-5 py-2.5 rounded-full text-sm hover:bg-white hover:text-[#1A1A2E] transition-all shadow-md" data-testid="book-demo-btn">
                Schedule Demo
              </button>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-2" id="inquiry-form">
            <div className="bg-white rounded-3xl border border-[#EDE5D0] p-8 shadow-sm">
              <h2 className="text-2xl font-black text-[#1A1A2E] mb-2">Send a Message</h2>
              <p className="text-[#1A1A2E]/50 text-sm mb-7 font-medium">Fill out the form and our team will get back to you quickly.</p>

              <form onSubmit={submit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <InputField field="name" placeholder="Full Name" />
                  <InputField field="email" placeholder="Email Address" type="email" />
                  <InputField field="phone" placeholder="Phone Number" type="tel" />
                  <InputField field="school" placeholder="School / College Name" />
                </div>

                <div>
                  <label className="text-sm font-black text-[#1A1A2E]/60 mb-2 block">Inquiry Type</label>
                  <select value={form.inquiry_type} onChange={e => set("inquiry_type", e.target.value)} data-testid="inquiry-type-select"
                    className="w-full px-4 py-3 text-sm border-2 border-[#EDE5D0] rounded-xl focus:outline-none focus:border-[#F5B731] bg-[#FDF9F1] font-semibold transition-all">
                    {inquiryTypes.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                  </select>
                </div>

                <div>
                  <textarea placeholder="Describe your inquiry in detail..." value={form.message} onChange={e => set("message", e.target.value)} rows={5}
                    className={`w-full px-4 py-3 text-sm border-2 rounded-xl focus:outline-none focus:border-[#F5B731] resize-none transition-all font-semibold ${errors.message ? "border-red-400 bg-red-50" : "border-[#EDE5D0] bg-[#FDF9F1]"}`}
                    data-testid="contact-message" />
                  {errors.message && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.message}</p>}
                </div>

                <button type="submit" disabled={loading} data-testid="contact-submit-btn"
                  className="flex items-center gap-2 bg-[#1A1A2E] text-white font-black px-8 py-4 rounded-full hover:bg-[#F5B731] hover:text-[#1A1A2E] transition-all shadow-lg disabled:opacity-60">
                  {loading ? <><Loader size={16} className="animate-spin" /> Sending...</> : <><Send size={16} /> Send Message</>}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
