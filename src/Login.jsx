import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

const Login = ({ setIsAuthenticated }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      return alert("Please enter both email and password");
    }

    if (
      email === "nikshithdara@gmail.com" &&
      password === "Nikshith@123"
    ) {
      setIsAuthenticated(true);

      const user = {
        id: "1",
        name: "Nikshith Dara",
        email: "nikshithdara@gmail.com",
      };

      localStorage.setItem("bujji_user", JSON.stringify(user));
      localStorage.setItem("userId", user.id);

      navigate("/chatbot");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="login-container">
      <form className="create-login" onSubmit={handleSubmit}>
        <h2>Welcome to Recipe Recommendation App</h2>
        <h4>Save time and discover new dishes with our Recipe.</h4>

        <input
          type="email"
          placeholder="EMAIL"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="PASSWORD"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">LOGIN</button>

        <p>
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </form>

      <div className="login-image">
        <img
          src="https://i.pinimg.com/736x/4b/54/cf/4b54cfe45063ec540c16caf89bfa9db9.jpg"
          alt="Login Visual"
        />
      </div>
    </div>
  );
};

export default Login;