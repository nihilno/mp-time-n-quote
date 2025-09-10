import { useTime } from "../contexts/timeContext";
import Clock from "./Clock";
import Details from "./Details";
import Quotes from "./Quotes";

function Homepage() {
  const { currentTime } = useTime();

  const timeBgMap = {
    morning: "/images/morning.jpg",
    afternoon: "/images/afternoon.jpg",
    evening: "/images/evening.jpg",
  };

  const bgImage = timeBgMap[currentTime] || "/images/morning.jpg";

  return (
    <main
      className={`relative flex min-h-screen flex-col justify-between bg-cover bg-center bg-no-repeat px-4 pt-10 pb-6 lg:px-20 lg:pt-20 lg:pb-10`}
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <Quotes />
      <Clock />
      <Details />
    </main>
  );
}

export default Homepage;
