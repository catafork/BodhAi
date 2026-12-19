import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Compass, Sparkles, Target, TrendingUp } from 'lucide-react';
import { api } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import { MasteryBar } from '../components/MasteryBar.jsx';

export function Dashboard() {
  const { language } = useAuth();
  const isNe = language === 'ne';
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/dashboard/summary').then(setData).catch((e) => setError(e.message));
  }, []);

  if (error) return <div className="mx-auto max-w-6xl p-6 text-red-600">{error}</div>;
  if (!data) return <div className="mx-auto max-w-6xl p-6 text-slate-500">Loading your learning profile...</div>;

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{isNe ? `नमस्ते, ${data.student.name}` : `Namaste, ${data.student.name}`}</h1>
          <p className="text-sm text-slate-500">Grade {data.student.grade} • {data.student.medium.toUpperCase()} Medium</p>
        </div>
        <div className="flex gap-2">
          <Link to="/assessment" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            <Target className="h-4 w-4 text-crimson-600" />
            {data.student.diagnosticCompleted ? 'Retake Diagnostic' : 'Take Diagnostic'}
          </Link>
          <Link to="/tutor" className="inline-flex items-center gap-1.5 rounded-lg bg-crimson-600 px-4 py-2 text-sm font-semibold text-white hover:bg-crimson-700">
            <Sparkles className="h-4 w-4" />
            Open AI Tutor
          </Link>
        </div>
      </div>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500"><span className="text-xs font-semibold uppercase">Average Mastery</span><TrendingUp className="h-4 w-4 text-emerald-600" /></div>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">{data.avgMastery}%</p>
          <div className="mt-3"><MasteryBar value={data.avgMastery} /></div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500"><span className="text-xs font-semibold uppercase">Strengths</span><Award className="h-4 w-4 text-emerald-600" /></div>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">{data.strengths.length}</p>
          <p className="mt-1 text-xs text-slate-500">Topics with 70%+ understanding</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500"><span className="text-xs font-semibold uppercase">Needs Focus</span><Compass className="h-4 w-4 text-crimson-600" /></div>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">{data.weaknesses.length}</p>
          <p className="mt-1 text-xs text-slate-500">Topics below 50% mastery</p>
        </div>
      </section>

      {data.recommendedNext && (
        <section className="rounded-2xl border border-crimson-600/20 bg-crimson-600/5 p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-crimson-600">Recommended Next Step</p>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">{isNe ? data.recommendedNext.titleNe : data.recommendedNext.titleEn}</h2>
              <p className="text-sm text-slate-600">{data.recommendedNext.subjectEn} ({data.recommendedNext.subjectNe}) • Mastery: {data.recommendedNext.mastery ?? 0}%</p>
            </div>
            <Link to={`/tutor?subject=${data.recommendedNext.subjectSlug}&topic=${data.recommendedNext.topicSlug}`} className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
              Learn with AI Tutor <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      )}

      <section className="grid gap-4 md:grid-cols-2">
        {data.subjects.map((subj) => (
          <div key={subj.subjectSlug} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900">{subj.subjectEn} <span className="text-sm font-medium text-slate-500">({subj.subjectNe})</span></h3>
            <div className="mt-4 space-y-3">
              {subj.topics.map((t) => {
                const prog = data.allProgress.find((p) => p.subjectSlug === subj.subjectSlug && p.topicSlug === t.slug);
                return (
                  <div key={t.slug} className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-800">{isNe ? t.titleNe : t.titleEn}</p>
                      <div className="flex gap-1.5 text-xs">
                        <Link to={`/tutor?subject=${subj.subjectSlug}&topic=${t.slug}`} className="rounded bg-white px-2 py-1 font-medium text-slate-700 ring-1 ring-slate-200">Learn</Link>
                        <Link to={`/practice?subject=${subj.subjectSlug}&topic=${t.slug}`} className="rounded bg-crimson-600 px-2 py-1 font-medium text-white">Practice</Link>
                      </div>
                    </div>
                    <div className="mt-2"><MasteryBar value={prog?.mastery ?? 0} /></div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
