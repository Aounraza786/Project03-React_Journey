import "./App.css";
import { DarkLIght, ThemeProvider } from "./Components/DarkLight";

function App() {
  return (
    <ThemeProvider>
      <DarkLIght />
    </ThemeProvider>
  );
}

export default App;
