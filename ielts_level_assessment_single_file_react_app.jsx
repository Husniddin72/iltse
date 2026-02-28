import React, { useState } from 'react';

// Single-file React component (Tailwind) that implements a stylish level-assessment web app
// Default export at bottom. Copy this into a create-react-app / Vite React project.

const LEVEL_MAP = [
  { band: 'Starter', cefr: 'Pre-A1', color: 'from-pink-500 to-orange-400' },
  { band: 'A1', cefr: 'A1 (Beginner)', color: 'from-indigo-500 to-purple-500' },
  { band: 'A2', cefr: 'A2 (Elementary)', color: 'from-cyan-500 to-blue-500' },
  { band: 'B1', cefr: 'B1 (Intermediate)', color: 'from-emerald-500 to-green-500' },
  { band: 'B2', cefr: 'B2 (Upper-Intermediate)', color: 'from-yellow-400 to-orange-500' },
  { band: 'C1', cefr: 'C1 (Advanced)', color: 'from-fuchsia-500 to-pink-600' },
  { band: 'IELTS 7+', cefr: 'IELTS 7+', color: 'from-rose-600 to-red-700' },
  { band: 'IELTS 9 (Max)', cefr: 'IELTS 9 (Expert)', color: 'from-gray-700 to-black' },
];

// Sample quick adaptive-style questions (short). In a real app, expand and categorize by skill.
const SAMPLE_QUESTIONS = [
  { id: 1, q: 'Choose the correct sentence:', options: ['He go to school', 'He goes to school', 'He going to school'], a: 1 },
  { id: 2, q: 'Pick the best word: "I have ____ apples."', options: ['much', 'many', 'a'], a: 1 },
  { id: 3, q: 'Which is a synonym of "important"?', options: ['tiny', 'vital', 'strange'], a: 1 },
  { id: 4, q: 'Choose the correct tense: "By next year I ____ my degree."', options: ['will finish', 'will have finished', 'finished'], a: 1 },
  { id: 5, q: 'Which sentence is passive?', options: ['They painted the house.', 'The house was painted.', 'They are painting.'], a: 1 },
  { id: 6, q: 'Choose formal alternative: "I want to ask about..."', options: ['I wanna ask...', 'I would like to inquire...', 'Tell me about...'], a: 1 },
  { id: 7, q: 'Advanced vocabulary: "ephemeral" means?', options: ['lasting briefly', 'very big', 'expensive'], a: 0 },
  { id: 8, q: 'Which is correct collocation?', options: ['make a decision', 'do a decision', 'take a cake'], a: 0 },
  { id: 9, q: 'Choose correct linking word: "She failed the test, ____ she studied hard."', options: ['but', 'so', 'because'], a: 0 },
  { id: 10, q: 'High-level grammar: "Had I known, I ____ ."', options: ['would act', 'would have acted', 'acted'], a: 1 },
];

function Header({ dark, setDark }) {
  return (
    <header className="w-full py-6 px-6 md:px-12 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-600 to-pink-500 flex items-center justify-center text-white font-bold">IEL</div>
        <div>
          <h1 className="text-xl md:text-2xl font-semibold">IELTS Level Finder</h1>
          <p className="text-xs text-slate-500">Starter → IELTS 9 — tez va ishonchli baholash</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => setDark(!dark)}
          className="px-3 py-2 rounded-md border text-sm hover:shadow-sm"
        >
          {dark ? 'Light' : 'Dark'}
        </button>
        <a href="#try" className="px-4 py-2 rounded-md bg-gradient-to-r from-blue-600 to-indigo-500 text-white text-sm">Start Test</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="px-6 md:px-12 py-12 md:py-20">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">From Starter to <span className="text-indigo-600">IELTS 9</span> — find out your level in 10 minutes</h2>
          <p className="mt-4 text-slate-600">Adaptive quick-test covering grammar, vocabulary, reading and sentence-level grammar. Get actionable study tips and a personalized level (CEFR + IELTS band estimate).</p>

          <div className="mt-6 flex gap-3">
            <a href="#try" className="px-5 py-3 rounded-md bg-indigo-600 text-white font-medium">Take Quick Test</a>
            <a href="#levels" className="px-5 py-3 rounded-md border">Explore Levels</a>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="w-full h-64 rounded-2xl bg-gradient-to-br from-indigo-50 to-pink-50 shadow-inner flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold">Interactive Progress</div>
              <div className="mt-2 text-sm text-slate-600">Visualize learning path from Starter → IELTS 9</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Levels() {
  return (
    <section id="levels" className="px-6 md:px-12 py-10">
      <div className="max-w-5xl mx-auto">
        <h3 className="text-2xl font-semibold">Levels explained</h3>
        <p className="text-slate-600 mt-2">Short guide to CEFR and IELTS equivalents.</p>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {LEVEL_MAP.map((l, idx) => (
            <div key={idx} className={`p-4 rounded-xl shadow-sm border`}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-lg font-semibold">{l.band}</div>
                  <div className="text-sm text-slate-500">{l.cefr}</div>
                </div>
                <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${l.color} flex items-center justify-center text-white font-bold`}> {idx+1} </div>
              </div>
              <p className="mt-3 text-sm text-slate-600">Short description and recommended study focus for {l.band} level.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuickTest({ onComplete }) {
  const [answers, setAnswers] = useState({});
  const [cur, setCur] = useState(0);

  const q = SAMPLE_QUESTIONS[cur];

  function pick(optIdx) {
    setAnswers(prev => ({ ...prev, [q.id]: optIdx }));
    if (cur === SAMPLE_QUESTIONS.length - 1) {
      // finish
      const score = Object.entries({ ...answers, [q.id]: optIdx }).reduce((s, [id, sel]) => {
        const que = SAMPLE_QUESTIONS.find(x => x.id === Number(id));
        return s + (que && que.a === sel ? 1 : 0);
      }, 0);
      onComplete(score, SAMPLE_QUESTIONS.length);
    } else setCur(cur + 1);
  }

  return (
    <div id="try" className="max-w-3xl mx-auto p-6 bg-white/50 rounded-xl shadow-md">
      <div className="flex items-center justify-between">
        <div className="text-sm text-slate-500">Question {cur + 1} of {SAMPLE_QUESTIONS.length}</div>
        <div className="text-xs text-slate-400">Quick 10-min estimate</div>
      </div>

      <div className="mt-4">
        <div className="text-lg font-semibold">{q.q}</div>
        <div className="mt-4 grid gap-3">
          {q.options.map((opt, i) => (
            <button key={i} onClick={() => pick(i)} className="text-left p-3 rounded-md border hover:shadow-sm">
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Result({ score, total, onRetry }) {
  // Simple mapping: higher score -> higher level
  const pct = Math.round((score / total) * 100);
  let idx = 0;
  if (pct >= 95) idx = 7;
  else if (pct >= 85) idx = 6;
  else if (pct >= 70) idx = 5;
  else if (pct >= 55) idx = 4;
  else if (pct >= 40) idx = 3;
  else if (pct >= 25) idx = 2;
  else if (pct >= 10) idx = 1;
  else idx = 0;

  const level = LEVEL_MAP[idx];

  return (
    <section className="px-6 md:px-12 py-10">
      <div className="max-w-3xl mx-auto bg-white/60 p-6 rounded-xl shadow-md">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-2xl font-bold">Your estimated level: <span className="text-indigo-600">{level.band}</span></h4>
            <div className="mt-1 text-sm text-slate-600">CEFR / IELTS hint: {level.cefr}</div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-extrabold">{pct}%</div>
            <div className="text-xs text-slate-500">Score: {score} / {total}</div>
          </div>
        </div>

        <div className="mt-6">
          <div className="h-3 rounded-full bg-slate-200 overflow-hidden">
            <div className={`h-full rounded-full bg-gradient-to-r ${level.color}`} style={{ width: `${pct}%` }} />
          </div>

          <div className="mt-4 grid gap-3">
            <div className="p-4 rounded-lg border">
              <div className="font-semibold">Study recommendations</div>
              <ul className="mt-2 text-sm text-slate-600 list-disc list-inside">
                <li>Personalized task set for grammar and vocabulary.</li>
                <li>Speaking prompts and timed practice to increase fluency.</li>
                <li>Reading exercises tuned to your level.</li>
              </ul>
            </div>

            <div className="flex gap-3">
              <button onClick={onRetry} className="px-4 py-2 rounded-md border">Retry Quick Test</button>
              <a href="#levels" className="px-4 py-2 rounded-md bg-indigo-600 text-white">See Learning Path</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [dark, setDark] = useState(false);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);

  function onComplete(s, t) {
    setScore(s);
    setTotal(t);
    setFinished(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function onRetry() {
    setFinished(false);
    setScore(0);
    setTotal(0);
  }

  return (
    <div className={dark ? 'min-h-screen bg-slate-900 text-slate-100' : 'min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900'}>
      <div className="max-w-7xl mx-auto">
        <Header dark={dark} setDark={setDark} />
        <main>
          <Hero />

          <div className="px-6 md:px-12 py-8">
            {!finished ? (
              <QuickTest onComplete={onComplete} />
            ) : (
              <Result score={score} total={total} onRetry={onRetry} />
            )}
          </div>

          <Levels />

          <footer className="px-6 md:px-12 py-8 text-center text-slate-500 text-sm">
            Built with ❤️ — Customize the question bank, add speaking recording, and timed sections to make this a full IELTS preparation platform.
          </footer>
        </main>
      </div>
    </div>
  );
}
