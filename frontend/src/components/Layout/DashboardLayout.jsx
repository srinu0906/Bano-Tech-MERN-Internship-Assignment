import styles from "./DashboardLayout.module.css";
import { Link, useNavigate } from "react-router-dom";
import { removeToken } from "../../utils/auth";

function DashboardLayout({ children }) {
  const navigate = useNavigate();

  function handleLogout() {
    removeToken();
    navigate("/login");
  }

  return (
    <div className={styles.container}>

      {/* Sidebar */}
      <aside className={styles.sidebar}>

        <h2 className={styles.logo}>
          Dashboard
        </h2>

        <nav className={styles.nav}>

          <Link to="/dashboard">
            Summary
          </Link>

          <Link to="/users">
            Users
          </Link>

          <Link to="/settings">
            Settings
          </Link>

        </nav>

        <button
          onClick={handleLogout}
          className={styles.logout}
        >
          Logout
        </button>

      </aside>

      {/* Main Content */}
      <main className={styles.content}>
        {children}
      </main>

    </div>
  );
}

export default DashboardLayout;
