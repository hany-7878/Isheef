
import type {
  Appointment,
  CaseRecord,
  Referral,
} from "../types";

export const initialReferrals: Referral[] = [
  {
    id: "REF-2026-001",
    category: "Healthcare",
    service: "Medical consultation",
    location: "Addis Ababa",
    priority: "Urgent",
    status: "Pending",
    receivedAt: "2026-12-05",
    consentConfirmed: true,
    summary: "A fictional request for medical support.",
  },
  {
    id: "REF-2026-002",
    category: "Legal Aid",
    service: "Legal information and guidance",
    location: "Oromia",
    priority: "High",
    status: "Pending",
    receivedAt: "2026-12-05",
    consentConfirmed: true,
    summary: "A fictional request for legal guidance.",
  },
  {
    id: "REF-2026-003",
    category: "Psychosocial Support",
    service: "Psychosocial support",
    location: "Addis Ababa",
    priority: "Normal",
    status: "Accepted",
    receivedAt: "2026-12-04",
    consentConfirmed: true,
    summary: "A fictional request for psychosocial support.",
  },
  {
    id: "REF-2026-004",
    category: "Emergency Shelter",
    service: "Shelter information",
    location: "Oromia",
    priority: "High",
    status: "In Progress",
    receivedAt: "2026-12-03",
    consentConfirmed: true,
    summary: "A fictional request for shelter information.",
  },
];

export const initialCases: CaseRecord[] = [
  {
    id: "CASE-001",
    referralId: "REF-2026-003",
    service: "Psychosocial support",
    status: "In Progress",
    priority: "Normal",
    assignedTo: "Demo Staff A",
    updatedAt: "2026-12-05",
  },
  {
    id: "CASE-002",
    referralId: "REF-2026-004",
    service: "Shelter information",
    status: "Open",
    priority: "High",
    assignedTo: "Unassigned",
    updatedAt: "2026-12-04",
  },
  {
    id: "CASE-003",
    referralId: "REF-2026-005",
    service: "Legal information",
    status: "Closed",
    priority: "Normal",
    assignedTo: "Demo Staff B",
    updatedAt: "2026-12-02",
  },
];

export const initialAppointments: Appointment[] = [
  {
    id: "APT-001",
    caseId: "CASE-001",
    service: "Psychosocial support",
    date: "2026-12-06",
    time: "10:00 AM",
    status: "Scheduled",
  },
  {
    id: "APT-002",
    caseId: "CASE-002",
    service: "Shelter consultation",
    date: "2026-12-07",
    time: "02:00 PM",
    status: "Scheduled",
  },
  {
    id: "APT-003",
    caseId: "CASE-003",
    service: "Legal guidance",
    date: "2026-12-04",
    time: "09:00 AM",
    status: "Completed",
  },
];
