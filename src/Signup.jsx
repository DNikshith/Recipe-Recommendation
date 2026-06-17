import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css"; // same CSS as login

const Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });

      const data = await res.json();

      if (!res.ok) return alert(data.message);

      alert("Signup successful!");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Signup failed!");
    }
  };

  return (
    <div className="login-container">

      {/* LEFT SIDE FORM */}
      <form className="create-login" onSubmit={handleSignup}>
        <h2>Welcome to Recipe Recommendation App</h2>
        <h4>Save time and discover new dishes with our Recipe.</h4>

        <input
          type="text"
          placeholder="USERNAME"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="text"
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

        <button type="submit">SIGN UP</button>

        <p>
          Already have an account? <Link to="/">LOGIN</Link>
        </p>
      </form>

      {/* RIGHT SIDE IMAGE */}
      <div className="login-image">
        <img
          src="https://i.pinimg.com/736x/4b/54/cf/4b54cfe45063ec540c16caf89bfa9db9.jpg"
          alt="Signup Visual"
        />
      </div>
    </div>
  );
};

export default Signup;
