function Vijay(props) {

  console.log(props.a);

  // dont use this bc its for real DOM, not virtual
  //   document.addEventListener("click", function () {
  //     console.log("clicked");
  //   });

  //use this
  function click() {
    console.log("clicked");
  }

  return (
    <>
      <h1>Vijay</h1>
      <h1>Vijay</h1>
      <h1>{props.a}</h1>

      <button onClick={click}>Add</button>

      <ul>
        {[1, 2, 3, 4].map((i) => {
          return <li key={i}>{i}</li>;
        })}
      </ul>
    </>
  );
}

export default Vijay;


// w5d18, 1.26.00