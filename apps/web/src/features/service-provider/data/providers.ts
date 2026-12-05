
import type { Provider } from "../types";

export const demoProvider: Provider = {
  id: "provider-001",
  name: "Demo Support Organization",
  category: "NGO",
  location: "Addis Ababa",
  description:
    "A fictional organization used to demonstrate the ISHEEF service provider dashboard.",
  email: "provider@isheef.org",
  phone: "Demo contact only",
  status: "Active",
  services: [
    "Survivor Support",
    "Referral Coordination",
    "Community Awareness",
  ],
};

export const providerCategories = [
  "Police & Protection",
  "Healthcare",
  "Legal Aid",
  "NGO",
  "Psychosocial Support",
  "Emergency Shelter",
] as const;
