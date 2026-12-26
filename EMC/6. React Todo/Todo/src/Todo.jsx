import { useState } from "react";

function Todo() {
  let [input, setInput] = useState("");
  let [items, setItems] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Submit", input);

    items.push(input);
    setItems([...items]);
  }

  function handleDelete(idx) {
    let filteredData = items.filter(function (data, index) {
      if (idx !== index) {
        return true;
      } else {
        return false;
      }
    });

    setItems([...filteredData])

    console.log("del index", idx);
  }

  return (
    <>
      <h1>Todo</h1>
      <form>
        <input
          type="text"
          placeholder="Enter the item"
          onChange={function (e) {
            setInput(e.target.value);
          }}
        />
        <button onClick={handleSubmit}>Add</button>
      </form>
      <ul>
        {items.map(function (item, idx, items) {
          return (
            <>
              <li>
                {item}
                <button
                  onClick={function () {
                    handleDelete(idx);
                  }}
                >
                  Delete
                </button>
              </li>
            </>
          );
        })}
      </ul>
    </>
  );
}

export default Todo;

// -23.00
