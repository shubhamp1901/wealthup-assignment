import Image from "next/image";
import wealthupLogo from "@/public/wealthup.svg";
import verfiedBadge from "@/public/Vector.svg";
import ArcMeter from "../components/ui/GuageMeter";
import ScoreBreakDown from "@/components/ui/scoreBreakDown";
import CardInfo from "@/components/ui/cardInfo";
import PersonalizedCard from "../components/ui/PersonalizedCard";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-sky-50">
      <main className="flex min-h-screen w-full flex-col items-center justify-between py-6 px-4 sm:py-10 sm:px-6 md:py-16 md:px-10 lg:py-32 lg:px-16">
        <div className="flex flex-col w-full max-w-7xl mx-auto">
          <div className="w-full flex justify-center items-center mb-6 sm:mb-10">
            <Image
              src={wealthupLogo}
              width={120}
              height={120}
              alt="wealthup logo"
              className="w-20 h-20 sm:w-24 sm:h-24 md:w-[120px] md:h-[120px]"
            />
          </div>
          <div className="w-full flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-start mb-6 sm:mb-8">
            <div className="font-normal order-2 sm:order-1">
              <p className="text-xl sm:text-2xl md:text-[28px] text-[#294F7c]">
                Good morning, <span className="font-bold">Ankit!</span>
              </p>
              <p className="text-base sm:text-lg md:text-[22px] text-[#294F7c]">
                At <span className="font-bold">28,</span> your income is strong,
                but your wealth efficiency is lagging.
              </p>
            </div>
            <div className="bg-green-200 rounded-full px-4 py-2 flex items-center justify-center gap-2 self-start order-1 sm:order-2">
              <Image
                src={verfiedBadge}
                width={15}
                height={15}
                alt="verified badge"
              />
              <p className="text-sm sm:text-base">Verified Analysis</p>
            </div>
          </div>
          <div className="rounded-2xl sm:rounded-3xl w-full flex flex-col lg:flex-row justify-between mb-6 sm:mb-10 shadow-lg bg-white overflow-hidden">
            <div className="w-full lg:w-2/5 shrink-0 flex justify-center min-h-[280px] sm:min-h-[320px]">
              <ArcMeter />
            </div>
            <div className="h-full w-full lg:w-3/5 p-4 sm:p-5">
              <p className="text-lg sm:text-[20px] text-[#294F7c]">
                Financial independence age
              </p>
              <div className="w-full md:w-2/3 flex flex-col sm:flex-row gap-4 sm:gap-0 sm:items-center mt-2 relative">
                <CardInfo
                  title="Current Trajectory"
                  value={65}
                  text="Based on current savings you have"
                  first={true}
                />
                <div
                  className="flex sm:hidden z-10 items-center justify-center self-center"
                  style={{ marginBottom: "18px" }}
                >
                  <span className="inline-flex items-center gap-1.5 text-white font-semibold text-xs px-4 py-2 rounded-full bg-linear-to-r from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/30">
                    <span aria-hidden>✨</span>
                    27 years sooner!
                  </span>
                </div>
                <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 z-10 items-stretch overflow-hidden rounded-l-full shadow-md shadow-emerald-500/20">
                  <span className="inline-flex items-center gap-0.5 text-white font-semibold text-[11px] leading-tight py-1 pl-2.5 pr-1.5 bg-linear-to-r from-emerald-500 to-green-600 whitespace-nowrap">
                    <span aria-hidden>✨</span>
                    27 years sooner!
                  </span>
                  <span
                    className="w-0 border-y-[10px] border-y-transparent border-l-[8px] border-l-green-600 shrink-0"
                    aria-hidden
                  />
                </div>
                <CardInfo
                  title="Your Potential"
                  value={38}
                  text="By following our personalized roadmap"
                  first={false}
                />
              </div>
              <div>
                <p className="text-lg sm:text-[20px] text-[#294F7C] mb-2 mt-4 sm:mt-6">
                  Your score breakdown
                </p>
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 gap-x-4 sm:gap-x-6">
                  {[
                    { text: "Emergency Funds", precentage: 0 },
                    { text: "Liquidity", precentage: 11 },
                    { text: "Investments", precentage: 20 },
                    { text: "Health Insurance", precentage: 20 },
                    { text: "Life Insurance", precentage: 7 },
                    { text: "Savings", precentage: 16 },
                  ].map((item) => {
                    return (
                      <ScoreBreakDown
                        key={item.text}
                        text={item.text}
                        percentage={item.precentage}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-lg w-full bg-white shadow-2xl p-4 sm:p-6">
            <p className="my-4 sm:my-5 text-lg sm:text-xl md:text-[24px] text-[#294F7c]">
              Your personalized roadmap to{" "}
              <span className="font-bold text-lg sm:text-xl md:text-[24px] mr-1">70+ WealthUp</span>
              score
            </p>
            <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mt-4 sm:mt-6">
              {[
                {
                  stepNumber: 1,
                  title: "Build your safety net (Emergency fund)",
                  desc: "Ankit, avoid a potential 2-year setback. Build your emergency fund to be risk-free within the next 6 months.",
                  first: true,
                  btnText: "Start Investing Today",
                  btnValue: 20,
                },
                {
                  stepNumber: 2,
                  title: "Optimize investments",
                  desc: "Invest regularly to build long-term wealth. Explore diversified mutual funds and asset allocation strategies tailored to your risk profile.",
                  first: false,
                  btnText: "Begin Investing",
                  btnValue: 12,
                },
                {
                  stepNumber: 3,
                  title: "Maximize growth",
                  desc: "Accelerate your financial future by reviewing advanced growth options, retirement planning, and tax-efficient investment vehicles.",
                  first: false,
                  btnText: "Analyse your Mutual Funds",
                  btnValue: 8,
                },
              ].map((item, index) => {
                return (
                  <PersonalizedCard
                    key={index}
                    stepNumber={item.stepNumber}
                    title={item.title}
                    desc={item.desc}
                    first={item.first}
                    btnText={item.btnText}
                    btnValue={item.btnValue}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
