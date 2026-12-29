import { useEffect, useState } from "react";
import "./App.css";

function App() {
  let [count, setCount] = useState(0);

  function handleClick() {
    setCount(function (pre) {
      return pre + 1;
    });
  }

  useEffect(
    function () {
      console.log("mount", count);

      return function () {
        console.log("ummount", count);
      };
    },
    [count],
  );

  return (
    <>
      <h1>Counter</h1>
      <h2>{count}</h2>
      <button onClick={handleClick}>Inc</button>
    </>
  );
}

export default App;

