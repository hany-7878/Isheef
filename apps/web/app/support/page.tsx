import SupportHero from "@/features/support/components/SupportHero";
import SupportOptions from "@/features/support/components/SupportOptions";
import SupportRequestForm from "@/features/support/components/SupportRequestForm";
import ReferralRewards from "@/features/support/components/ReferralRewards";

export default function SupportPage() {
  return (
    <main>
      <SupportHero />

      <SupportOptions />

      <section
        id="request-support"
        className="bg-white px-5 py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-[#be185d]">
              Your voice matters
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-[#2c1322]">
              Start with what you feel comfortable sharing.
            </h2>

            <p className="mt-5 leading-7 text-[#6e475b]">
              You do not need to know exactly what to call your
              experience. You do not need to make a formal report to
              explore support options.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#fce7f3] font-bold text-[#9d174d]">
                  1
                </span>
                <div>
                  <h3 className="font-bold text-[#2c1322]">
                    Choose your experience
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#6e475b]">
                    Select one or more categories.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#fce7f3] font-bold text-[#9d174d]">
                  2
                </span>
                <div>
                  <h3 className="font-bold text-[#2c1322]">
                    Choose the help you need
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#6e475b]">
                    Medical, emotional, legal, safety, or other guidance.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#fce7f3] font-bold text-[#9d174d]">
                  3
                </span>
                <div>
                  <h3 className="font-bold text-[#2c1322]">
                    Explore your next step
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#6e475b]">
                    Understand possible support pathways at your own pace.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <SupportRequestForm />
        </div>
      </section>

      <ReferralRewards />
    </main>
  );
}