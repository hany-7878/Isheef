import {
  Award,
  BookOpen,
  Gift,
  Users,
  ShieldCheck,
} from "lucide-react";

import {
  referralActivities,
  referralRewards,
} from "../data/rewards";

const activityIcons = {
  education: BookOpen,
  awareness: Users,
  community: Gift,
};

export default function ReferralRewards() {
  return (
    <section className="bg-[#2c1322] px-5 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-pink-500/20 text-pink-300">
            <Gift size={25} />
          </div>

          <p className="text-sm font-bold uppercase tracking-widest text-pink-300">
            Community participation
          </p>

          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Share knowledge. Create awareness. Earn recognition.
          </h2>

          <p className="mt-4 leading-7 text-white/70">
            ISHEEF encourages people to help others understand safety,
            recognize harmful behaviour, and discover available support.
            Positive community contributions can earn points and recognition.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {referralActivities.map((activity) => {
            const Icon = activityIcons[activity.type];

            return (
              <div
                key={activity.id}
                className="rounded-2xl border border-white/10 bg-white/[0.06] p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-500/20 text-pink-300">
                    <Icon size={23} />
                  </div>

                  <span className="rounded-full bg-pink-500/15 px-3 py-1 text-sm font-bold text-pink-200">
                    +{activity.points} points
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold">
                  {activity.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-white/65">
                  {activity.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12">
          <div className="mb-6 flex items-center gap-3">
            <Award className="text-pink-300" size={25} />
            <h3 className="text-xl font-bold">Recognition and rewards</h3>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {referralRewards.map((reward) => (
              <div
                key={reward.id}
                className="rounded-2xl border border-white/10 bg-white/[0.06] p-6"
              >
                <p className="text-sm font-semibold text-pink-300">
                  {reward.pointsRequired} points
                </p>

                <h4 className="mt-3 text-lg font-bold">
                  {reward.title}
                </h4>

                <p className="mt-2 text-sm leading-6 text-white/65">
                  {reward.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex gap-4 rounded-2xl border border-pink-300/20 bg-pink-500/10 p-5">
          <ShieldCheck
            size={25}
            className="mt-1 shrink-0 text-pink-300"
          />

          <div>
            <h4 className="font-bold text-pink-100">
              Our most important rule: protect survivors.
            </h4>

            <p className="mt-2 text-sm leading-6 text-white/70">
              Points are earned through education and awareness activities,
              never for making reports, disclosing someone's experience,
              or referring a survivor without their consent. Participation
              must always respect privacy and safety.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}