import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  let [count, setCount] = useState(0);

  function handleClick() {
    count++;
    setCount(count);
    console.log("count", count);
  }

  function handleDec() {
    count--;
    setCount(count);
    console.log("count", count);
  }

  return (
    <>
      <h1>Counter</h1>
      <h2>{count}</h2>
      <button onClick={handleClick}>click</button>
      <button onClick={handleDec}>dec</button>
      <br />
      <hr style={{ width: "100%" }} />
    </>
  );
}

export default App;

// 5,19 -21.47
