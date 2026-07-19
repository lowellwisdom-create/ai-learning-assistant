import React from 'react'
import { Link } from 'react-router-dom'
import SyllabusExplorer from '../components/SyllabusExplorer'

const Home = () => {
  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-8 text-white shadow-lg">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-100">Smart study companion</p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Learn computer science interactively with AI support.</h1>
          <p className="mt-4 text-lg text-blue-50">
            Organize documents, review flashcards, and explore a structured computer science syllabus in one place.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/signup" className="rounded-full bg-white px-5 py-2.5 font-semibold text-blue-700 transition hover:bg-blue-50">
              Get started
            </Link>
            <Link to="/dashboard" className="rounded-full border border-white/70 px-5 py-2.5 font-semibold text-white transition hover:bg-white/10">
              Open dashboard
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-2xl">📚</div>
          <h2 className="mt-3 text-lg font-semibold text-slate-900">Study resources</h2>
          <p className="mt-2 text-sm text-slate-600">Jump into curated articles and videos for every module in the syllabus.</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-2xl">🧠</div>
          <h2 className="mt-3 text-lg font-semibold text-slate-900">Interactive quizzes</h2>
          <p className="mt-2 text-sm text-slate-600">Practice with instant feedback and clear explanations for each answer.</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-2xl">📈</div>
          <h2 className="mt-3 text-lg font-semibold text-slate-900">Track progress</h2>
          <p className="mt-2 text-sm text-slate-600">Monitor your completed topics and keep your study momentum going.</p>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Featured topics</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">Build confidence across core CS areas</h2>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          {['Programming', 'Data Structures', 'Databases', 'Networks', 'Operating Systems', 'AI'].map((topic) => (
            <span key={topic} className="rounded-full border border-blue-100 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700">
              {topic}
            </span>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">How it works</p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {[
            { step: '1', title: 'Choose a topic', description: 'Explore a module in the syllabus and open its learning resources.' },
            { step: '2', title: 'Practice with quizzes', description: 'Answer questions, review feedback, and see your score instantly.' },
            { step: '3', title: 'Track your growth', description: 'Keep going through the roadmap and monitor your progress over time.' }
          ].map((item) => (
            <div key={item.step} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
              <div className="text-sm font-semibold text-blue-600">{item.step}</div>
              <h3 className="mt-2 font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        {[
          {
            quote: 'The syllabus explorer made it easy to understand what to learn next.',
            name: 'Amina',
            role: 'Computer Science Student'
          },
          {
            quote: 'The quizzes helped me review quickly and feel more prepared for exams.',
            name: 'Daniel',
            role: 'Self-Taught Developer'
          }
        ].map((testimonial) => (
          <div key={testimonial.name} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-lg text-slate-700">“{testimonial.quote}”</p>
            <div className="mt-4">
              <p className="font-semibold text-slate-900">{testimonial.name}</p>
              <p className="text-sm text-slate-500">{testimonial.role}</p>
            </div>
          </div>
        ))}
      </section>

      <SyllabusExplorer />
    </div>
  )
}

export default Home
