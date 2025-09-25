import React from "react";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-500 via-teal-500 to-blue-900 text-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="text-2xl font-bold tracking-tight">MESMTF</div>
        <nav className="hidden gap-8 text-sm uppercase tracking-[0.3em] text-teal-100 md:flex">
          <a href="#features" className="transition hover:text-white">Features</a>
          <a href="#platform" className="transition hover:text-white">Platform</a>
          <a href="#support" className="transition hover:text-white">Support</a>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="/login"
            className="rounded-full border border-teal-200 px-5 py-2 text-sm font-semibold text-teal-50 transition hover:bg-white hover:text-teal-600"
          >
            Login
          </a>
          <a
            href="/register"
            className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-blue-800 transition hover:bg-teal-100 hover:text-blue-900"
          >
            Register
          </a>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 pb-20">
        <section className="grid items-center gap-14 pt-12 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">Streamlined malaria and typhoid follow-up for connected teams</h1>
            <p className="mt-6 text-lg text-teal-100">
              Coordinate diagnostics, patient follow-ups, and treatment adherence in one secure platform designed for frontline
              practitioners and community health workers.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="/register"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-blue-800 shadow-lg shadow-blue-900/30 transition hover:bg-teal-100 hover:text-blue-900"
              >
                Get Started
              </a>
              <a
                href="/login"
                className="rounded-full border border-teal-200 px-6 py-3 text-sm font-semibold text-teal-50 transition hover:bg-white/10"
              >
                Patient & Doctor Login
              </a>
            </div>
            <div className="mt-14 flex flex-wrap gap-10 text-sm text-teal-100">
              <div>
                <div className="text-3xl font-semibold text-white">5K+</div>
                <div>Patients supported across regions</div>
              </div>
              <div>
                <div className="text-3xl font-semibold text-white">98%+</div>
                <div>Treatment adherence tracking accuracy</div>
              </div>
              <div>
                <div className="text-3xl font-semibold text-white">24/7</div>
                <div>Clinical and field team coordination</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-x-6 bottom-[-3rem] h-48 rounded-3xl bg-teal-400/20 blur-3xl"></div>
            <div className="relative flex flex-col gap-5 rounded-3xl bg-white/10 p-8 backdrop-blur">
              <div className="text-sm uppercase tracking-[0.3em] text-teal-100">Care insights</div>
              <div className="rounded-2xl bg-white/90 p-6 text-slate-900 shadow-xl shadow-blue-900/20">
                <div className="text-sm font-semibold text-blue-900">Today's overview</div>
                <div className="mt-4 grid gap-3 text-sm text-slate-700">
                  <div className="rounded-xl bg-blue-50 p-4 text-blue-900">
                    12 follow-up reminders sent
                  </div>
                  <div className="rounded-xl bg-teal-50 p-4 text-teal-700">
                    4 critical lab updates awaiting review
                  </div>
                  <div className="rounded-xl bg-blue-100 p-4 text-blue-900">
                    18 active community outreach cases
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-white/40 bg-white/20 p-6 text-sm text-teal-100">
                Automated reporting, smart reminders, and secure patient handoffs help you close the loop faster.
              </div>
            </div>
          </div>
        </section>
        <section id="features" className="mt-24 grid gap-6 text-slate-900 md:grid-cols-3">
          <div className="rounded-3xl bg-white/90 p-6 shadow-xl shadow-blue-900/10">
            <div className="text-sm font-semibold uppercase tracking-[0.4em] text-blue-700">Monitor</div>
            <h2 className="mt-3 text-xl font-semibold text-blue-900">Real-time dashboards</h2>
            <p className="mt-3 text-sm text-slate-600">Track patient vitals, field updates, and appointment queues from a single control center.</p>
          </div>
          <div className="rounded-3xl bg-white/90 p-6 shadow-xl shadow-blue-900/10">
            <div className="text-sm font-semibold uppercase tracking-[0.4em] text-blue-700">Coordinate</div>
            <h2 className="mt-3 text-xl font-semibold text-blue-900">Unified communication</h2>
            <p className="mt-3 text-sm text-slate-600">Bridge clinics and community responders with secure messaging and shared notes.</p>
          </div>
          <div className="rounded-3xl bg-white/90 p-6 shadow-xl shadow-blue-900/10">
            <div className="text-sm font-semibold uppercase tracking-[0.4em] text-blue-700">Deliver</div>
            <h2 className="mt-3 text-xl font-semibold text-blue-900">AI-supported care plans</h2>
            <p className="mt-3 text-sm text-slate-600">Leverage intelligent recommendations to personalize treatment and keep patients on track.</p>
          </div>
        </section>
        <section id="platform" className="mt-24 grid gap-12 rounded-3xl bg-gradient-to-tr from-blue-900 via-blue-800 to-teal-500 p-10 text-white md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold">Built for resilient health teams</h2>
            <p className="mt-4 text-base text-teal-100">Secure infrastructure connects doctors, labs, and outreach leads so critical information flows instantly.</p>
          </div>
          <ul className="grid gap-4 text-sm text-teal-100">
            <li className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-blue-800">1</span>
              <span>Role-based access keeps sensitive patient data protected across every step of care.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-blue-800">2</span>
              <span>Automated alerts surface urgent cases so teams act before conditions escalate.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-blue-800">3</span>
              <span>Offline-ready field apps sync instantly once devices reconnect to secure networks.</span>
            </li>
          </ul>
        </section>
        <section id="support" className="mt-24 rounded-3xl border border-white/20 bg-white/10 p-10 text-center text-teal-100 backdrop-blur">
          <h2 className="text-3xl font-semibold text-white">Ready to modernize malaria and typhoid follow-up?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base">Empower clinicians and community teams with real-time insights, simplified reporting, and automated patient journeys.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/register"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-blue-800 transition hover:bg-teal-100 hover:text-blue-900"
            >
              Create an Account
            </a>
            <a
              href="/login"
              className="rounded-full border border-teal-200 px-6 py-3 text-sm font-semibold text-teal-50 transition hover:bg-white/10"
            >
              Login
            </a>
          </div>
        </section>
      </main>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-8 text-xs text-teal-100">
        <div>&copy; 2025 Verbum Vitae. All rights reserved.</div>
      </div>
    </div>
  );
};

export default Home;
