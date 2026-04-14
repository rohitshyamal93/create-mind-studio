import React, { useState } from "react";
import axios from "axios";
import { BookOpen, Zap, CheckCircle, XCircle, Download, RotateCcw, Loader, ChevronDown } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const QuizGeneratorPage = () => {
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("medium");
  const [numQ, setNumQ] = useState(5);
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const generate = async () => {
    if (!topic.trim()) { setError("Please enter a topic"); return; }
    setError(""); setLoading(true); setQuiz(null); setSelected({}); setSubmitted(false);
    try {
      const { data } = await axios.post(`${API}/ai/quiz`, { topic, difficulty, num_questions: numQ });
      if (data.questions?.length > 0) setQuiz(data);
      else setError("Failed to generate quiz. Please try a different topic.");
    } catch { setError("AI service error. Please try again."); }
    finally { setLoading(false); }
  };

  const score = () => quiz ? quiz.questions.filter((q, i) => selected[i] === q.correct).length : 0;

  const exportPDF = () => {
    if (!quiz) return;
    const lines = [`Quiz: ${topic}\nDifficulty: ${difficulty}\n\n`];
    quiz.questions.forEach((q, i) => { lines.push(`${i + 1}. ${q.question}\n`); q.options.forEach(o => lines.push(`   ${o}\n`)); lines.push(`   Answer: ${q.correct}\n   Explanation: ${q.explanation}\n\n`); });
    const blob = new Blob([lines.join("")], { type: "text/plain" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `quiz-${topic}.txt`; a.click();
  };

  return (
    <div className="page-enter min-h-screen bg-[#FDF9F1] pt-16">
      {/* Header */}
      <div className="bg-[#F5B731] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#1A1A2E]/5 translate-x-1/2 -translate-y-1/2" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
          <p className="text-[#1A1A2E]/60 text-xs font-black uppercase tracking-widest mb-1">AI-Powered</p>
          <h1 className="text-4xl font-black text-[#1A1A2E]">Quiz <span className="badge-dark">Generator</span></h1>
          <p className="text-[#1A1A2E]/60 mt-2 font-medium">Generate custom MCQ quizzes on any topic using AI</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Generator Form */}
        <div className="bg-white rounded-3xl border border-[#EDE5D0] p-8 mb-8 shadow-sm">
          <div className="space-y-5">
            <div>
              <label className="text-sm font-black text-[#1A1A2E]/60 mb-2 block uppercase tracking-wider">Topic</label>
              <input type="text" value={topic} onChange={e => setTopic(e.target.value)}
                placeholder="e.g., Newton's Laws, Python Programming, Photosynthesis..."
                className="w-full px-5 py-4 text-sm border-2 border-[#EDE5D0] rounded-2xl focus:outline-none focus:border-[#F5B731] transition-all bg-[#FDF9F1] font-semibold"
                data-testid="quiz-topic-input" onKeyDown={e => e.key === "Enter" && generate()} />
              {error && <p className="text-xs text-red-500 mt-1.5 font-semibold">{error}</p>}
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-black text-[#1A1A2E]/60 mb-2 block uppercase tracking-wider">Difficulty</label>
                <div className="relative">
                  <select value={difficulty} onChange={e => setDifficulty(e.target.value)} data-testid="quiz-difficulty-select"
                    className="w-full appearance-none px-5 py-4 text-sm border-2 border-[#EDE5D0] rounded-2xl focus:outline-none focus:border-[#F5B731] bg-[#FDF9F1] font-semibold capitalize">
                    {["easy", "medium", "hard"].map(d => <option key={d} value={d}>{d.charAt(0).toUpperCase() + d.slice(1)}</option>)}
                  </select>
                  <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#1A1A2E]/40 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="text-sm font-black text-[#1A1A2E]/60 mb-2 block uppercase tracking-wider">Questions: <span className="text-[#F5B731]">{numQ}</span></label>
                <input type="range" min={3} max={10} value={numQ} onChange={e => setNumQ(+e.target.value)} data-testid="quiz-num-questions"
                  className="w-full h-2 bg-[#EDE5D0] rounded-full appearance-none cursor-pointer accent-[#F5B731] mt-3" />
                <div className="flex justify-between text-xs text-[#1A1A2E]/35 mt-1 font-semibold"><span>3</span><span>10</span></div>
              </div>
            </div>

            <button onClick={generate} disabled={loading} data-testid="generate-quiz-btn"
              className="w-full flex items-center justify-center gap-2 bg-[#1A1A2E] text-white font-black py-4 rounded-2xl hover:bg-[#F5B731] hover:text-[#1A1A2E] transition-all shadow-lg disabled:opacity-60">
              {loading ? <><Loader size={18} className="animate-spin" /> Generating Quiz with AI...</> : <><Zap size={18} /> Generate Quiz</>}
            </button>
          </div>

          <div className="mt-5 pt-5 border-t border-[#EDE5D0]">
            <p className="text-xs text-[#1A1A2E]/35 font-black uppercase tracking-wider mb-2">Popular topics:</p>
            <div className="flex flex-wrap gap-2">
              {["Python Basics", "Newton's Laws", "Photosynthesis", "World War II", "Algebra", "HTML & CSS", "Human Body", "Solar System"].map(t => (
                <button key={t} onClick={() => setTopic(t)} className="text-xs font-semibold bg-[#FDF9F1] border-2 border-[#EDE5D0] text-[#1A1A2E]/60 px-3 py-1.5 rounded-full hover:border-[#F5B731] hover:text-[#1A1A2E] hover:bg-[#F5B731]/10 transition-all">{t}</button>
              ))}
            </div>
          </div>
        </div>

        {/* Quiz Display */}
        {quiz && (
          <div data-testid="quiz-result">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-black text-[#1A1A2E]">{topic}</h2>
                <p className="text-sm text-[#1A1A2E]/45 mt-0.5 font-semibold">{quiz.questions.length} questions · {difficulty}</p>
              </div>
              <div className="flex gap-3">
                <button onClick={exportPDF} data-testid="export-quiz-btn" className="flex items-center gap-1.5 text-xs font-bold border-2 border-[#EDE5D0] text-[#1A1A2E]/60 px-4 py-2.5 rounded-full hover:border-[#F5B731] hover:text-[#1A1A2E] transition-all"><Download size={13} /> Export</button>
                <button onClick={() => { setQuiz(null); setSelected({}); setSubmitted(false); setTopic(""); }} data-testid="new-quiz-btn" className="flex items-center gap-1.5 text-xs font-bold bg-[#FDF9F1] border-2 border-[#EDE5D0] text-[#1A1A2E]/60 px-4 py-2.5 rounded-full hover:border-[#F5B731] transition-all"><RotateCcw size={13} /> New</button>
              </div>
            </div>

            <div className="space-y-5">
              {quiz.questions.map((q, qi) => {
                const isCorrect = submitted && selected[qi] === q.correct;
                const isWrong = submitted && selected[qi] && selected[qi] !== q.correct;
                return (
                  <div key={qi} className={`bg-white rounded-2xl border-2 p-6 transition-all ${submitted ? (isCorrect ? "border-green-300" : isWrong ? "border-red-300" : "border-[#EDE5D0]") : "border-[#EDE5D0] hover:border-[#F5B731]"}`} data-testid={`question-${qi}`}>
                    <div className="flex items-start gap-3 mb-4">
                      <span className="w-7 h-7 rounded-full bg-[#F5B731] text-[#1A1A2E] text-xs font-black flex items-center justify-center flex-shrink-0">{qi + 1}</span>
                      <p className="font-bold text-[#1A1A2E] text-sm leading-relaxed">{q.question}</p>
                    </div>
                    <div className="space-y-2 ml-10">
                      {q.options.map((opt, oi) => {
                        const letter = opt[0];
                        const isSelected = selected[qi] === letter;
                        const isCorrectOpt = submitted && letter === q.correct;
                        const isWrongOpt = submitted && isSelected && !isCorrectOpt;
                        return (
                          <button key={oi} onClick={() => !submitted && setSelected(s => ({ ...s, [qi]: letter }))} disabled={submitted} data-testid={`option-${qi}-${oi}`}
                            className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${isCorrectOpt ? "bg-green-100 border-2 border-green-400 text-green-800" : isWrongOpt ? "bg-red-100 border-2 border-red-400 text-red-800" : isSelected ? "bg-[#F5B731]/20 border-2 border-[#F5B731] text-[#1A1A2E]" : "bg-[#FDF9F1] border-2 border-[#EDE5D0] text-[#1A1A2E]/70 hover:border-[#F5B731] hover:bg-[#F5B731]/10"}`}>
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 ${isCorrectOpt ? "bg-green-500 text-white" : isWrongOpt ? "bg-red-500 text-white" : isSelected ? "bg-[#F5B731] text-[#1A1A2E]" : "bg-white border-2 border-[#EDE5D0] text-[#1A1A2E]/50"}`}>{letter}</span>
                            {opt.substring(3)}
                          </button>
                        );
                      })}
                    </div>
                    {submitted && q.explanation && (
                      <div className="mt-4 ml-10 p-3 bg-[#FDF9F1] border-2 border-[#EDE5D0] rounded-xl text-xs text-[#1A1A2E]/70 font-semibold">
                        <BookOpen size={12} className="inline mr-1 text-[#F5B731]" /><strong>Explanation:</strong> {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!submitted ? (
              <button onClick={() => setSubmitted(true)} disabled={Object.keys(selected).length !== quiz.questions.length} data-testid="submit-quiz-btn"
                className="w-full mt-6 flex items-center justify-center gap-2 bg-[#1A1A2E] text-white font-black py-4 rounded-2xl hover:bg-[#F5B731] hover:text-[#1A1A2E] transition-all shadow-lg disabled:opacity-60">
                Submit Quiz ({Object.keys(selected).length}/{quiz.questions.length} answered)
              </button>
            ) : (
              <div className={`mt-6 p-6 rounded-2xl text-center border-2 ${score() >= quiz.questions.length * 0.7 ? "bg-[#F5B731]/20 border-[#F5B731]" : "bg-[#1A1A2E]/5 border-[#1A1A2E]/20"}`} data-testid="quiz-score">
                <div className="text-5xl font-black text-[#1A1A2E] mb-2">{score()}/{quiz.questions.length}</div>
                <p className="font-black text-[#1A1A2E]">
                  {score() >= quiz.questions.length * 0.7 ? <><CheckCircle className="inline mr-1" size={16} />Excellent!</> : <><XCircle className="inline mr-1" size={16} />Keep practicing!</>}
                </p>
                <p className="text-sm text-[#1A1A2E]/50 mt-1 font-semibold">{Math.round((score() / quiz.questions.length) * 100)}% correct</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizGeneratorPage;
