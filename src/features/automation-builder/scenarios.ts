import type { AutomationScenario } from "./types";

export const automationScenarios: AutomationScenario[] = [
  {
    id: "login",
    name: "Login flow",
    description: "Valida que un usuario pueda ingresar y ver el dashboard.",
    steps: [
      { id: "login-1", action: "goto", target: "/login" },
      {
        id: "login-2",
        action: "type",
        target: "Email",
        value: "demo@example.com",
      },
      {
        id: "login-3",
        action: "type",
        target: "Password",
        value: "secure-password",
      },
      { id: "login-4", action: "click", target: "Ingresar" },
      { id: "login-5", action: "expect", target: "Dashboard" },
    ],
  },
  {
    id: "contact",
    name: "Contact form",
    description: "Valida un envio de formulario y su mensaje de confirmacion.",
    steps: [
      { id: "contact-1", action: "goto", target: "/contacto" },
      {
        id: "contact-2",
        action: "type",
        target: "Nombre",
        value: "Jesus Venialgo",
      },
      {
        id: "contact-3",
        action: "type",
        target: "Mensaje",
        value: "Quiero conocer mas sobre el proyecto.",
      },
      { id: "contact-4", action: "click", target: "Enviar" },
      { id: "contact-5", action: "expect", target: "Mensaje enviado" },
    ],
  },
];

export function getScenarioById(id: AutomationScenario["id"]) {
  return automationScenarios.find((scenario) => scenario.id === id) ?? automationScenarios[0];
}
