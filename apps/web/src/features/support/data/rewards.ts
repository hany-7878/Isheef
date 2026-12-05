import type {
  ReferralActivity,
  ReferralReward,
} from "@/features/support/types";

export const referralActivities: ReferralActivity[] = [
  {
    id: "share-learning",
    title: "Share Learning Resources",
    description: "Invite someone to explore educational content about safety and healthy relationships.",
    points: 10,
    type: "education",
  },
  {
    id: "community-awareness",
    title: "Promote Community Awareness",
    description: "Help organize or participate in a verified awareness activity.",
    points: 20,
    type: "awareness",
  },
  {
    id: "share-support",
    title: "Share Support Information",
    description: "Help people discover available support options without sharing anyone's private experience.",
    points: 15,
    type: "community",
  },
];

export const referralRewards: ReferralReward[] = [
  {
    id: "starter",
    title: "ISHEEF Awareness Certificate",
    pointsRequired: 50,
    description: "Recognition for participating in awareness activities.",
    rewardType: "certificate",
  },
  {
    id: "advocate",
    title: "Community Awareness Advocate",
    pointsRequired: 100,
    description: "Recognition for sustained community education and outreach.",
    rewardType: "recognition",
  },
  {
    id: "learning",
    title: "Learning Opportunity",
    pointsRequired: 200,
    description: "Access to an eligible learning opportunity or training activity.",
    rewardType: "learning",
  },
];