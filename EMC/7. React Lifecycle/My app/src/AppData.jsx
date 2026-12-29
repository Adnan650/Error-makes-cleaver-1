import { useEffect, useState } from "react";

function AppData() {
  let [users, setUsers] = useState([]);
  let [err, setErr] = useState("");
  let [allusers, setAllusers] = useState ([])

  useEffect(function () {
    async function fetchData() {
      try {
        const response = await fetch(
          "https://fake-json-api.mock.beeceptor.com/users",
        );
        const data = await response.json();

        setUsers([...data]);
        setAllusers([...data])
      } catch (error) {
        console.log(error.message);
        setErr(error.message);
      }
    }
    fetchData();
  }, []);

  function filterUser(searchKey) {
    return allusers.filter(function (user) {
      return user.name.toLowerCase().includes(searchKey.toLowerCase());
    });
  }

  function handleChange(event) {
    let search = event.target.value;

    let filteredUser = filterUser(search);

    setUsers([...filteredUser]);
  }

  return (
    <>
      <h1>AppData</h1>
      <input
        type="text"
        placeholder="Search the user"
        onChange={handleChange}
      ></input>
      <section>
        {err ? (
          <h1>{err}</h1>
        ) : (
          <>
            {" "}
            {users.map(function (user) {
              return (
                <div class="card">
                  <img src={user.photo} alt="Ezequiel Macejkovic" />
                  <h3>{user.name}</h3>
                </div>
              );
            })}
          </>
        )}
      </section>
    </>
  );
}

export default AppData;

// w5d20 -11.8
