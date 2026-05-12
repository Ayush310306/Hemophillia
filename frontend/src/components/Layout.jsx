// import React, { useState } from "react";
// import { useNavigate, Outlet } from "react-router-dom";
// import AskChatWidget from "./AskChatWidget";

// const Layout = () => {
//   const navigate = useNavigate();
//   const [menuOpen, setMenuOpen] = useState(false);

//   const handleHome = () => {
//     navigate("/awareness");
//     setMenuOpen(false);
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("authToken");
//     navigate("/");
//     setMenuOpen(false);
//   };

//   return (
//     <div className="app-root">

//       {/* NAVBAR */}
//       <header className="app-header">

//         <div className="nav-left">
//           <div className="nav-logo"></div>
//           <div className="nav-title">Hemophilia Diagnosis Application</div>
//         </div>

//         {/* DESKTOP BUTTONS */}
//         <div className="nav-right">
//           <button className="nav-btn home" onClick={handleHome}>
//             Home
//           </button>

//           <button className="nav-btn logout" onClick={handleLogout}>
//             Logout
//           </button>
//         </div>

//         {/* MOBILE HAMBURGER */}
//         <div
//           className="mobile-menu-icon"
//           onClick={() => setMenuOpen(!menuOpen)}
//         >
//           ☰
//         </div>

//       </header>

//       {/* MOBILE MENU */}
//       {menuOpen && (
//         <div className="mobile-menu">
//           <button onClick={handleHome}>Home</button>
//           <button onClick={handleLogout}>Logout</button>
//         </div>
//       )}

//       <main className="app-main">
//         <Outlet />
//       </main>

//       <footer className="app-footer">
//         <span>
//           This platform provides screening guidance only and does not replace
//           medical diagnosis or care from a qualified professional.
//         </span>
//       </footer>

//       <AskChatWidget />

// <style>{`

// html,body{
// margin:0;
// padding:0;
// width:100%;
// height:100%;
// background:transparent;
// }

// *{
// box-sizing:border-box;
// }

// .app-root{
// min-height:100vh;
// display:flex;
// flex-direction:column;
// }

// /* NAVBAR */

// .app-header{
// width:100%;
// display:flex;
// justify-content:space-between;
// align-items:center;
// padding:18px 60px;
// background:#0492c2;
// }

// .nav-left{
// display:flex;
// align-items:center;
// gap:10px;
// }

// .nav-logo{
// font-size:22px;
// }

// .nav-title{
// font-size:20px;
// font-weight:600;
// color:white;
// }

// /* DESKTOP BUTTONS */

// .nav-right{
// display:flex;
// gap:15px;
// }

// .nav-btn{
// padding:8px 20px;
// border-radius:20px;
// border:none;
// cursor:pointer;
// transition:0.3s;
// }

// .nav-btn.home{
// background:rgba(255,255,255,0.25);
// color:white;
// }

// .nav-btn.logout{
// background:linear-gradient(90deg,#4a7dfc,#5f8dff);
// color:white;
// }

// /* MOBILE MENU ICON */

// .mobile-menu-icon{
// display:none;
// font-size:28px;
// color:white;
// cursor:pointer;
// }

// /* MOBILE MENU */

// .mobile-menu{
// display:none;
// }

// /* MAIN */

// .app-main{
// flex:1;
// width:100%;
// }

// /* FOOTER */

// .app-footer{
// width:100%;
// padding:12px 20px;
// font-size:12px;
// text-align:center;
// color: black;
// }

// /* MOBILE */

// @media (max-width:768px){

// .app-header{
// padding:14px 18px;
// }

// .nav-title{
// font-size:14px;
// max-width:200px;
// }

// .nav-right{
// display:none;
// }

// .mobile-menu-icon{
// display:block;
// }

// .mobile-menu{
// display:flex;
// flex-direction:column;
// background:#0492c2;
// padding:10px 20px;
// }

// /* MENU BUTTON */

// .mobile-menu button{
// border:none;
// background:transparent;
// color:white;
// padding:14px 16px;
// font-size:16px;
// text-align:left;
// cursor:pointer;
// transition:all 0.25s ease;
// border-radius:8px;
// width:100%;
// }

// /* HOVER (DESKTOP) */

// .mobile-menu button:hover{
// background:rgba(255,255,255,0.2);
// padding-left:20px;
// }

// /* TAP EFFECT (MOBILE) */

// .mobile-menu button:active{
// background:rgba(255,255,255,0.3);
// }

// }

// `}</style>

//     </div>
//   );
// };

// export default Layout;

import React, { useState, useEffect } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import AskChatWidget from "./AskChatWidget";
import api from "../apiClient";

const Layout = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  // ✅ NEW: profile state
  const [profile, setProfile] = useState({});

  // ✅ NEW: fetch profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/profile/patient-profile");
        setProfile(res.data);
        localStorage.setItem("profile", JSON.stringify(res.data));
      } catch (err) {
        console.log(err);
      }
    };

    fetchProfile();
  }, []);

  const handleHome = () => {
    navigate("/awareness");
    setMenuOpen(false);
  };

  const handleUpdate = () => {
    navigate("/register/profile");
    setMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    navigate("/");
    setMenuOpen(false);
  };

  return (
    <div className="app-root">

      {/* NAVBAR */}
      <header className="app-header">

        <div className="nav-left">
          <div className="nav-logo"></div>
          <div className="nav-title">Hemophilia Diagnosis Application</div>
        </div>

        {/* ✅ NEW: USER INFO */}
        

        {/* DESKTOP BUTTONS */}
        <div className="nav-right">
          <button className="nav-btn home" onClick={handleHome}>
            Home
          </button>

          {/* ✅ NEW BUTTON */}
          <button className="nav-btn home" onClick={handleUpdate}>
            Update Profile
          </button>

          <button className="nav-btn logout" onClick={handleLogout}>
            Logout
          </button>
          <div style={{ color: "white", fontSize: "16px" , marginTop:"3px"}}>
          {profile.fullName && (
            <>
              {profile.fullName} | ID: {profile.patientId}
            </>
          )}
        </div>
        </div>

        {/* MOBILE HAMBURGER */}
        <div
          className="mobile-menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>

      </header>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="mobile-menu">
          <button onClick={handleHome}>Home</button>

          {/* ✅ NEW */}
          <button onClick={handleUpdate}>Update Profile</button>

          <button onClick={handleLogout}>Logout</button>
        </div>
      )}

      <main className="app-main">
        <Outlet />
      </main>

      <footer className="app-footer">
        <span>
          This platform provides screening guidance only and does not replace
          medical diagnosis or care from a qualified professional.
        </span>
      </footer>

      {/* <AskChatWidget /> */}

<style>{`
html, body {
  margin: 0;
  padding: 0;

  width: 100%;
  height: 100vh;

  overflow-x: hidden;   /* 🔥 removes side white gap */
}

*{
box-sizing:border-box;
}

.app-root{
min-height:100vh;
display:flex;
flex-direction:column;
}

.app-header{
width:100%;
display:flex;
justify-content:space-between;
align-items:center;
padding:18px 60px;
background:#0492c2;
}

.nav-left{
display:flex;
align-items:center;
gap:10px;
}

.nav-logo{
font-size:22px;
}

.nav-title{
font-size:20px;
font-weight:600;
color:white;
}

.nav-right{
display:flex;
gap:15px;
}

.nav-btn{
padding:8px 20px;
border-radius:20px;
border:none;
cursor:pointer;
transition:0.3s;
}

.nav-btn.home{
background:rgba(255,255,255,0.25);
color:white;
}

.nav-btn.logout{
background:linear-gradient(90deg,#4a7dfc,#5f8dff);
color:white;
}

.mobile-menu-icon{
display:none;
font-size:28px;
color:white;
cursor:pointer;
}

.mobile-menu{
display:none;
}

.app-main{
flex:1;
width:100%;
}

.app-footer{
width:100%;
padding:12px 20px;
font-size:12px;
text-align:center;
color: black;
}

@media (max-width:768px){

.app-header{
padding:14px 18px;
}

.nav-title{
font-size:14px;
max-width:200px;
}

.nav-right{
display:none;
}

.mobile-menu-icon{
display:block;
}

.mobile-menu{
display:flex;
flex-direction:column;
background:#0492c2;
padding:10px 20px;
}

.mobile-menu button{
border:none;
background:transparent;
color:white;
padding:14px 16px;
font-size:16px;
text-align:left;
cursor:pointer;
border-radius:8px;
width:100%;
}

.mobile-menu button:hover{
background:rgba(255,255,255,0.2);
padding-left:20px;
}

.mobile-menu button:active{
background:rgba(255,255,255,0.3);
}

}
`}</style>

    </div>
  );
};

export default Layout;