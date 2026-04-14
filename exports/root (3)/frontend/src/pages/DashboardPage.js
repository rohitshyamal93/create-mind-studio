import React, { useState, useEffect } from "react";
import axios from "axios";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { TrendingUp, Award, Target, AlertTriangle, CheckCircle, Lightbulb, Medal, Crown } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const StatCard = ({ icon: Icon, label, value, sub, dark }) => (
  <div className={`rounded-2xl p-5 border transition-all hover:-translate-y-0.5 hover:shadow-md ${dark ? "bg-[#1A1A2E] border-white/10" : "bg-white border-[#EDE5D0]"}`} data-testid={`stat-card-${label.toLowerCase().replace(/ /g, "-")}`}>
    <div className="w-10 h-10 rounded-xl bg-[#F5B731] flex items-center justify-center mb-3">
      <Icon size={18} className="text-[#1A1A2E]" />
    </div>
    <div className={`text-2xl font-black leading-none mb-0.5 ${dark ? "text-white" : "text-[#1A1A2E]"}`}>{value}</div>
    <div className={`text-sm font-bold mt-0.5 ${dark ? "text-white/70" : "text-[#1A1A2E]/70"}`}>{label}</div>
    {sub && <div className={`text-xs mt-0.5 ${dark ? "text-white/40" : "text-[#1A1A2E]/40"}`}>{sub}</div>}
  </div>
);

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) return (
    <div className="bg-white rounded-xl px-4 py-3 text-xs shadow-lg border border-[#EDE5D0]">
      <p className="font-black text-[#1A1A2E] mb-1">{label}</p>
      {payload.map(p => <p key={p.name} style={{ color: p.color }} className="font-semibold">{p.name}: {p.value}</p>)}
    </div>
  );
  return null;
};

const DashboardPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API}/ai/analytics`).then(r => { setData(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const badgeIcon = { Gold: <Crown size={14} className="text-[#F5B731]" />, Silver: <Medal size={14} className="text-slate-400" />, Bronze: <Medal size={14} className="text-orange-400" /> };
  const badgeBg = { Gold: "bg-[#F5B731]/10 border-[#F5B731]/30", Silver: "bg-slate-50 border-slate-200", Bronze: "bg-orange-50 border-orange-200" };

  if (loading) return (
    <div className="min-h-screen bg-[#FDF9F1] pt-24 flex items-center justify-center">
      <div className="text-center"><div className="w-12 h-12 border-4 border-[#F5B731] border-t-transparent rounded-full animate-spin mx-auto mb-4" /><p className="text-[#1A1A2E]/50 font-semibold">Loading analytics...</p></div>
    </div>
  );

  return (
    <div className="page-enter min-h-screen bg-[#FDF9F1] pt-16">
      {/* Header */}
      <div className="bg-[#F5B731]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-[#1A1A2E]/60 text-xs font-black uppercase tracking-widest mb-1">AI Analytics</p>
          <h1 className="text-4xl font-black text-[#1A1A2E]">Progress <span className="badge-dark">Dashboard</span></h1>
          <p className="text-[#1A1A2E]/60 mt-2 font-medium">Track your performance and get AI-powered recommendations</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <StatCard icon={TrendingUp} label="Overall Score" value="82%" sub="+12% this month" />
          <StatCard icon={Target} label="Quiz Accuracy" value="76%" sub="Last 10 quizzes" />
          <StatCard icon={Award} label="Leaderboard Rank" value="#3" sub="Out of 150 students" dark />
          <StatCard icon={CheckCircle} label="Topics Mastered" value="24" sub="Out of 40 total" />
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-3xl border border-[#EDE5D0] p-6" data-testid="performance-chart">
            <h3 className="font-black text-[#1A1A2E] mb-0.5">Performance Trend</h3>
            <p className="text-xs text-[#1A1A2E]/40 font-semibold mb-5">Weekly score progression</p>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={data?.performance_trend || []} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F5EDD8" />
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: "#1A1A2E", opacity: 0.4 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#1A1A2E", opacity: 0.4 }} axisLine={false} tickLine={false} domain={[50, 100]} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="score" stroke="#F5B731" strokeWidth={3} dot={{ fill: "#F5B731", r: 5, strokeWidth: 2, stroke: "#fff" }} activeDot={{ r: 7 }} name="Score" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-3xl border border-[#EDE5D0] p-6" data-testid="subject-chart">
            <h3 className="font-black text-[#1A1A2E] mb-0.5">Subject Performance</h3>
            <p className="text-xs text-[#1A1A2E]/40 font-semibold mb-5">Your score vs class average</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={data?.subject_scores || []} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F5EDD8" />
                <XAxis dataKey="subject" tick={{ fontSize: 11, fill: "#1A1A2E", opacity: 0.4 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#1A1A2E", opacity: 0.4 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="score" name="Your Score" fill="#F5B731" radius={[5, 5, 0, 0]} />
                <Bar dataKey="avg" name="Class Avg" fill="#1A1A2E" opacity={0.3} radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Leaderboard */}
          <div className="bg-white rounded-3xl border border-[#EDE5D0] p-6" data-testid="leaderboard">
            <h3 className="font-black text-[#1A1A2E] mb-5">Leaderboard</h3>
            <div className="space-y-3">
              {data?.leaderboard.map(s => (
                <div key={s.rank} className={`flex items-center gap-3 p-3 rounded-2xl border ${badgeBg[s.badge]}`}>
                  <div className="w-7 h-7 rounded-full bg-[#F5B731] flex items-center justify-center text-[#1A1A2E] text-xs font-black flex-shrink-0">{s.rank}</div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-[#1A1A2E] text-sm truncate">{s.name}</div>
                    <div className="text-xs text-[#1A1A2E]/50 font-semibold">{s.score} pts</div>
                  </div>
                  {badgeIcon[s.badge]}
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations + Topics */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl border border-[#EDE5D0] p-6" data-testid="ai-recommendations">
              <h3 className="font-black text-[#1A1A2E] mb-4 flex items-center gap-2">
                <Lightbulb size={18} className="text-[#F5B731]" /> AI Recommendations
              </h3>
              <div className="space-y-3">
                {data?.recommendations.map((r, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm text-[#1A1A2E]/70 p-3 bg-[#FDF9F1] rounded-xl border border-[#EDE5D0] font-medium">
                    <div className="w-5 h-5 rounded-full bg-[#F5B731] flex items-center justify-center flex-shrink-0 mt-0.5 text-[#1A1A2E] text-[10px] font-black">{i + 1}</div>
                    {r}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#1A1A2E] rounded-2xl p-4" data-testid="weak-topics">
                <div className="flex items-center gap-2 mb-3"><AlertTriangle size={15} className="text-red-400" /><h4 className="font-black text-white text-sm">Needs Attention</h4></div>
                {data?.weak_topics.map((t, i) => <div key={i} className="text-xs text-white/50 py-1.5 border-b border-white/10 last:border-0 font-medium">{t}</div>)}
              </div>
              <div className="bg-[#F5B731] rounded-2xl p-4" data-testid="strong-topics">
                <div className="flex items-center gap-2 mb-3"><CheckCircle size={15} className="text-[#1A1A2E]" /><h4 className="font-black text-[#1A1A2E] text-sm">Strengths</h4></div>
                {data?.strong_topics.map((t, i) => <div key={i} className="text-xs text-[#1A1A2E]/60 py-1.5 border-b border-[#1A1A2E]/10 last:border-0 font-semibold">{t}</div>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
