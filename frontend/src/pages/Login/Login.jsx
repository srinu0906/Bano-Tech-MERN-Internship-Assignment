import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button/Button";
import { setToken } from "../../utils/auth";


function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    // fake validation
    if (email && password) {
      setToken("fake-jwt-token");

      navigate("/dashboard");
    }
  }

  return (
    <div style={{
      display: "flex",
      height: "100vh",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <form
        onSubmit={handleLogin}
        style={{
          width: "300px",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          backgroundColor: "#111",
          padding: "24px",
          borderRadius: "8px",
          boxShadow: "0 2px 8px 10px rgba(255, 0, 195, 0.1)"
        }}
      >
        <h2>Login</h2>

        <input
          label="Email"
          type="email"
          style={
            {
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "4px"
            }
          }
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />


        <input
          type="password"
          placeholder="Password"
          value={password}
          style={
            {
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "4px"
            }
          }
          onChange={(e) =>
            setPassword(e.target.value)
          }
          required
        />

        <Button type="submit">
          Login
        </Button>

      </form>
    </div>
  );
}

export default Login;
