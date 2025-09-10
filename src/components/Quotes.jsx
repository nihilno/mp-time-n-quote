import { FiRefreshCcw } from "react-icons/fi";
import { SyncLoader } from "react-spinners";
import useQuotes from "../hooks/useQuotes";
import Button from "./Button";

function Quotes() {
  const { data, isLoading, refetch } = useQuotes();

  const quote = data?.[0]?.quote;
  const author = data?.[0]?.author;

  return (
    <main className="flex min-h-[260px] flex-col items-center justify-between gap-4 text-white lg:min-h-[240px] lg:flex-row lg:justify-start">
      {isLoading ? (
        <div className="item-center flex justify-center lg:min-w-110">
          <SyncLoader color="white" size={10} />
        </div>
      ) : (
        <div className="flex flex-col items-center space-y-2 text-center sm:space-y-4 lg:min-w-110 lg:text-left">
          <article className="text-sm sm:max-w-[55ch] sm:text-base">
            <span
              key={quote}
              className="hover:animate-flip focus-visible:animate-flip active:animate-flip origin-center scale-y-105 transform transition-transform duration-500 lg:text-lg"
            >
              {quote && `"${quote}"`}
            </span>
          </article>

          <h2
            key={author}
            className="animate-flip text-lg font-semibold transition-opacity duration-500 sm:text-2xl lg:self-baseline lg:text-3xl"
          >
            {author && `— ${author}`}
          </h2>
        </div>
      )}

      <Button
        styling={`transition-transform duration-500 hover:rotate-180 ${
          isLoading ? "opacity-50 cursor-not-allowed" : ""
        }`}
        onClick={refetch}
        disabled={isLoading}
      >
        <FiRefreshCcw size={45} />
      </Button>
    </main>
  );
}

export default Quotes;
