import { useState } from "react";
import Button from "./Button";
import Info from "./Info";
import { MdKeyboardArrowUp } from "react-icons/md";

function Details() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      <main className="absolute right-4 bottom-5 lg:right-20">
        <Button
          styling={`flex items-center gap-1 z-[1000] relative duration-300 hover:scale-105 px-2 sm:px-3 py-1 sm:py-2 ease-in-out ${
            isExpanded ? "bg-black/75 text-white" : "bg-white/75"
          }`}
          onClick={() => setIsExpanded((expanded) => !expanded)}
        >
          <span className="text-lg uppercase sm:text-2xl">
            {isExpanded ? "Less" : "More"}
          </span>
          <MdKeyboardArrowUp
            size={24}
            className={`transition-transform duration-300 ${
              isExpanded ? "rotate-180" : ""
            }`}
          />
        </Button>
      </main>

      <Info isExpanded={isExpanded} />
    </>
  );
}

export default Details;
