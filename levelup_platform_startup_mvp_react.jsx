export default function LevelUpLanding() {
  const features = [
    {
      title: 'Real Agile Teams',
      desc: 'Work in 5-person cross-functional teams using real sprint workflows.',
    },
    {
      title: 'Verified Experience',
      desc: 'Build portfolio-ready projects and earn company-verified certificates.',
    },
    {
      title: 'AI Mentorship',
      desc: 'Get help from AI code reviewers, sprint assistants and career guidance.',
    },
    {
      title: 'Company Projects',
      desc: 'Solve real startup and client tasks instead of fake tutorial projects.',
    },
  ];

  const levels = [
    {
      level: 'Starter',
      color: 'bg-teal-100 text-teal-700 border-teal-200',
      projects: ['2D Mobile Game', 'Todo App Clone'],
      desc: 'Learn teamwork, Git workflows and Agile fundamentals.',
    },
    {
      level: 'Professional',
      color: 'bg-indigo-100 text-indigo-700 border-indigo-200',
      projects: ['E-Commerce App', '3D Unity Platformer'],
      desc: 'Work on API integrations and real production pipelines.',
    },
    {
      level: 'Advanced',
      color: 'bg-pink-100 text-pink-700 border-pink-200',
      projects: ['Multiplayer Game', 'SaaS Dashboard'],
      desc: 'Build scalable systems and lead sprint teams.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <span className="font-black text-2xl tracking-tight">Level</span>
            <span className="font-black text-2xl text-indigo-600">Up</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm text-slate-600">
            <a href="#features" className="hover:text-indigo-600">Features</a>
            <a href="#levels" className="hover:text-indigo-600">Levels</a>
            <a href="#companies" className="hover:text-indigo-600">Companies</a>
            <a href="#faq" className="hover:text-indigo-600">FAQ</a>
          </div>

          <button className="rounded-full bg-indigo-600 px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-indigo-500">
            Apply Now
          </button>
        </div>
      </nav>

      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-indigo-50 via-white to-violet-100">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-4 py-2 text-xs font-medium uppercase tracking-widest text-indigo-700">
              <div className="h-2 w-2 rounded-full bg-indigo-500" />
              AI Assisted Career Platform
            </div>

            <h1 className="max-w-2xl text-5xl font-black leading-tight tracking-tight md:text-7xl">
              Don’t wait for a job.
              <span className="block text-indigo-600">Build real experience.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              LevelUp helps junior developers gain real-world experience through Agile teamwork, real projects, AI mentorship and verified certifications.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button className="rounded-full bg-indigo-600 px-7 py-3 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-indigo-500">
                Join the Platform
              </button>

              <button className="rounded-full border border-slate-300 bg-white px-7 py-3 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600">
                Explore Projects
              </button>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 border-t border-indigo-100 pt-8">
              <div>
                <div className="text-4xl font-black text-indigo-600">5</div>
                <div className="text-xs uppercase tracking-widest text-slate-500">People Per Team</div>
              </div>

              <div>
                <div className="text-4xl font-black text-indigo-600">AI</div>
                <div className="text-xs uppercase tracking-widest text-slate-500">Mentor System</div>
              </div>

              <div>
                <div className="text-4xl font-black text-indigo-600">100%</div>
                <div className="text-xs uppercase tracking-widest text-slate-500">Portfolio Based</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-2xl shadow-indigo-100">
              <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <div className="text-sm font-semibold">Sprint Dashboard</div>
                  <div className="text-xs text-slate-500">Unity Multiplayer Team</div>
                </div>

                <div className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                  Active Sprint
                </div>
              </div>

              <div className="space-y-4">
                {['Gameplay System', 'Backend API', 'UI Polish', 'Bug Fix Sprint'].map((task) => (
                  <div key={task} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold">{task}</div>
                        <div className="text-sm text-slate-500">Assigned to team members</div>
                      </div>

                      <div className="text-xs font-medium text-indigo-600">In Progress</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-2xl">
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
            Features
          </div>

          <h2 className="mt-4 text-4xl font-black tracking-tight">
            Designed for the experience gap.
          </h2>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            Companies want experience. Juniors need opportunities. LevelUp bridges both sides.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-5 h-12 w-12 rounded-2xl bg-indigo-100" />

              <h3 className="text-xl font-bold tracking-tight">{feature.title}</h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="levels" className="border-y border-slate-200 bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
              Levels
            </div>

            <h2 className="mt-4 text-4xl font-black tracking-tight">
              Projects for every skill level.
            </h2>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {levels.map((level) => (
              <div
                key={level.level}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-7"
              >
                <div className={`inline-flex rounded-full border px-4 py-1 text-xs font-semibold ${level.color}`}>
                  {level.level}
                </div>

                <h3 className="mt-5 text-2xl font-black tracking-tight">
                  {level.level} Projects
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {level.desc}
                </p>

                <div className="mt-8 space-y-3">
                  {level.projects.map((project) => (
                    <div
                      key={project}
                      className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium"
                    >
                      {project}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="companies" className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
              For Companies
            </div>

            <h2 className="mt-4 text-4xl font-black tracking-tight">
              Build agile-ready junior teams.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Startups and agencies can assign real tasks to supervised developer teams and hire top performers directly.
            </p>

            <div className="mt-8 space-y-4">
              {[
                'Real sprint-based workflow',
                'AI assisted code reviews',
                'Mentor-supervised delivery system',
                'Portfolio-ready production projects',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-indigo-500" />
                  <div className="text-slate-700">{item}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-indigo-100 bg-gradient-to-br from-indigo-50 to-violet-100 p-8">
            <div className="rounded-3xl bg-white p-8 shadow-xl">
              <div className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                Certificate Preview
              </div>

              <div className="mt-8 border-t border-slate-100 pt-8 text-center">
                <div className="text-3xl font-black tracking-tight text-indigo-600">
                  LevelUp
                </div>

                <div className="mt-3 text-sm uppercase tracking-[0.2em] text-slate-500">
                  Verified Completion
                </div>

                <div className="mt-10 text-2xl font-bold">
                  Ahmet Yılmaz
                </div>

                <div className="mt-2 text-slate-500">
                  Unity Developer · Level 2
                </div>

                <div className="mt-8 rounded-2xl bg-emerald-50 px-5 py-4 text-sm text-emerald-700">
                  Successfully completed the Multiplayer Platformer Sprint.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-indigo-600 px-6 py-24 text-white">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-5xl font-black tracking-tight">
            Create experience before getting hired.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-indigo-100">
            Join LevelUp and start building real-world projects with developers, mentors and companies.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button className="rounded-full bg-white px-8 py-4 text-sm font-bold text-indigo-700 transition hover:-translate-y-1">
              Apply for Free
            </button>

            <button className="rounded-full border border-indigo-300 px-8 py-4 text-sm font-bold text-white transition hover:bg-white/10">
              Contact Companies
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <div>
            © 2026 LevelUp Platform. All rights reserved.
          </div>

          <div className="flex gap-6">
            <a href="#" className="hover:text-indigo-600">Privacy</a>
            <a href="#" className="hover:text-indigo-600">Terms</a>
            <a href="#" className="hover:text-indigo-600">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
