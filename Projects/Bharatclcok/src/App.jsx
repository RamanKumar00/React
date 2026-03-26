import AppName from "./Components/AppName";
import AppSlogan from "./Components/AppSlogan";
import Currenttime from "./Components/Currenttime";
import "./App.css";

function App() {
  return (
    <center className="Conatiner">
      <AppName />
      <AppSlogan />
      <Currenttime />
    </center>
  );
}

export default App;
