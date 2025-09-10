import { FiClock, FiMoon, FiSun } from "react-icons/fi";
import Button from "./Button";
import { useTime } from "../contexts/timeContext";

function Clock() {
  const {
    timeZone,
    hours,
    minutes,
    timeFormat,
    currentTime,
    onSwitchTime,
    militaryTime,
  } = useTime();

  return (
    <main className="flex flex-col items-center text-center text-white uppercase select-none lg:items-start lg:text-left">
      <div className="flex items-center gap-2 sm:gap-3">
        {currentTime === "evening" ? <FiMoon size={20} /> : <FiSun size={20} />}
        <p className="text-lg sm:text-2xl">
          Good {currentTime}. It's currently
        </p>
      </div>

      <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
        <h1 className="perspective min-w-70 text-8xl font-bold sm:text-8xl lg:min-w-100 lg:text-9xl">
          <span key={militaryTime} className="animate-flip-fade inline-block">
            <span>{hours}</span>:<span>{minutes}</span>
            {!militaryTime && (
              <span className="text-lg sm:text-xl">{timeFormat}</span>
            )}
          </span>
        </h1>

        <Button
          styling="transition-transform duration-500 hover:scale-110 bg-white/75 px-2 sm:px-3 py-1 sm:py-2 text-black"
          onClick={() => onSwitchTime()}
        >
          <div className="flex items-center gap-2 sm:gap-3">
            <FiClock size={20} />
            <span className="text-sm sm:text-xl">
              Switch to {militaryTime ? "12H" : "24H"}
            </span>
          </div>
        </Button>
      </div>
      <p className="mt-6 self-baseline text-lg capitalize italic sm:mt-8 sm:self-auto sm:text-2xl lg:mt-12">
        in {timeZone}
      </p>
    </main>
  );
}

export default Clock;
