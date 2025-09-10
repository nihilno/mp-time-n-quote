import Homepage from "./components/Homepage";
import { TimeProvider } from "./contexts/timeContext";

function App() {
  return (
    <TimeProvider>
      <Homepage />
    </TimeProvider>
  );
}

export default App;
