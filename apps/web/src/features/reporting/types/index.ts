
export type ReportPathway =
  | "self"
  | "someone-else"
  | "child-safety"
  | "disability-related"
  | "unsure";

export type AbuseCategory =
  | "physical"
  | "sexual"
  | "emotional"
  | "psychological"
  | "economic"
  | "verbal"
  | "digital"
  | "harassment"
  | "stalking"
  | "coercive-control"
  | "neglect"
  | "exploitation"
  | "discrimination"
  | "other"
  | "unsure";

export type AffectedPersonAge =
  | "under-13"
  | "13-17"
  | "18-24"
  | "25-59"
  | "60-plus"
  | "unknown";

export type DisabilitySupport =
  | "mobility"
  | "visual"
  | "hearing"
  | "speech"
  | "intellectual"
  | "psychosocial"
  | "neurodevelopmental"
  | "chronic-condition"
  | "multiple"
  | "prefer-not-to-say"
  | "none"
  | "other";

export type CommunicationNeed =
  | "plain-language"
  | "sign-language"
  | "audio"
  | "large-text"
  | "screen-reader"
  | "trusted-assistant"
  | "extra-time"
  | "quiet-environment"
  | "interpreter"
  | "other"
  | "none";

export type ReportingUrgency =
  | "immediate-danger"
  | "urgent"
  | "when-possible"
  | "unsure";

export type ReporterRelationship =
  | "self"
  | "friend"
  | "family"
  | "neighbour"
  | "teacher"
  | "health-worker"
  | "community-member"
  | "other"
  | "prefer-not-to-say";

export type SafeContactMethod =
  | "phone"
  | "text"
  | "email"
  | "in-person"
  | "through-trusted-person"
  | "no-contact";

export type ReportStatus =
  | "received"
  | "safety-review"
  | "support-referral"
  | "follow-up"
  | "closed";

export type ReferralSource =
  | "friend-family"
  | "community"
  | "school"
  | "health-facility"
  | "social-media"
  | "radio-tv"
  | "website"
  | "organization"
  | "other"
  | "prefer-not-to-say";

export type ReportSubmission = {
  id: string;
  pathway: ReportPathway;
  abuseCategories: AbuseCategory[];
  affectedPersonAge: AffectedPersonAge;
  urgency: ReportingUrgency;

  reporterRelationship?: ReporterRelationship;
  disabilitySupport?: DisabilitySupport[];
  communicationNeeds?: CommunicationNeed[];

  supportNeeds: string[];
  safeContactMethod: SafeContactMethod;

  description?: string;
  incidentDate?: string;
  incidentLocation?: string;

  anonymous: boolean;
  consentToReferral: boolean;
  referralSource?: ReferralSource;

  status: ReportStatus;
  createdAt: string;
};

export type ReportingOption = {
  id: ReportPathway;
  title: string;
  description: string;
  guidance: string;
  icon: string;
};

export type ReportingSupportNeed = {
  id: string;
  title: string;
  description: string;
};

export type ReportingAccommodation = {
  id: DisabilitySupport | CommunicationNeed;
  title: string;
  description: string;
};
