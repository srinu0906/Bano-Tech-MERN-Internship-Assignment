import { useEffect, useState } from "react";
import DashboardLayout from "../../components/Layout/DashboardLayout";
import Loader from "../../components/Loader/Loader";
import { fetchUsers } from "../../services/userService";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  );

  const [sortOrder, setSortOrder] = useState("asc");
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (sortOrder === "asc") {
      return a.name.localeCompare(b.name);
    } else {
      return b.name.localeCompare(a.name);
    }
  });

  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 3;

  const start = (currentPage - 1) * usersPerPage;
  const paginatedUsers =
    sortedUsers.slice(start, start + usersPerPage);

  const totalPages =
    Math.ceil(sortedUsers.length / usersPerPage);


  useEffect(() => {
    async function loadUsers() {
      try {
        const data = await fetchUsers();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  return (
    <DashboardLayout>

      <h1>Users</h1>

      {loading && <Loader />}

      {error && <p>Error: {error}</p>}
      <input
        type="text"
        placeholder="Search users..."
        value={search}
        style={
          {
            margin:"0px 10px"
          }
        }
        onChange={(e) => setSearch(e.target.value)}
      />

      <button
      style={
          {
            margin:"0px 10px"
          }
        }
      onClick={() => setSortOrder("asc")}>
        Sort A–Z
      </button>

      <button onClick={() => setSortOrder("desc")}>
        Sort Z–A
      </button>
      {!loading && paginatedUsers.length === 0 && (
        <p>No users found.</p>
      )}


      {!loading && !error && (
       <table
  style={{
    border: "1px solid white",
    borderCollapse: "collapse",
    width: "100%",
    margin: "20px",
  }}
>
  <thead>
    <tr>
      <th style={{ border: "1px solid white", padding: "10px" }}>Name</th>
      <th style={{ border: "1px solid white", padding: "10px" }}>Email</th>
      <th style={{ border: "1px solid white", padding: "10px" }}>Company</th>
    </tr>
  </thead>

  <tbody>
    {paginatedUsers.map(user => (
      <tr key={user.id}>
        <td style={{ border: "1px solid white", padding: "10px" }}>
          {user.name}
        </td>
        <td style={{ border: "1px solid white", padding: "10px" }}>
          {user.email}
        </td>
        <td style={{ border: "1px solid white", padding: "10px" }}>
          {user.company.name}
        </td>
      </tr>
    ))}
  </tbody>
</table>


      )}

      <div>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>


    </DashboardLayout>
  );
}

export default Users;
