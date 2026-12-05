export type AbuseType =
  | "physical"
  | "emotional"
  | "sexual"
  | "economic"
  | "digital"
  | "verbal"
  | "coercive-control"
  | "harassment"
  | "child-abuse"
  | "neglect"
  | "other"
  | "unsure";

export type SupportNeed =
  | "immediate-safety"
  | "medical"
  | "emotional"
  | "counselling"
  | "legal"
  | "shelter"
  | "child-protection"
  | "digital-safety"
  | "reporting-guidance"
  | "general-guidance";

export type SupportUrgency =
  | "immediate"
  | "urgent"
  | "not-urgent"
  | "unsure";

export type ContactPreference =
  | "phone"
  | "in-person"
  | "message"
  | "anonymous";

export type SupportRequest = {
  id: string;
  abuseTypes: AbuseType[];
  supportNeeds: SupportNeed[];
  urgency: SupportUrgency;
  contactPreference: ContactPreference;
  description?: string;
  isAnonymous: boolean;
  status: "submitted" | "reviewing" | "connected" | "closed";
  createdAt: string;
};

export type SupportOption = {
  id: string;
  title: string;
  description: string;
  category: SupportNeed;
  icon: string;
  steps: string[];
};

export type ReferralActivity = {
  id: string;
  title: string;
  description: string;
  points: number;
  type: "awareness" | "education" | "community";
};

export type ReferralReward = {
  id: string;
  title: string;
  pointsRequired: number;
  description: string;
  rewardType: "certificate" | "recognition" | "learning";
};