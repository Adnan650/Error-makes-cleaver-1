import { useState } from "react";

function Todo() {
  let [input, setInput] = useState("");
  let [items, setItems] = useState([]);
  let [checked, setChecked] = useState([]);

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

    setItems([...filteredData]);
    console.log("index", idx);
  }

  function handleChecked(idx) {
    if (checked.includes(idx)) {
      let filteredData = checked.filter(function (data, index) {
        if (idx !== data) {
          return true;
        } else {
          return false;
        }
      });
      setChecked([...filteredData]);
    } else {
      checked.push(idx);
      setChecked([...checked]);
    }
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
              <li className={checked.includes(idx) ? "checked" : ""}>
                {item}
                <button
                  onClick={function () {
                    handleDelete(idx);
                  }}
                >
                  Delete
                </button>{" "}
                <button
                  onClick={function () {
                    handleChecked(idx);
                  }}
                >
                  {" "}
                  {checked.includes(idx) ? "Untick" : "Tick"}{" "}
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

// -8.39
