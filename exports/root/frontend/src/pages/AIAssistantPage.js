import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { Send, Mic, MicOff, Trash2, Save, Sparkles, User, Bot, Loader } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const SESSION_ID = `session_${Date.now()}`;

const PROMPTS = [
  "Explain Newton's Laws simply",
  "How does machine learning work?",
  "Python vs Scratch — what's the difference?",
  "Explain electronics and circuits basics",
  "How do drones stay balanced?",
  "What is IoT and how is it used?",
];

const AIAssistantPage = () => {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hi! I'm your AI Study Assistant from Create Mind Studio. Ask me anything about STEM — coding, robotics, AI, science, or math!", time: new Date() }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [recording, setRecording] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const sendMessage = async (text) => {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput("");
    setMessages(m => [...m, { role: "user", text: msg, time: new Date() }]);
    setLoading(true);
    try {
      const { data } = await axios.post(`${API}/ai/chat`, { message: msg, session_id: SESSION_ID });
      setMessages(m => [...m, { role: "assistant", text: data.response, time: new Date() }]);
    } catch {
      setMessages(m => [...m, { role: "assistant", text: "Sorry, I encountered an error. Please try again.", time: new Date(), error: true }]);
    } finally {
      setLoading(false);
    }
  };

  const clearConversation = () => setMessages([{ role: "assistant", text: "Hi! I'm your AI Study Assistant. How can I help you today?", time: new Date() }]);

  const saveConversation = () => {
    const text = messages.map(m => `${m.role === "user" ? "You" : "AI"}: ${m.text}`).join("\n\n");
    const blob = new Blob([text], { type: "text/plain" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "study-conversation.txt"; a.click();
  };

  const fmt = (d) => d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="page-enter min-h-screen bg-[#FDF9F1] pt-16 flex flex-col">
      {/* Header */}
      <div className="bg-[#F5B731] border-b border-[#E8A820]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#1A1A2E] flex items-center justify-center shadow-md">
              <Sparkles size={19} className="text-[#F5B731]" />
            </div>
            <div>
              <h1 className="font-black text-[#1A1A2E] text-lg leading-none">AI Study Assistant</h1>
              <div className="flex items-center gap-1.5 text-xs text-[#1A1A2E]/60 mt-0.5 font-semibold">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />Online · Powered by GPT
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={saveConversation} className="flex items-center gap-1.5 text-xs font-bold text-[#1A1A2E]/70 bg-white/60 border border-[#1A1A2E]/15 px-3 py-2 rounded-full hover:bg-white transition-all" data-testid="save-conversation-btn">
              <Save size={13} /> Save
            </button>
            <button onClick={clearConversation} className="flex items-center gap-1.5 text-xs font-bold text-[#1A1A2E]/70 bg-white/60 border border-[#1A1A2E]/15 px-3 py-2 rounded-full hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-all" data-testid="clear-conversation-btn">
              <Trash2 size={13} /> Clear
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 flex flex-col py-6 gap-4">
        {/* Suggested Prompts */}
        <div>
          <p className="text-xs text-[#1A1A2E]/40 font-black uppercase tracking-wider mb-2">Quick Questions</p>
          <div className="flex flex-wrap gap-2">
            {PROMPTS.map((p, i) => (
              <button key={i} onClick={() => sendMessage(p)} disabled={loading} data-testid={`prompt-${i}`}
                className="text-xs font-semibold bg-white border-2 border-[#EDE5D0] text-[#1A1A2E]/70 px-3.5 py-1.5 rounded-full hover:border-[#F5B731] hover:text-[#1A1A2E] hover:bg-[#F5B731]/10 transition-all disabled:opacity-50">
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 bg-white rounded-3xl border border-[#EDE5D0] p-5 overflow-y-auto min-h-[400px] max-h-[500px] space-y-4 shadow-sm" data-testid="chat-messages">
          {messages.map((m, i) => (
            <div key={i} className={`chat-message flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${m.role === "user" ? "bg-[#1A1A2E]" : "bg-[#F5B731]"}`}>
                {m.role === "user" ? <User size={14} className="text-white" /> : <Bot size={14} className="text-[#1A1A2E]" />}
              </div>
              <div className={`max-w-[75%] flex flex-col gap-1 ${m.role === "user" ? "items-end" : "items-start"}`}>
                <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed font-medium ${m.role === "user" ? "bg-[#1A1A2E] text-white rounded-tr-none" : m.error ? "bg-red-50 text-red-600 border border-red-200 rounded-tl-none" : "bg-[#FDF9F1] text-[#1A1A2E] border border-[#EDE5D0] rounded-tl-none"}`}>
                  {m.text}
                </div>
                <span className="text-xs text-[#1A1A2E]/35 px-1 font-medium">{fmt(m.time)}</span>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-[#F5B731] flex items-center justify-center flex-shrink-0">
                <Bot size={14} className="text-[#1A1A2E]" />
              </div>
              <div className="bg-[#FDF9F1] border border-[#EDE5D0] px-4 py-3 rounded-2xl rounded-tl-none">
                <div className="flex gap-1 items-center h-5">
                  {[0, 150, 300].map(d => <div key={d} className="w-2 h-2 bg-[#F5B731] rounded-full animate-bounce" style={{ animationDelay: `${d}ms` }} />)}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="bg-white rounded-2xl border-2 border-[#EDE5D0] p-3 flex gap-3 items-end shadow-sm">
          <textarea rows={2} placeholder="Ask anything about STEM, coding, robotics..."
            value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
            className="flex-1 resize-none bg-transparent text-sm text-[#1A1A2E] placeholder-[#1A1A2E]/30 focus:outline-none leading-relaxed py-1 font-medium"
            data-testid="chat-input" />
          <div className="flex gap-2 flex-shrink-0">
            <button onClick={() => setRecording(r => !r)} data-testid="voice-btn"
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${recording ? "bg-red-500 text-white pulse-yellow" : "bg-[#FDF9F1] text-[#1A1A2E]/50 hover:bg-[#F5B731]/20 hover:text-[#1A1A2E]"}`}>
              {recording ? <MicOff size={16} /> : <Mic size={16} />}
            </button>
            <button onClick={() => sendMessage()} disabled={!input.trim() || loading} data-testid="send-btn"
              className="w-9 h-9 bg-[#1A1A2E] text-white rounded-xl flex items-center justify-center hover:bg-[#F5B731] hover:text-[#1A1A2E] transition-all disabled:opacity-50">
              {loading ? <Loader size={15} className="animate-spin" /> : <Send size={15} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistantPage;
