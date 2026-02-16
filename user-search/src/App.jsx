import SearchBar from "./components/SearchBar";
import UserList from "./components/UserList";
import useSearch from "./hooks/useSearch";

function App() {
  const users = [
    { id: 1, name: "Vaishakh", age: 22 },
    { id: 2, name: "Rahul", age: 24 },
    { id: 3, name: "Ankit", age: 21 },
    { id: 4, name: "Sneha", age: 23 },
    { id: 5, name: "Priya", age: 25 },
  ];

  const { query, setQuery, filtered } = useSearch(users, "name");

  return (
    <div style={{ padding: "40px", fontFamily: "serif" }}>
      <h1>User Search</h1>

      <SearchBar query={query} setQuery={setQuery} />

      <p>
        Showing {filtered.length} of {users.length} users
      </p>

      <UserList users={filtered} />
    </div>
  );
}

export default App;
