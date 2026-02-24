type Props = {
  title: string;
  value: number;
  text: string;
  first: boolean;
};

function cardInfo({ title, value, text, first }: Props) {
  return (
    <div className="w-full sm:flex-1 sm:min-w-0 md:max-w-[45%] rounded-lg shadow-lg min-h-0">
      <div
        className={`flex flex-col justify-center w-full h-full items-center ${
          first ? "bg-white" : "bg-sky-100/50"
        } ${first ? "py-4" : "py-2"} ${first ? "rounded-lg" : "rounded-md"}`}
      >
        <p
          className={`${
            first ? "text-gray-500" : "text-[#307ED9]"
          } text-xs sm:text-[14px] font-bold`}
        >
          {title}
        </p>
        <p className="font-bold text-2xl sm:text-3xl">{value}</p>
        <p
          className={`text-[10px] sm:text-[12px] ${
            first ? "text-gray-500" : "text-[#294F7C]"
          } w-3/4 text-center`}
        >
          {text}
        </p>
      </div>
    </div>
  );
}

export default cardInfo;
