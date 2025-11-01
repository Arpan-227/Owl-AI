import { useEffect, useState } from "react";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="py-14 px-8 flex flex-col items-center min-h-screen">
      <h2 className="text-3xl font-bold mb-6">User Directory</h2>

      <input
        type="text"
        placeholder="Search user by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-80 px-4 py-2 mb-6 rounded-xl text-gray-900 outline-none focus:ring-2 focus:ring-yellow-300"
      />

      {loading ? (
        <p className="text-lg">Loading users...</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full max-w-6xl">
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className="bg-white text-gray-900 p-5 rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition-transform duration-300"
            >
              <h2 className="font-bold text-xl mb-2">{user.name}</h2>
              <p>{user.email}</p>
              <p className="text-sm text-gray-600">{user.company.name}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
