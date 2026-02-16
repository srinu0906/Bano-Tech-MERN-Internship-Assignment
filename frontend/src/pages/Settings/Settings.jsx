import { useState } from "react";
import DashboardLayout from "../../components/Layout/DashboardLayout";
import Button from "../../components/Button/Button";
import { getTheme, setTheme } from "../../utils/theme";


function Settings() {

  const [theme, setThemeState] =
    useState(getTheme());

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function handleThemeToggle() {

    const newTheme =
      theme === "dark" ? "light" : "dark";

    setThemeState(newTheme);

    setTheme(newTheme);

    document.body.setAttribute(
      "data-theme",
      newTheme
    );
  }

  function handleProfileSave(e) {
    e.preventDefault();

    alert("Profile saved (demo)");
  }

  return (
    <DashboardLayout>

      <h1>Settings</h1>

      {/* Theme Toggle */}
      <div style={{ marginTop: "20px" }}>

        <h3>Theme</h3>

        <Button onClick={handleThemeToggle}>
          Switch to {theme === "dark"
            ? "Light"
            : "Dark"} Mode
        </Button>

      </div>

      {/* Profile Form */}
      <form
        onSubmit={handleProfileSave}
        style={{
          marginTop: "40px",
          maxWidth: "400px",
          display: "flex",
          flexDirection: "column",
          gap: "16px"
        }}
      >

        <h3>Profile</h3>

        <input
          type="text"
          placeholder="Name"
          value={name}
          style={
            {
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "4px"
            }
          }
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          style={
            {
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "4px"
            }
          }
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <Button type="submit">
          Save Profile
        </Button>

      </form>

    </DashboardLayout>
  );
}

export default Settings;
