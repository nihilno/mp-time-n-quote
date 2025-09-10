import InfoList from "./InfoList";

function Info({ isExpanded }) {
  return (
    <main
      className={`absolute bottom-0 left-0 w-full overflow-hidden bg-white/95 text-base transition-[max-height,opacity] duration-600 ease-in-out sm:text-lg ${
        isExpanded ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
      }`}
    >
      <div className="min-h-[300px] px-4 py-6 sm:min-h-[280px] lg:px-20 lg:py-6">
        <InfoList />
      </div>
    </main>
  );
}

export default Info;
