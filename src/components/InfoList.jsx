import { useMemo } from "react";
import {
  getDayOfYear,
  getWeekNumber,
  getDayOfWeekName,
  getUTCOffset,
} from "../services/helpers";

function InfoList() {
  const date = useMemo(() => new Date(), []);

  const dayOfWeekName = useMemo(() => getDayOfWeekName(date), [date]);
  const dayOfYear = useMemo(() => getDayOfYear(date), [date]);
  const weekNumber = useMemo(() => getWeekNumber(date), [date]);
  const utcOffset = useMemo(() => getUTCOffset(date), [date]);

  const infoItems = [
    { label: "Current timezone", value: utcOffset },
    { label: "Day of the week", value: dayOfWeekName },
    { label: "Day of the year", value: dayOfYear },
    { label: "Week number", value: weekNumber },
  ];

  return (
    <ul className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-[400px_400px] sm:gap-x-96 sm:gap-y-16 sm:text-base">
      {infoItems.map(({ label, value }) => (
        <li
          key={label}
          className="flex items-center justify-between px-2 uppercase"
        >
          <span className="text-sm sm:text-base">{label}</span>
          <span className="text-xl font-semibold sm:text-2xl lg:text-4xl">
            {value}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default InfoList;
