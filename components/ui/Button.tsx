type Props = {
  text: string;
  points: number;
};

type InnerTextProps = {
  point: number;
};

function Button({ text, points }: Props) {
  return (
    <div className="w-full py-1.5 sm:py-2 rounded-full flex justify-center items-center gap-2 sm:gap-0 text-black bg-linear-to-r from-blue-900 to-blue-400">
      <p className="text-white font-bold text-sm sm:text-base truncate">{text}</p>
      <InnerButton point={points} />
    </div>
  );
}

function InnerButton({ point }: InnerTextProps) {
  return (
    <div className="rounded-5xl px-2 py-0.5 sm:py-1 items-center justify-center flex bg-white rounded-full sm:ml-5 shrink-0">
      <p className="text-green-400 ml-1 text-xs sm:text-sm">
        +{point}
        <span className="ml-1">pts</span>
      </p>
    </div>
  );
}

export default Button;
