import { useState } from "react";
import axios from "axios";
import "./Login.css";
import { useNavigate } from "react-router-dom";

function Login() {

   const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {

    if (!name || !email || !password) {
      alert("Please fill all fields ⚠️");
      return;
    }

    if (password.length < 6) {
      alert("Password must contain minimum 6 characters 🔒");
      return;
    }

    const userData = {
      name,
      email,
      password
    };

    try {

      setLoading(true);

      const response = await axios.post(
        "http://localhost:8099/api/users",
        userData
      );

      console.log(response.data);

      alert("User Registered Successfully 🔥");

navigate("/home");

      setName("");
      setEmail("");
      setPassword("");

    } catch (error) {

      console.log(error);

      alert("Registration Failed ❌");

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="login-page">

      <div className="bg-circle circle1"></div>
      <div className="bg-circle circle2"></div>
      <div className="bg-circle circle3"></div>

      <div className="login-container">

        <div className="login-left">

          <h1>FitTrack Pro 💪</h1>

          <p>
            Track workouts, monitor progress,
            stay healthy and become stronger everyday.
          </p>

          <img
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80"
            alt="fitness"
          />

        </div>

        <div className="login-right">

          <h2>Register Now 🚀</h2>

          <div className="input-group">
            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="input-group">
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group password-box">

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <span
              className="show-btn"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>

          </div>

          <button
            className="register-btn"
            onClick={handleRegister}
            disabled={loading}
          >
            {
              loading
              ? "Registering..."
              : "Register Now ✨"
            }
          </button>

          <p className="switch-text">
  Already have an account?

  <span
    className="switch-btn"
    onClick={() => alert("Navigate to Login Page 🚀")}
  >
    Sign In
  </span>

</p>

        </div>

      </div>

    </div>
  );
}

export default Login;