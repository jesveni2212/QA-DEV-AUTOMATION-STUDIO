import { Bot, Braces, Workflow } from "lucide-react";

export const productStats = [
  {
    value: "2 modos",
    label: "API Builder y Automation Builder dentro del mismo studio.",
  },
  {
    value: "0 secretos",
    label: "Sin claves privadas, login ni ejecucion de codigo externo en el MVP.",
  },
  {
    value: "100% publico",
    label: "Pensado para GitHub, entrevistas tecnicas y portfolio profesional.",
  },
];

export const landingSections = [
  {
    title: "API Builder",
    description:
      "Configura metodos, rutas y respuestas JSON para generar ejemplos fetch, curl y route handlers de Next.js.",
    icon: Braces,
  },
  {
    title: "Automation Builder",
    description:
      "Crea flujos visuales de login o formularios y convierte esos pasos en tests Playwright legibles.",
    icon: Bot,
  },
  {
    title: "Workflow tecnico",
    description:
      "Muestra como conecto QA, desarrollo frontend, validaciones y documentacion en un producto demostrable.",
    icon: Workflow,
  },
];

export const workflowSteps = [
  {
    label: "Configure",
    detail: "Defini metodo, ruta, payload o pasos de prueba.",
  },
  {
    label: "Validate",
    detail: "Revisa errores visibles antes de generar codigo.",
  },
  {
    label: "Generate",
    detail: "Exporta snippets listos para README, pruebas o entrevistas.",
  },
];

export const terminalLogs = [
  "[api] route /api/products validated",
  "[qa] login scenario selected",
  "[codegen] playwright test generated",
  "[studio] safe sandbox ready",
];
