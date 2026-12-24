import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  // // forEach dont have return access, so output is undefine
  // let arr = [1, 2, 3, 4, 5];

  // let ans = arr.forEach(function (data, index, arr) {
  //   let ansVal = data * 2;

  //   return ansVal;
  // });

  // console.log("ans", ans);

  // // so use Map
  // let arr = [1, 2, 3, 4, 5];

  // let ans = arr.map(function (data, index, arr) {
  //   let ansVal = data * 2;

  //   return ansVal;
  // });

  // console.log("ans", ans);

  //--

  // let arr = [1, 2, 3, 4, 5];

  // let ans = arr.filter(function (data, index, arr) {
  //   let ansVal = data;

  //   if (ansVal % 2 === 0) {
  //     return true;
  //   }
  // });

  // console.log("ans", ans);

  //--

  // let arr = [1, 2, 3, 4, 5];

  // let ans = arr.reduce(function (acc, cur) {
  //   return acc + cur;
  // }, 0);

  // console.log("ans", ans);

  //--

  // customized array method,
  // Just function
  // let arr = [1, 2, 3, 4, 5];
  // let ans = arr.reduce(function (acc, cur) {
  //   return acc + cur;
  // }, 0);

  //  // customized array method
  let arr = [1, 2, 3, 4, 5];
  let arr1 = [1, 2, 3, 4, 5, 10];

  Array.prototype.sum = function () {
    let ans = this.reduce(function (acc, cur) {
      return acc + cur;
    }, 0);

    return ans;
  };

  console.log("ans", arr.sum());
  console.log("ans1", arr1.sum());

  // --


  return <></>;
}

export default App;
