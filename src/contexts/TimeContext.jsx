import { createContext, useContext, useEffect, useMemo, useState } from "react";

const TimeContext = createContext();

function TimeProvider({ children }) {
  const [time, setTime] = useState(new Date());
  const [militaryTime, setMilitaryTime] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeZone = Intl.DateTimeFormat()
    .resolvedOptions()
    .timeZone.split("/")
    .map((part) => part.replace("_", " "))
    .join(", ");

  const hours = useMemo(
    () =>
      militaryTime
        ? time.getHours().toString().padStart(2, "0")
        : (((time.getHours() + 11) % 12) + 1).toString().padStart(2, "0"),
    [time, militaryTime],
  );

  const minutes = useMemo(
    () => time.getMinutes().toString().padStart(2, "0"),
    [time],
  );
  const timeFormat = useMemo(
    () => (militaryTime ? "" : time.getHours() >= 12 ? "PM" : "AM"),
    [time, militaryTime],
  );

  let currentTime;
  if (time.getHours() < 12) currentTime = "morning";
  else if (time.getHours() < 18) currentTime = "afternoon";
  else currentTime = "evening";

  function onSwitchTime() {
    setMilitaryTime((prev) => !prev);
  }

  return (
    <TimeContext.Provider
      value={{
        timeZone,
        hours,
        minutes,
        timeFormat,
        currentTime,
        onSwitchTime,
        militaryTime,
      }}
    >
      {children}
    </TimeContext.Provider>
  );
}

function useTime() {
  const context = useContext(TimeContext);
  if (!context) throw new Error("useTime must be used within TimeProvider");
  return context;
}

//eslint-disable-next-line
export { TimeProvider, useTime };
