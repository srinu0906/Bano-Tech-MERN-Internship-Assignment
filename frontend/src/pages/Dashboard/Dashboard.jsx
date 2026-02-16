import { useEffect, useState } from "react";
import DashboardLayout from "../../components/Layout/DashboardLayout";
import Loader from "../../components/Loader/Loader";
import { fetchUsers } from "../../services/userService";
import StatCard from "../../components/StatCard";


function Dashboard() {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUsers() {
      try {
        const data = await fetchUsers();
        setUsers(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <Loader />
      </DashboardLayout>
    );
  }

  const totalUsers = users.length;

  const usersWithWebsite =
    users.filter(user => user.website).length;

  const usersWithCompany =
    users.filter(user => user.company?.name).length;

  const usersWithEmailBiz =
    users.filter(user =>
      user.email.includes(".biz")
    ).length;

  return (
    <DashboardLayout>

      <h1>Dashboard Summary</h1>

      <div style={{
        display: "flex",
        gap: "20px",
        marginTop: "20px",
        flexWrap: "wrap"
      }}>

        <StatCard
          title="Total Users"
          value={totalUsers}
        />

        <StatCard
          title="With Website"
          value={usersWithWebsite}
        />

        <StatCard
          title="With Company"
          value={usersWithCompany}
        />

        <StatCard
          title=".biz Emails"
          value={usersWithEmailBiz}
        />

      </div>

    </DashboardLayout>
  );
}

export default Dashboard;
