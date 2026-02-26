
// import React, { useState, useEffect, useRef } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { FaUser, FaSignOutAlt, FaHandHoldingHeart, FaHome, FaTachometerAlt, FaSignInAlt, FaUserPlus } from "react-icons/fa";
// import "./Navbar.css";

// const Navbar = () => {
//   const navigate = useNavigate();
//   const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
//   const [profileOpen, setProfileOpen] = useState(false);
//   const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")) || null);
//   const profileRef = useRef(null);

//   // ✅ Sync login state on page load, refresh, and login/logout events
//   useEffect(() => {
//     const updateLoginStatus = () => {
//       setIsLoggedIn(!!localStorage.getItem("token"));
//       setUser(JSON.parse(localStorage.getItem("user")) || null);
//     };

//     window.addEventListener("storage", updateLoginStatus);
//     updateLoginStatus(); // Initial check

//     return () => window.removeEventListener("storage", updateLoginStatus);
//   }, []);

//   // ✅ Auto-logout when the window/tab is closed
//   useEffect(() => {
//     const handleUnload = () => {
//       localStorage.removeItem("token");
//       localStorage.removeItem("user");
//     };

//     window.addEventListener("beforeunload", handleUnload);

//     return () => window.removeEventListener("beforeunload", handleUnload);
//   }, []);

//   // ✅ Logout Function
//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     setIsLoggedIn(false);
//     setUser(null);
//     setProfileOpen(false);
//     window.dispatchEvent(new Event("storage")); // 🔥 Notify navbar to update
//     navigate("/");
//   };

//   return (
//     <nav className="navbar">
//       <div className="navbar-brand">
//         <h1>MedHub</h1>
//       </div>

//       <ul className="navbar-links">
//         <li>
//           <Link to="/">
//             <FaHome className="icon" /> Home
//           </Link>
//         </li>

//         {isLoggedIn ? (
//           <>
//             <li>
//               <Link to="/dashboard">
//                 <FaTachometerAlt className="icon" /> Dashboard
//               </Link>
//             </li>
//             <li>
//               <button className="profile-btn" onClick={() => setProfileOpen(!profileOpen)}>
//                 <FaUser className="icon" /> {user?.name || "Profile"}
//               </button>
//             </li>
//           </>
//         ) : (
//           <>
//             <li>
//               <Link to="/login">
//                 <FaSignInAlt className="icon" /> Login
//               </Link>
//             </li>
//             <li>
//               <Link to="/register">
//                 <FaUserPlus className="icon" /> Register
//               </Link>
//             </li>
//           </>
//         )}
//       </ul>

//       {profileOpen && isLoggedIn && user && (
//         <div ref={profileRef} className="profile-dropdown active">
//           <p><strong>Name:</strong> {user.name}</p>
//           <p><strong>Email:</strong> {user.email}</p>
//           <p><strong>Phone:</strong> {user.phone}</p>

//           <Link to="/donate" className="donate-btn">
//             <FaHandHoldingHeart className="icon" /> Donate
//           </Link>

//           <button className="logout-btn" onClick={handleLogout}>
//             <FaSignOutAlt className="logout-icon" /> Logout
//           </button>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaSignOutAlt, FaHandHoldingHeart, FaHome, FaTachometerAlt, FaSignInAlt, FaUserPlus } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [profileOpen, setProfileOpen] = useState(false);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")) || null);
  const profileRef = useRef(null);
  const isAdmin = user?.email === "admin@medhub.com";

  useEffect(() => {
    const updateLoginStatus = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
      setUser(JSON.parse(localStorage.getItem("user")) || null);
    };

    window.addEventListener("storage", updateLoginStatus);
    updateLoginStatus();

    return () => window.removeEventListener("storage", updateLoginStatus);
  }, []);

  useEffect(() => {
    const handleUnload = () => {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    };

    window.addEventListener("beforeunload", handleUnload);

    return () => window.removeEventListener("beforeunload", handleUnload);
  }, []);



  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setUser(null);
    setProfileOpen(false);
    window.dispatchEvent(new Event("storage"));
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1>MedHub</h1>
      </div>

      <ul className="navbar-links">
        {isAdmin ? (
          <li>
            <button className="logout-btn" onClick={handleLogout}>
              <FaSignOutAlt className="logout-icon" /> Logout
            </button>
          </li>
        ) : (
          <>
            <li>
              <Link to="/">
                <FaHome className="icon" /> Home
              </Link>
            </li>
            {isLoggedIn ? (
              <>
                <li>
                  <Link to="/dashboard">
                    <FaTachometerAlt className="icon" /> Dashboard
                  </Link>
                </li>
                <li>
                  <button className="profile-btn" onClick={() => setProfileOpen(!profileOpen)}>
                    <FaUser className="icon" /> {user?.name || "Profile"}
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/login">
                    <FaSignInAlt className="icon" /> Login
                  </Link>
                </li>
                <li>
                  <Link to="/register">
                    <FaUserPlus className="icon" /> Register
                  </Link>
                </li>
              </>
            )}
          </>
        )}
      </ul>

      {profileOpen && isLoggedIn && user && !isAdmin && (
        <div ref={profileRef} className="profile-dropdown active">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>

          <Link to="/donate" className="donate-btn">
            <FaHandHoldingHeart className="icon" /> Donate
          </Link>

          <button className="logout-btn" onClick={handleLogout}>
            <FaSignOutAlt className="logout-icon" /> Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
