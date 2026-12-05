
export type ProviderCategory =
  | "Police & Protection"
  | "Healthcare"
  | "Legal Aid"
  | "NGO"
  | "Psychosocial Support"
  | "Emergency Shelter";

export type ReferralStatus =
  | "Pending"
  | "Accepted"
  | "Declined"
  | "In Progress"
  | "Completed";

export type Priority = "Urgent" | "High" | "Normal";

export interface Provider {
  id: string;
  name: string;
  category: ProviderCategory;
  location: string;
  description: string;
  email: string;
  phone: string;
  status: "Active" | "Pending";
  services: string[];
}

export interface Referral {
  id: string;
  category: ProviderCategory;
  service: string;
  location: string;
  priority: Priority;
  status: ReferralStatus;
  receivedAt: string;
  consentConfirmed: boolean;
  summary: string;
}

export interface CaseRecord {
  id: string;
  referralId: string;
  service: string;
  status: "Open" | "In Progress" | "Closed";
  priority: Priority;
  assignedTo: string;
  updatedAt: string;
}

export interface Appointment {
  id: string;
  caseId: string;
  service: string;
  date: string;
  time: string;
  status: "Scheduled" | "Completed" | "Cancelled";
}
