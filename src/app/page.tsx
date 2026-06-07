import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Braces,
  Code2,
  Play,
  ShieldCheck,
  Terminal,
} from "lucide-react";

import {
  landingSections,
  productStats,
  terminalLogs,
  workflowSteps,
} from "@/data/landing";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f6f3ec] text-[#17211d]">
      <section className="relative min-h-screen overflow-hidden border-b border-[#d8d0bf]">
        <div className="tech-grid absolute inset-0" />
        <div className="absolute left-1/2 top-0 h-full w-px bg-[#245e4f]/15" />
        <div className="mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 py-24 lg:grid-cols-[1.02fr_0.98fr] lg:px-10">
          <div className="relative z-10 animate-rise">
            <div className="mb-6 inline-flex items-center gap-2 border border-[#245e4f]/25 bg-white/50 px-3 py-2 text-sm font-medium text-[#245e4f]">
              <ShieldCheck size={16} />
              Demo publica segura para QA + desarrollo
            </div>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-normal text-[#111714] md:text-7xl">
              QA - DEV Automation Studio
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-8 text-[#4d5a53]">
              Disena APIs mock y genera automatizaciones frontend desde una
              interfaz visual pensada para mostrar criterio tecnico real.
            </p>
            <div className="mt-8 grid max-w-2xl grid-cols-1 border border-[#d8d0bf] bg-white/45 sm:grid-cols-3">
              {workflowSteps.map((step, index) => (
                <div
                  key={step.label}
                  className="border-b border-[#d8d0bf] p-4 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#cf5b37]">
                    0{index + 1}
                  </span>
                  <p className="mt-2 font-semibold text-[#17211d]">
                    {step.label}
                  </p>
                  <p className="mt-1 text-sm leading-5 text-[#5b665f]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/studio"
                className="inline-flex h-12 items-center justify-center gap-2 bg-[#cf5b37] px-5 text-sm font-semibold text-white transition hover:bg-[#b84d2f]"
              >
                Abrir Studio
                <ArrowRight size={18} />
              </Link>
              <a
                href="#open-source"
                className="inline-flex h-12 items-center justify-center gap-2 border border-[#17211d]/20 px-5 text-sm font-semibold text-[#17211d] transition hover:border-[#17211d]/50 hover:bg-white/50"
              >
                <Code2 size={18} />
                Ver repositorio
              </a>
            </div>
          </div>

          <div className="relative z-10 animate-rise-delayed">
            <div className="relative border border-[#17211d]/15 bg-[#17211d] p-4 text-[#e9e2d2] shadow-2xl shadow-[#17211d]/20">
              <div className="scanner-line absolute left-0 top-0 h-px w-full bg-[#cf5b37]" />
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-white">
                  <Terminal size={16} />
                  Live Studio Preview
                </span>
                <span className="text-xs text-[#9bb8ad]">safe sandbox</span>
              </div>
              <div className="grid gap-3 lg:grid-cols-[0.92fr_1.08fr]">
                <div className="bg-white/[0.06] p-4 transition hover:bg-white/[0.08]">
                  <div className="mb-3 flex items-center gap-2 text-sm text-[#9bb8ad]">
                    <Braces size={16} />
                    API Builder
                  </div>
                  <pre className="overflow-hidden text-sm leading-6 text-[#e9e2d2]">
                    {`GET /api/products\n{\n  "status": "ok",\n  "items": 3\n}`}
                  </pre>
                </div>
                <div className="bg-white/[0.06] p-4 transition hover:bg-white/[0.08]">
                  <div className="mb-3 flex items-center gap-2 text-sm text-[#9bb8ad]">
                    <Bot size={16} />
                    Automation Builder
                  </div>
                  <pre className="overflow-hidden text-sm leading-6 text-[#e9e2d2]">
                    {`await page.getByLabel("Email").fill(user)\nawait expect(page.getByText("Dashboard")).toBeVisible()`}
                  </pre>
                </div>
              </div>
              <div className="mt-3 border border-white/10 bg-black/20 p-4">
                <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#9bb8ad]">
                  <Play size={14} />
                  Activity feed
                </div>
                <div className="space-y-2">
                  {terminalLogs.map((log, index) => (
                    <p
                      key={log}
                      className="terminal-log font-mono text-xs text-[#c8d8d2]"
                      style={{ animationDelay: `${index * 0.4}s` }}
                    >
                      {log}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-6 py-14 md:grid-cols-3 lg:px-10">
        {productStats.map((stat) => (
          <div
            key={stat.label}
            className="border border-[#d8d0bf] bg-white/55 p-6 transition duration-300 hover:-translate-y-1 hover:border-[#245e4f]/50 hover:bg-white"
          >
            <p className="text-3xl font-semibold text-[#245e4f]">{stat.value}</p>
            <p className="mt-2 text-sm leading-6 text-[#5b665f]">{stat.label}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {landingSections.map((section) => (
            <article
              key={section.title}
              className="group border border-[#d8d0bf] bg-[#fffaf0] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#cf5b37]/50"
            >
              <section.icon
                className="mb-8 text-[#cf5b37] transition group-hover:scale-110"
                size={28}
              />
              <h2 className="text-2xl font-semibold text-[#17211d]">
                {section.title}
              </h2>
              <p className="mt-4 text-base leading-7 text-[#5b665f]">
                {section.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="open-source"
        className="border-y border-[#d8d0bf] bg-[#245e4f] px-6 py-20 text-white lg:px-10"
      >
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#c8d8d2]">
              Open Source Demo
            </p>
            <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight md:text-5xl">
              Codigo publico para revisar, clonar y ejecutar.
            </h2>
          </div>
          <Link
            href="/studio"
            className="inline-flex h-12 items-center justify-center gap-2 bg-[#f6f3ec] px-5 text-sm font-semibold text-[#17211d] transition hover:bg-white"
          >
            Probar herramienta
            <Code2 size={18} />
          </Link>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-[#5b665f] md:flex-row md:items-center md:justify-between lg:px-10">
        <span>QA - DEV Automation Studio</span>
        <span>Construido por Jesus Venialgo como laboratorio QA + Dev.</span>
      </footer>
    </main>
  );
}
