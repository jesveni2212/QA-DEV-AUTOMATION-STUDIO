"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Activity,
  ArrowLeft,
  Bot,
  Braces,
  CheckCircle2,
  Copy,
  Play,
  Terminal,
  XCircle,
} from "lucide-react";

import { copyToClipboard } from "@/lib/clipboard";
import { generatePlaywrightTest } from "@/features/automation-builder/playwright-generator";
import {
  automationScenarios,
  getScenarioById,
} from "@/features/automation-builder/scenarios";
import type { AutomationScenario } from "@/features/automation-builder/types";

import { generateApiCode } from "./code-generators";
import type { ApiBuilderState, CodeTarget, HttpMethod } from "./types";
import { normalizeRoute, validateJson } from "./validation";

type BuilderMode = "api" | "automation";

type SimulationStatus = "idle" | "running" | "passed" | "failed";

type RequestHistoryItem = {
  id: string;
  method: HttpMethod;
  route: string;
  status: number;
  responseTime: number;
};

const codeTargets: Array<{ value: CodeTarget; label: string }> = [
  { value: "fetch", label: "fetch" },
  { value: "curl", label: "curl" },
  { value: "next", label: "Next route" },
];

const initialState: ApiBuilderState = {
  method: "GET",
  route: "/api/products",
  responseBody: `{
  "status": "ok",
  "source": "qa-dev-studio",
  "items": [
    { "id": 1, "name": "Keyboard" },
    { "id": 2, "name": "Monitor" }
  ]
}`,
  codeTarget: "fetch",
};

export function StudioWorkspace() {
  const [mode, setMode] = useState<BuilderMode>("api");
  const [builder, setBuilder] = useState<ApiBuilderState>(initialState);
  const [scenarioId, setScenarioId] =
    useState<AutomationScenario["id"]>("login");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">(
    "idle",
  );
  const [simulationStatus, setSimulationStatus] =
    useState<SimulationStatus>("idle");
  const [activeStepIndex, setActiveStepIndex] = useState<number | null>(null);
  const [requestHistory, setRequestHistory] = useState<RequestHistoryItem[]>([]);

  const validation = useMemo(
    () => validateJson(builder.responseBody),
    [builder.responseBody],
  );

  const generatedCode = useMemo(() => {
    if (mode === "automation") {
      return generatePlaywrightTest(getScenarioById(scenarioId));
    }

    if (!validation.valid) {
      return "// Fix the JSON response before generating code.";
    }

    return generateApiCode({
      ...builder,
      formattedJson: validation.formatted,
    });
  }, [builder, mode, scenarioId, validation]);

  const selectedScenario = getScenarioById(scenarioId);

  const consoleLines = [
    mode === "api"
      ? validation.valid
        ? "schema: response JSON parsed"
        : `schema: ${validation.message}`
      : `scenario: ${selectedScenario.name} selected`,
    mode === "api"
      ? `route: ${builder.method} ${normalizeRoute(builder.route)} ready`
      : `steps: ${selectedScenario.steps.length} actions mapped`,
    mode === "api"
      ? `target: ${builder.codeTarget} snippet selected`
      : "target: Playwright test selected",
    mode === "api" && !validation.valid
      ? "codegen: waiting for valid JSON"
      : "codegen: output refreshed",
    simulationStatus === "running"
      ? "simulator: running"
      : simulationStatus === "passed"
        ? "simulator: passed"
        : simulationStatus === "failed"
          ? "simulator: failed"
          : "simulator: idle",
  ];

  async function handleCopy() {
    try {
      await copyToClipboard(generatedCode);
      setCopyStatus("copied");
      window.setTimeout(() => setCopyStatus("idle"), 1800);
    } catch {
      setCopyStatus("error");
    }
  }

  function updateBuilder(patch: Partial<ApiBuilderState>) {
    setBuilder((current) => ({ ...current, ...patch }));
  }

  function runMockRequest() {
    if (!validation.valid) {
      setSimulationStatus("failed");
      return;
    }

    setSimulationStatus("running");

    window.setTimeout(() => {
      const responseTime = 60 + Math.floor(Math.random() * 160);

      setRequestHistory((current) => [
        {
          id: crypto.randomUUID(),
          method: builder.method,
          route: normalizeRoute(builder.route),
          status: 200,
          responseTime,
        },
        ...current.slice(0, 4),
      ]);
      setSimulationStatus("passed");
    }, 750);
  }

  function runAutomationSimulation() {
    setSimulationStatus("running");
    setActiveStepIndex(0);

    selectedScenario.steps.forEach((_, index) => {
      window.setTimeout(() => {
        setActiveStepIndex(index);
      }, index * 520);
    });

    window.setTimeout(
      () => {
        setSimulationStatus("passed");
      },
      selectedScenario.steps.length * 520 + 250,
    );
  }

  return (
    <main className="min-h-screen bg-[#121a16] text-[#f6f3ec]">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#121a16]/90 px-6 py-5 backdrop-blur lg:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#c8d8d2] transition hover:text-white"
          >
            <ArrowLeft size={17} />
            Volver
          </Link>
          <div className="hidden items-center gap-2 text-sm text-[#9bb8ad] sm:flex">
            <span className="h-2 w-2 animate-pulse bg-[#7bd88f]" />
            sandbox activo
          </div>
        </div>
      </header>

      <section className="tech-grid-dark mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#9bb8ad]">
              QA - DEV Automation Studio
            </p>
            <h1 className="mt-3 text-4xl font-semibold md:text-5xl">
              Workspace interactivo
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#c8d8d2]">
              API Builder ya genera snippets reales desde la configuracion. El
              constructor de automatizaciones queda preparado para la siguiente
              fase.
            </p>
          </div>
          <div className="flex border border-white/10 bg-white/[0.04] p-1">
            <button
              type="button"
              onClick={() => setMode("api")}
              className={`inline-flex h-10 items-center gap-2 px-4 text-sm font-semibold transition ${
                mode === "api"
                  ? "bg-[#cf5b37] text-white"
                  : "text-[#c8d8d2] hover:text-white"
              }`}
            >
              <Braces size={16} />
              API Builder
            </button>
            <button
              type="button"
              onClick={() => setMode("automation")}
              className={`inline-flex h-10 items-center gap-2 px-4 text-sm font-semibold transition ${
                mode === "automation"
                  ? "bg-[#cf5b37] text-white"
                  : "text-[#c8d8d2] hover:text-white"
              }`}
            >
              <Bot size={16} />
              Automation
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[0.78fr_1.22fr]">
          <aside className="space-y-5">
            {mode === "api" ? (
              <section className="border border-white/10 bg-white/[0.04] p-5">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-semibold">Builder Controls</h2>
                <Activity size={19} className="text-[#cf5b37]" />
              </div>
              <div className="space-y-4">
                <fieldset>
                  <legend className="mb-2 block text-sm text-[#9bb8ad]">
                    Metodo
                  </legend>
                  <div className="grid grid-cols-2 border border-white/10">
                    {(["GET", "POST"] as HttpMethod[]).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => updateBuilder({ method })}
                        className={`px-4 py-3 text-left text-sm font-semibold transition ${
                          builder.method === method
                            ? "bg-[#245e4f] text-white"
                            : "text-[#9bb8ad] hover:text-white"
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <label className="block">
                  <span className="mb-2 block text-sm text-[#9bb8ad]">Ruta</span>
                  <input
                    value={builder.route}
                    onChange={(event) =>
                      updateBuilder({ route: event.target.value })
                    }
                    className="w-full border border-white/10 bg-[#0c120f] px-4 py-3 font-mono text-sm text-white outline-none transition focus:border-[#cf5b37]"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm text-[#9bb8ad]">
                    Respuesta JSON
                  </span>
                  <textarea
                    value={builder.responseBody}
                    onChange={(event) =>
                      updateBuilder({ responseBody: event.target.value })
                    }
                    rows={12}
                    spellCheck={false}
                    className="w-full resize-y border border-white/10 bg-[#0c120f] px-4 py-3 font-mono text-sm leading-6 text-white outline-none transition focus:border-[#cf5b37]"
                  />
                </label>

                <div
                  className={`border p-4 ${
                    validation.valid
                      ? "border-[#7bd88f]/30 bg-[#7bd88f]/10"
                      : "border-[#cf5b37]/40 bg-[#cf5b37]/10"
                  }`}
                >
                  <div
                    className={`flex items-center gap-2 text-sm font-semibold ${
                      validation.valid ? "text-[#baf5c5]" : "text-[#ffc4b5]"
                    }`}
                  >
                    {validation.valid ? (
                      <CheckCircle2 size={17} />
                    ) : (
                      <XCircle size={17} />
                    )}
                    {validation.valid ? "Validated" : "Invalid JSON"}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[#c8d8d2]">
                    {validation.valid
                      ? "La respuesta esta lista para generar snippets."
                      : validation.message}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={runMockRequest}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 bg-[#cf5b37] px-4 text-sm font-semibold text-white transition hover:bg-[#b84d2f]"
                >
                  <Play size={16} />
                  Run Mock Request
                </button>
              </div>
              </section>
            ) : (
              <section className="border border-white/10 bg-white/[0.04] p-5">
                <div className="mb-5 flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Automation Controls</h2>
                  <Activity size={19} className="text-[#cf5b37]" />
                </div>
                <div className="space-y-4">
                  <fieldset>
                    <legend className="mb-2 block text-sm text-[#9bb8ad]">
                      Escenario
                    </legend>
                    <div className="grid gap-2">
                      {automationScenarios.map((scenario) => (
                        <button
                          key={scenario.id}
                          type="button"
                          onClick={() => setScenarioId(scenario.id)}
                          className={`border px-4 py-3 text-left transition ${
                            scenarioId === scenario.id
                              ? "border-[#cf5b37] bg-[#cf5b37]/15"
                              : "border-white/10 bg-[#0c120f] hover:border-white/25"
                          }`}
                        >
                          <span className="block text-sm font-semibold text-white">
                            {scenario.name}
                          </span>
                          <span className="mt-1 block text-sm leading-5 text-[#9bb8ad]">
                            {scenario.description}
                          </span>
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <div className="border border-[#7bd88f]/30 bg-[#7bd88f]/10 p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#baf5c5]">
                      <CheckCircle2 size={17} />
                      Scenario mapped
                    </div>
                    <p className="mt-2 text-sm leading-6 text-[#c8d8d2]">
                      Los pasos se convierten en un test Playwright seguro.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={runAutomationSimulation}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 bg-[#cf5b37] px-4 text-sm font-semibold text-white transition hover:bg-[#b84d2f]"
                  >
                    <Play size={16} />
                    Run Simulation
                  </button>
                </div>
              </section>
            )}

            <section className="border border-white/10 bg-white/[0.04] p-5">
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#f6f3ec]">
                <Play size={16} className="text-[#cf5b37]" />
                {mode === "api" ? "Automation Preview" : "Automation Timeline"}
              </div>
              <div className="space-y-3">
                {selectedScenario.steps.map((step, index) => (
                  <div
                    key={step.id}
                    className={`flex items-center gap-3 border border-transparent p-2 transition ${
                      mode === "automation" && activeStepIndex === index
                        ? "border-[#7bd88f]/40 bg-[#7bd88f]/10"
                        : ""
                    }`}
                  >
                    <span
                      className={`flex size-7 items-center justify-center text-sm font-semibold text-white ${
                        mode === "automation" && activeStepIndex === index
                          ? "bg-[#7bd88f] text-[#121a16]"
                          : "bg-[#cf5b37]"
                      }`}
                    >
                      {index + 1}
                    </span>
                    <span className="text-sm text-[#dfe7e2]">
                      {step.action}{" "}
                      <span className="text-[#9bb8ad]">{step.target}</span>
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </aside>

          <section className="grid gap-5">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <article className="relative overflow-hidden border border-white/10 bg-[#0c120f] p-5">
                <div className="scanner-line absolute left-0 top-0 h-px w-full bg-[#cf5b37]" />
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Response Preview</h2>
                  <span className="bg-[#245e4f] px-3 py-1 text-xs text-white">
                    {mode === "api" ? builder.method : "flow"}
                  </span>
                </div>
                {mode === "api" ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-2">
                      <div className="border border-white/10 bg-white/[0.04] p-3">
                        <p className="text-xs text-[#9bb8ad]">Status</p>
                        <p className="mt-1 text-lg font-semibold text-[#7bd88f]">
                          {simulationStatus === "failed" ? "400" : "200"}
                        </p>
                      </div>
                      <div className="border border-white/10 bg-white/[0.04] p-3">
                        <p className="text-xs text-[#9bb8ad]">Mode</p>
                        <p className="mt-1 text-lg font-semibold">
                          {builder.method}
                        </p>
                      </div>
                      <div className="border border-white/10 bg-white/[0.04] p-3">
                        <p className="text-xs text-[#9bb8ad]">State</p>
                        <p className="mt-1 text-lg font-semibold capitalize">
                          {simulationStatus}
                        </p>
                      </div>
                    </div>
                    <pre className="min-h-64 overflow-auto font-mono text-sm leading-6 text-[#f6f3ec]">
                      {validation.valid ? validation.formatted : builder.responseBody}
                    </pre>
                  </div>
                ) : (
                  <div className="min-h-64 space-y-3">
                    <ScenarioVisualPreview
                      scenario={selectedScenario}
                      activeStepIndex={activeStepIndex}
                      status={simulationStatus}
                    />
                    {selectedScenario.steps.map((step) => (
                      <div
                        key={step.id}
                        className="border border-white/10 bg-white/[0.04] p-3"
                      >
                        <p className="text-sm font-semibold text-white">
                          {step.action.toUpperCase()}
                        </p>
                        <p className="mt-1 text-sm text-[#9bb8ad]">
                          target: {step.target}
                        </p>
                        {step.value ? (
                          <p className="mt-1 text-sm text-[#9bb8ad]">
                            value: {step.value}
                          </p>
                        ) : null}
                      </div>
                    ))}
                  </div>
                )}
              </article>

              <article className="border border-white/10 bg-[#0c120f] p-5">
                <div className="mb-4 flex items-center gap-2">
                  <Terminal size={18} className="text-[#cf5b37]" />
                  <h2 className="text-xl font-semibold">Console</h2>
                </div>
                <div className="space-y-3">
                  {consoleLines.map((line, index) => (
                    <p
                      key={`${line}-${index}`}
                      className="terminal-log font-mono text-sm text-[#c8d8d2]"
                      style={{ animationDelay: `${index * 0.28}s` }}
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </article>
            </div>

            <section className="border border-white/10 bg-[#0c120f] p-5">
              <div className="mb-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div>
                  <h2 className="text-xl font-semibold">Generated Code</h2>
                  <p className="mt-1 text-sm text-[#9bb8ad]">
                    Selecciona el formato de salida para copiarlo.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {codeTargets.map((target) => (
                    mode === "api" ? (
                      <button
                        key={target.value}
                        type="button"
                        onClick={() => updateBuilder({ codeTarget: target.value })}
                        className={`h-10 px-4 text-sm font-semibold transition ${
                          builder.codeTarget === target.value
                            ? "bg-[#cf5b37] text-white"
                            : "border border-white/10 text-[#c8d8d2] hover:border-white/25 hover:text-white"
                        }`}
                      >
                        {target.label}
                      </button>
                    ) : null
                  ))}
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex h-10 items-center gap-2 border border-white/10 px-4 text-sm text-[#c8d8d2] transition hover:border-white/25 hover:text-white"
                  >
                    <Copy size={16} />
                    {copyStatus === "copied"
                      ? "Copiado"
                      : copyStatus === "error"
                        ? "Error"
                        : "Copiar"}
                  </button>
                </div>
              </div>
              <pre className="overflow-auto border border-white/10 bg-black/20 p-5 font-mono text-sm leading-6 text-[#dfe7e2]">
                {generatedCode}
              </pre>
            </section>

            <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <article className="border border-white/10 bg-[#0c120f] p-5">
                <h2 className="text-xl font-semibold">
                  {mode === "api" ? "Request History" : "Simulation Result"}
                </h2>
                {mode === "api" ? (
                  <div className="mt-4 space-y-3">
                    {requestHistory.length > 0 ? (
                      requestHistory.map((item) => (
                        <div
                          key={item.id}
                          className="grid grid-cols-[auto_1fr_auto] items-center gap-3 border border-white/10 bg-white/[0.04] p-3"
                        >
                          <span className="bg-[#245e4f] px-2 py-1 text-xs font-semibold">
                            {item.method}
                          </span>
                          <span className="font-mono text-sm text-[#dfe7e2]">
                            {item.route}
                          </span>
                          <span className="text-sm text-[#7bd88f]">
                            {item.status} - {item.responseTime}ms
                          </span>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm leading-6 text-[#9bb8ad]">
                        Ejecuta un mock request para ver el historial local.
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="mt-4 border border-white/10 bg-white/[0.04] p-4">
                    <p className="text-sm text-[#9bb8ad]">Resultado</p>
                    <p
                      className={`mt-2 text-3xl font-semibold ${
                        simulationStatus === "passed"
                          ? "text-[#7bd88f]"
                          : simulationStatus === "running"
                            ? "text-[#f6f3ec]"
                            : "text-[#9bb8ad]"
                      }`}
                    >
                      {simulationStatus === "passed"
                        ? "Passed"
                        : simulationStatus === "running"
                          ? "Running"
                          : "Idle"}
                    </p>
                  </div>
                )}
              </article>

              <article className="border border-white/10 bg-[#0c120f] p-5">
                <h2 className="text-xl font-semibold">Safe Sandbox</h2>
                <p className="mt-4 text-sm leading-6 text-[#c8d8d2]">
                  La simulacion corre solo en el navegador. No ejecuta codigo
                  externo, no llama APIs reales y no automatiza sitios de
                  terceros.
                </p>
              </article>
            </section>
          </section>
        </div>
      </section>
    </main>
  );
}

function ScenarioVisualPreview({
  scenario,
  activeStepIndex,
  status,
}: {
  scenario: AutomationScenario;
  activeStepIndex: number | null;
  status: SimulationStatus;
}) {
  const activeStep = activeStepIndex === null ? null : scenario.steps[activeStepIndex];
  const isLogin = scenario.id === "login";
  const isRunning = status === "running";
  const isPassed = status === "passed";

  return (
    <div
      className={`mb-4 border border-white/10 bg-[#f6f3ec] p-4 text-[#17211d] shadow-2xl transition ${
        isRunning ? "scale-[1.01] border-[#7bd88f]/50" : ""
      }`}
    >
      <div className="mb-4 flex items-center justify-between border-b border-[#d8d0bf] pb-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#cf5b37]">
            Visual simulation
          </p>
          <h3 className="mt-1 text-lg font-semibold">
            {isLogin ? "Login modal" : "Contact modal"}
          </h3>
        </div>
        <span
          className={`px-3 py-1 text-xs font-semibold ${
            isPassed
              ? "bg-[#245e4f] text-white"
              : isRunning
                ? "bg-[#cf5b37] text-white"
                : "bg-[#d8d0bf] text-[#17211d]"
          }`}
        >
          {isPassed ? "Passed" : isRunning ? "Running" : "Idle"}
        </span>
      </div>

      <div className="mx-auto max-w-sm border border-[#d8d0bf] bg-white p-5">
        <h4 className="text-xl font-semibold">
          {isLogin ? "Ingresar al panel" : "Enviar consulta"}
        </h4>
        <p className="mt-1 text-sm text-[#5b665f]">
          {isLogin
            ? "Simulacion visual de autenticacion."
            : "Simulacion visual de formulario."}
        </p>

        <div className="mt-5 space-y-3">
          {isLogin ? (
            <>
              <FakeField
                label="Email"
                value="demo@example.com"
                active={activeStep?.target === "Email"}
              />
              <FakeField
                label="Password"
                value="secure-password"
                active={activeStep?.target === "Password"}
                masked
              />
              <FakeButton
                label="Ingresar"
                active={activeStep?.target === "Ingresar"}
              />
              <FakeResult
                label="Dashboard"
                active={activeStep?.target === "Dashboard"}
                passed={isPassed}
              />
            </>
          ) : (
            <>
              <FakeField
                label="Nombre"
                value="Jesus Venialgo"
                active={activeStep?.target === "Nombre"}
              />
              <FakeField
                label="Mensaje"
                value="Quiero conocer mas sobre el proyecto."
                active={activeStep?.target === "Mensaje"}
              />
              <FakeButton
                label="Enviar"
                active={activeStep?.target === "Enviar"}
              />
              <FakeResult
                label="Mensaje enviado"
                active={activeStep?.target === "Mensaje enviado"}
                passed={isPassed}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function FakeField({
  label,
  value,
  active,
  masked = false,
}: {
  label: string;
  value: string;
  active: boolean;
  masked?: boolean;
}) {
  return (
    <div
      className={`border p-3 transition ${
        active ? "border-[#cf5b37] bg-[#fff4ef]" : "border-[#d8d0bf]"
      }`}
    >
      <p className="text-xs font-semibold text-[#5b665f]">{label}</p>
      <p className="mt-1 font-mono text-sm">
        {masked ? "*".repeat(Math.min(value.length, 12)) : value}
      </p>
    </div>
  );
}

function FakeButton({ label, active }: { label: string; active: boolean }) {
  return (
    <div
      className={`flex h-11 items-center justify-center text-sm font-semibold transition ${
        active ? "bg-[#cf5b37] text-white" : "bg-[#17211d] text-white"
      }`}
    >
      {label}
    </div>
  );
}

function FakeResult({
  label,
  active,
  passed,
}: {
  label: string;
  active: boolean;
  passed: boolean;
}) {
  return (
    <div
      className={`border p-3 text-sm transition ${
        active || passed
          ? "border-[#245e4f] bg-[#e8f4ef] text-[#245e4f]"
          : "border-[#d8d0bf] text-[#5b665f]"
      }`}
    >
      {passed ? "Visible: " : "Expected: "}
      {label}
    </div>
  );
}
