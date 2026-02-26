
// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import "./login.css";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(null); // Reset previous errors

//     try {
//       const response = await fetch("http://localhost:5001/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await response.json();
//       console.log("🔑 Login Response Data:", data);

//       if (response.ok && data.token) {
//         localStorage.setItem("token", data.token);
//         localStorage.setItem("user", JSON.stringify(data.user));
//         localStorage.setItem("loginTime", Date.now());  // Save login time
//         window.dispatchEvent(new Event("storage"));
//         navigate("/dashboard");
//       }
//        else {
//         setError(data.message || "Invalid credentials");
//       }
//     } catch (error) {
//       console.error("❌ Login Error:", error);
//       setError("Network error, please try again.");
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">
//         <h2 className="login-title">Welcome Back!</h2>
//         <p className="login-subtitle">Sign in to your account</p>

//         {error && <p className="error-message">⚠ {error}</p>}

//         <form onSubmit={handleSubmit}>
//           <input
//             type="email"
//             placeholder="Enter your email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />
//           <input
//             type="password"
//             placeholder="Enter your password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />
//           <button className="login-button" type="submit">Login</button>
//         </form>
//         <p className="register-link">
//           Don't have an account? <Link to="/register">Register</Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null); // Reset previous errors
  
    try {
      let response = await fetch("http://localhost:5001/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
  
      if (!response.ok) {
        // Try admin login if user login fails
        response = await fetch("http://localhost:5001/admin/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
      }
  
      const data = await response.json();
      console.log("🔑 Login Response Data:", data);
  
      if (response.ok && data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user || {}));
        localStorage.setItem("loginTime", Date.now());
        window.dispatchEvent(new Event("storage"));
  
        // ✅ Decode token to check isAdmin flag
        const decodedToken = JSON.parse(atob(data.token.split(".")[1]));
        console.log("🧩 Decoded Token:", decodedToken);
  
        // if (decodedToken.isAdmin) {
        //   console.log("🔀 Navigating to Admin Dashboard...");
        //   navigate("/admin");
        //   return;  // Ensure it stops further execution
        // } else {
        //   navigate("/dashboard");
        //   return;
        // }
        if (data.user?.isAdmin) {
          navigate("/admin");
        } else {
          navigate("/dashboard");
        }
        
      } else {
        setError(data.message || "Invalid credentials");
      }
    } catch (error) {
      console.error("❌ Login Error:", error);
      setError("Network error, please try again.");
    }
  };
  

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Welcome Back!</h2>
        <p className="login-subtitle">Sign in to your account</p>

        {error && <p className="error-message">⚠ {error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button className="login-button" type="submit">Login</button>
        </form>
        <p className="register-link">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
