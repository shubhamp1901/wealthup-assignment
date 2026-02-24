import Button from "./Button";
import InputNumber from "./InputNumber";
import Image from "next/image";
import hdfc from "@/public/hdfc.svg";
import bandhan from "@/public/bandhan.svg";
import lock from "@/public/lock.svg";
import flash from "@/public/flash.svg";

type Props = {
  stepNumber: number;
  title: string;
  desc: string;
  first: boolean;
  btnText: string;
  btnValue: number;
};

const PersonalizedCard = ({
  stepNumber,
  title,
  desc,
  first,
  btnText,
  btnValue,
}: Props) => {
  return (
    <div className="rounded-xl border border-gray-200 px-3 py-4 sm:px-4 sm:py-5 bg-white flex flex-col gap-y-3 sm:gap-y-4 min-h-[360px] sm:min-h-[400px] relative">
      {!first && (
        <div className="absolute inset-0 bg-gray-200/50 rounded-xl z-10"></div>
      )}
      <div className="flex flex-col gap-y-4">
        <p
          className={`font-semibold text-[12px] ${
            first ? "text-red-400" : "text-black"
          }`}
        >
          Step {stepNumber}: {first && <span>Critical</span>}
        </p>
        <p className="font-semibold text-sm sm:text-[16px] text-[#374E6A]">{title}</p>
        <p className="font-thin text-xs sm:text-[12px] text-[#374E6A]">{desc}</p>
      </div>
      {first ? (
        <div className="flex flex-col gap-y-2">
          <div className="flex flex-wrap items-center w-full gap-x-2 gap-y-1 text-[#374E6A] font-semibold text-sm sm:text-base">
            <p className="shrink-0">I can commit to saving</p>
            <InputNumber money={"500"} isHighlighted={false} isInput={true} />
            <p className="">monthly</p>
          </div>
          <div className="flex flex-row justify-center items-center gap-x-2 w-full min-w-0">
            <div className="min-w-0 flex-1 flex flex-row">
              <div className="w-full flex flex-wrap justify-between gap-y-1.5 gap-x-1.5">
                {[
                  { money: "500", isHighlighted: true, isInput: true },
                  { money: "1,000", isHighlighted: false, isInput: false },
                  { money: "5,000", isHighlighted: false, isInput: false },
                  { money: "6,000", isHighlighted: false, isInput: false },
                ].map((item, index) => {
                  return (
                    <InputNumber
                      key={index}
                      money={item.money}
                      isHighlighted={item.isHighlighted}
                      isInput={item.isInput}
                    />
                  );
                })}
              </div>
            </div>
            <div className="shrink-0 border border-l-0 border-r-0 border-t-0 border-black flex flex-row justify-start items-center gap-1 py-0.5">
              <p className="text-sm">₹</p>
              <p className="text-sm text-gray-500">Enter amount</p>
            </div>
          </div>
          <p className="text-[#374E6A] text-sm sm:text-base">Recommended Funds (Top Performers)</p>
          <div className="grid grid-cols-2 justify-center items-center gap-x-1.5 sm:gap-x-2 gap-y-2 w-full">
            {[
              { img: hdfc, type: "HDFC Mid-Cap Fund", per: "26.6%(3Y)" },
              { img: bandhan, type: "Bandhan Small-Cap Fund", per: "32%(3Y)" },
            ].map((item, index) => {
              return (
                <div
                  key={index}
                  className={`flex flex-row justify-between items-center w-full border rounded-md border-gray-500 
                    ${index === 0 ? "bg-white/75" : "bg-blue-100"} `}
                >
                  <div className="w-1/4 min-w-[40px]">
                    <Image
                      src={item.img}
                      width={60}
                      height={60}
                      alt={item.type}
                      className="w-10 h-10 sm:w-12 sm:h-12 md:w-[60px] md:h-[60px]"
                    />
                  </div>

                  <div className="flex flex-col p-2 justify-start w-3/4 min-w-0">
                    <p className="text-[10px] w-full font-normal text-[#363636] leading-tight">
                      {item.type}
                    </p>
                    <p className="text-green-600 text-[10px] w-full text-left">
                      {item.per}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
      <div className="grow"></div>
      <div className="flex flex-col gap-y-4 mt-auto">
        <Button text={btnText} points={btnValue} />
        {first ? (
          <div className="flex flex-row justify-center items-center gap-x-2 text-xs sm:text-sm">
            <Image src={flash} width={15} height={15} alt="verified badge" />
            <p className="text-[#294F7c]">
              <span className="font-bold">Express setup:</span> Complete in
              under 3 minutes
            </p>
          </div>
        ) : (
          <div className="flex flex-row justify-center items-center gap-x-2 text-xs sm:text-sm">
            <Image src={lock} width={15} height={15} alt="verified badge" />
            <p className="text-[#294F7c]">
              Complete step 1(critical) to unlock
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PersonalizedCard;
