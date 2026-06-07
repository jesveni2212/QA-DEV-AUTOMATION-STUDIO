export type AutomationAction = "goto" | "click" | "type" | "expect";

export type AutomationStep = {
  id: string;
  action: AutomationAction;
  target: string;
  value?: string;
};

export type AutomationScenario = {
  id: "login" | "contact";
  name: string;
  description: string;
  steps: AutomationStep[];
};
