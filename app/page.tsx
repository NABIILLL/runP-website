const metrics = [
  { value: "38%", label: "faster launch cycles" },
  { value: "12", label: "teams consolidated" },
  { value: "99.98%", label: "workflow uptime" },
];

const features = [
  {
    title: "Signal-first workspace",
    body: "Surface only the metrics, tasks, and exceptions that change the next decision.",
    span: "lg:col-span-2",
    accent: "from-emerald-400/20 via-transparent to-transparent",
  },
  {
    title: "Live handoff layers",
    body: "Replace brittle status meetings with structured updates, approvals, and ownership trails.",
    span: "lg:col-span-1",
    accent: "from-white/10 via-white/5 to-transparent",
  },
  {
    title: "Composable automations",
    body: "Build repeatable flows once, then ship them across onboarding, billing, and support.",
    span: "lg:col-span-1",
    accent: "from-slate-400/20 via-transparent to-transparent",
  },
  {
    title: "Governed by design",
    body: "Permissions, audit history, and escalation rules stay visible without slowing the team down.",
    span: "lg:col-span-1",
    accent: "from-emerald-300/15 via-transparent to-transparent",
  },
  {
    title: "Command dashboard",
    body: "A premium control surface for leaders who want answers before they open a meeting invite.",
    span: "lg:col-span-2",
    accent: "from-slate-100/15 via-transparent to-transparent",
  },
];

const steps = [
  {
    step: "01",
    title: "Map the current workflow",
    body: "Capture the actual path from request to resolution, then remove the redundant handoffs.",
  },
  {
    step: "02",
    title: "Automate the repeatable parts",
    body: "Push approvals, reminders, and reporting into deterministic flows with clear ownership.",
  },
  {
    step: "03",
    title: "Scale without adding noise",
    body: "Keep leadership and operators aligned in one system instead of three dashboards and a dozen chats.",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-[100dvh] overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.12),_transparent_34%),radial-gradient(circle_at_top_right,_rgba(255,255,255,0.08),_transparent_30%),linear-gradient(180deg,_#07111b_0%,_#09131f_45%,_#050a12_100%)] text-white">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:72px_72px] opacity-25 [mask-image:linear-gradient(to_bottom,white,transparent_92%)]" />
      <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-400/10 blur-3xl" />

      <div className="relative mx-auto flex min-h-[100dvh] w-full max-w-7xl flex-col px-6 pb-8 pt-5 sm:px-8 lg:px-10">
        <header className="flex h-16 items-center justify-between border-b border-white/10 text-sm text-white/80">
          <a href="#top" className="flex items-center gap-3 font-medium text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xs tracking-[0.35em] text-emerald-300">
              PF
            </span>
            PulseForge
          </a>
          <nav className="hidden items-center gap-8 lg:flex">
            <a className="transition-colors hover:text-white" href="#platform">
              Platform
            </a>
            <a className="transition-colors hover:text-white" href="#flows">
              Flows
            </a>
            <a className="transition-colors hover:text-white" href="#proof">
              Proof
            </a>
            <a className="transition-colors hover:text-white" href="#contact">
              Contact
            </a>
          </nav>
          <a
            href="#contact"
            className="inline-flex h-11 items-center justify-center rounded-full border border-emerald-300/30 bg-emerald-300/12 px-5 text-sm font-medium text-emerald-50 transition-transform duration-200 hover:-translate-y-[1px] hover:bg-emerald-300/18"
          >
            Request demo
          </a>
        </header>

        <section id="top" className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:py-12">
          <div className="max-w-2xl">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-emerald-300/90">
              Premium SaaS operating system
            </p>
            <h1 className="max-w-[12ch] text-5xl font-semibold leading-[0.92] tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl">
              Replace scattered tools with one calm command surface.
            </h1>
            <p className="mt-6 max-w-[56ch] text-base leading-7 text-white/70 sm:text-lg">
              PulseForge gives modern teams a polished workspace for approvals,
              analytics, and handoffs without the usual dashboard clutter.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-slate-950 transition-transform duration-200 hover:-translate-y-[1px]"
              >
                Request demo
              </a>
              <a
                href="#platform"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-[1px] hover:bg-white/8"
              >
                Explore platform
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
                >
                  <div className="text-2xl font-semibold tracking-[-0.04em] text-white">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-sm leading-6 text-white/58">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:pl-4">
            <div className="absolute -inset-6 rounded-[2rem] bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.18),transparent_55%)] blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 text-xs text-white/55">
                <span>Live command center</span>
                <span className="inline-flex items-center gap-2 text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-300" />
                  Sync healthy
                </span>
              </div>

              <div className="grid gap-4 p-5 sm:grid-cols-[1.2fr_0.8fr]">
                <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-5">
                  <div className="flex items-center justify-between text-sm text-white/60">
                    <span>Pipeline health</span>
                    <span className="rounded-full border border-emerald-300/20 bg-emerald-300/12 px-2 py-1 text-[11px] text-emerald-200">
                      +12.4%
                    </span>
                  </div>
                  <div className="mt-6 space-y-3">
                    {[72, 84, 61, 91].map((value, index) => (
                      <div key={value} className="space-y-2">
                        <div className="flex items-center justify-between text-xs text-white/50">
                          <span>Queue {index + 1}</span>
                          <span>{value}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/8">
                          <div
                            className="h-2 rounded-full bg-[linear-gradient(90deg,#ecfeff,#34d399)]"
                            style={{ width: `${value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs uppercase tracking-[0.25em] text-white/45">
                      Active automations
                    </div>
                    <div className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-white">
                      128
                    </div>
                    <div className="mt-2 text-sm leading-6 text-white/58">
                      Every workflow visible, auditable, and easy to tune.
                    </div>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs uppercase tracking-[0.25em] text-white/45">
                      Median response
                    </div>
                    <div className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-white">
                      4m 18s
                    </div>
                    <div className="mt-2 text-sm leading-6 text-white/58">
                      Shorter feedback loops, fewer bottlenecks, cleaner ownership.
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 px-5 py-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-white/55">
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">SOC 2 ready</span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Role based access</span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Audit log</span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">API-first</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="platform" className="border-t border-white/10 py-10 lg:py-12">
          <div className="grid gap-5 lg:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 lg:col-span-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-emerald-300/80">
                Built for operators
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white">
                A SaaS surface that feels quiet, not empty.
              </h2>
              <p className="mt-4 text-sm leading-7 text-white/62">
                The layout keeps high-value signals in view while letting the rest
                of the interface breathe.
              </p>
            </div>
            <div className="grid gap-4 lg:col-span-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <article
                  key={feature.title}
                  className={`relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] p-5 ${feature.span}`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.accent}`} />
                  <div className="relative flex h-full min-h-44 flex-col">
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.24em] text-white/45">
                      <span>0{index + 1}</span>
                      <span>Module</span>
                    </div>
                    <h3 className="mt-8 max-w-sm text-2xl font-semibold tracking-[-0.04em] text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-7 text-white/62">
                      {feature.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="flows" className="border-t border-white/10 py-10 lg:py-12">
          <div className="grid gap-5 lg:grid-cols-3">
            {steps.map((item) => (
              <article
                key={item.step}
                className="rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-emerald-300/80">
                  {item.step}
                </div>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.03em] text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/62">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="proof" className="border-t border-white/10 py-10 lg:py-12">
          <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-emerald-300/80">
                Proof
              </p>
              <blockquote className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.1] tracking-[-0.04em] text-white sm:text-4xl">
                &ldquo;The interface removed the friction between planning, execution,
                and reporting. Our team finally works out of one system.&rdquo;
              </blockquote>
              <div className="mt-6 flex items-center gap-4 text-sm text-white/60">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-300/15 text-sm font-semibold text-emerald-200">
                  AR
                </div>
                <div>
                  <div className="font-medium text-white">Ari Rahman</div>
                  <div>VP of Operations, Northstar Labs</div>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-6">
              <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-emerald-300/80">
                Outcomes
              </div>
              <div className="mt-5 space-y-4">
                {[
                  ["Fewer manual handoffs", "Cuts across approval chains and repetitive admin work."],
                  ["Clearer ownership", "Every task keeps an owner, context, and deadline attached."],
                  ["Faster executive review", "Leaders get the state of play without a status-call ritual."],
                ].map(([title, body]) => (
                  <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="font-medium text-white">{title}</div>
                    <p className="mt-1 text-sm leading-6 text-white/62">{body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-white/10 py-10 lg:py-12">
          <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.1),rgba(255,255,255,0.04))] p-6 sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-emerald-300/80">
                  Contact
                </p>
                <h2 className="mt-4 max-w-xl text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
                  Bring your operations into one premium workspace.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-white/68">
                  See how PulseForge can replace tool sprawl with a controlled,
                  elegant system for your team.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                <a
                  href="mailto:hello@pulseforge.io"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-slate-950 transition-transform duration-200 hover:-translate-y-[1px]"
                >
                  Request demo
                </a>
                <a
                  href="#top"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-[1px] hover:bg-white/8"
                >
                  Back to top
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
