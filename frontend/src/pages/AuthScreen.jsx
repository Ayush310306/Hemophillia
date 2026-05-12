// // import React, { useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import api from "../apiClient";

// // const AuthScreen = () => {
// //   const [mode, setMode] = useState("login");
// //   const [fullName, setFullName] = useState("");
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState("");
// //   const navigate = useNavigate();

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setError("");
// //     setLoading(true);

// //     try {
// //       const endpoint = mode === "login" ? "/auth/login" : "/auth/register";
// //       const payload =
// //         mode === "login"
// //           ? { email, password }
// //           : { fullName, email, password };

// //       const res = await api.post(endpoint, payload);

// //       if (mode === "login") {
// //         localStorage.setItem("authToken", res.data.token);
// //         navigate("/consent");
// //       } else {
// //         setMode("login");
// //         setPassword("");
// //       }
// //     } catch (err) {
// //       setError(err.response?.data?.message || "Something went wrong");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <div className="page">
// //       <div className="card">

// //         {/* LEFT FORM */}
// //         <div className="left">
// //           <h1>{mode === "login" ? "Login" : "Create Account"}</h1>
// //           <p className="subtitle">
// //             AI-Based Hemophilia Detection Platform
// //           </p>

// //           <form onSubmit={handleSubmit}>
// //             {mode === "register" && (
// //               <input
// //                 type="text"
// //                 placeholder="Full Name"
// //                 value={fullName}
// //                 onChange={(e) => setFullName(e.target.value)}
// //                 required
// //               />
// //             )}

// //             <input
// //               type="email"
// //               placeholder="Email"
// //               value={email}
// //               onChange={(e) => setEmail(e.target.value)}
// //               required
// //             />

// //             <input
// //               type="password"
// //               placeholder="Password"
// //               value={password}
// //               onChange={(e) => setPassword(e.target.value)}
// //               required
// //             />

// //             {error && <div className="error">{error}</div>}

// //             <button className="main-btn" type="submit" disabled={loading}>
// //               {loading
// //                 ? "Please wait..."
// //                 : mode === "login"
// //                 ? "Login"
// //                 : "Register"}
// //             </button>
// //           </form>

// //           <p className="toggle-text">
// //             {mode === "login"
// //               ? "Don’t have an account?"
// //               : "Already have an account?"}{" "}
// //             <span onClick={() => setMode(mode === "login" ? "register" : "login")}>
// //               {mode === "login" ? "Register" : "Login"}
// //             </span>
// //           </p>
// //         </div>

// //         {/* RIGHT IMAGE */}
// //         <div className="right">
// //           <div className="curve"></div>
// //           <img src="/images/login-hero.png" alt="illustration" />
// //         </div>
// //       </div>

// //       <style>{`
// //           .page {
// //             min-height: 100vh;
// //             width: 100%;
// //             display: flex;
// //             align-items: center;
// //             justify-content: center;
// //             background-image: url('/images/login-bg.png');
// //             background-size: cover;
// //             background-position: center;
// //             background-repeat: no-repeat;
// //           }

// //           .card {
// //             width: 1400px;        /* bigger */
// //             max-width: 60vw;
// //             height: 650px;
// //             background: rgba(255,255,255,0.97);
// //             border-radius: 32px;
// //             display: flex;
// //             overflow: hidden;
// //             box-shadow: 0 60px 150px rgba(0,0,0,0.18);
// //           }

// //           .left {
// //             width: 60%;
// //             padding: 90px 110px;   /* balanced spacing */
// //             display: flex;
// //             flex-direction: column;
// //             justify-content: center;
// //           }

// //           .left h1 {
// //             font-size: 32px;       /* smaller like reference */
// //             font-weight: 600;
// //             color: #163b63;
// //             margin-bottom: 10px;
// //           }

// //           .subtitle {
// //             font-size: 16px;
// //             color: #6c8aa8;
// //             margin-bottom: 40px;
// //           }

// //           input {
// //             width: 100%;
// //             padding: 14px 16px;
// //             margin-bottom: 18px;
// //             border-radius: 8px;
// //             border: 1px solid #d8e3f2;
// //             background: #f9fbff;
// //             font-size: 16px;
// //             outline: none;
// //             transition: 0.2s ease;
// //           }

// //           input:focus {
// //             border-color: #4a7dfc;
// //             background: #ffffff;
// //           }

// //           .main-btn {
// //             margin-top: 10px;
// //             padding: 14px;
// //             width: 100%;
// //             border-radius: 8px;
// //             font-size: 16px;
// //             background: linear-gradient(90deg, #4a7dfc, #5f8dff);
// //             border: none;
// //             color: white;
// //             cursor: pointer;
// //             transition: 0.2s ease;
// //           }

// //           .main-btn:hover {
// //             transform: translateY(-2px);
// //             box-shadow: 0 10px 25px rgba(74,125,252,0.3);
// //           }

// //           .toggle-text {
// //             margin-top: 20px;
// //             font-size: 13px;
// //             text-align: center;
// //             color: #6c8aa8;
// //           }

// //           .toggle-text span {
// //             color: #4a7dfc;
// //             font-weight: 600;
// //             cursor: pointer;
// //           }
                    

// //           .right {
// //             width: 55%;
// //             position: relative;
// //             display: flex;
// //             align-items: center;
// //             justify-content: center;
// //             background: linear-gradient(135deg, #d9ecff, #c3e0ff);
// //           }

// //           .curve {
// //             position: absolute;
// //             left: -110px;
// //             top: 0;
// //             bottom: 0;
// //             width: 260px;
// //             background: white;
// //             border-radius: 0 100% 100% 0;
// //           }

// //           .right img {
// //             width: 1850px;     /* BIGGER IMAGE */
// //             max-width: 95%;
// //             height: auto;
// //             z-index: 2;
// //             margin-left: 100px; /* more spacing from curve */
// //           }

// //           @media (max-width: 900px) {

// //   .page{
// //     padding:20px;
// //     align-items:flex-start;
// //   }

// //   .card{
// //     flex-direction:column;
// //     width:100%;
// //     max-width:420px;
// //     height:auto;
// //     border-radius:24px;
// //     margin:auto;
// //   }

// //   .right{
// //     display:none; /* hide illustration on mobile */
// //   }

// //   .left{
// //     width:100%;
// //     padding:40px 28px;
// //     align-items:center;
// //   }

// //   .left h1{
// //     font-size:28px;
// //     text-align:center;
// //     margin-bottom:8px;
// //   }

// //   .subtitle{
// //     text-align:center;
// //     font-size:14px;
// //     margin-bottom:30px;
// //   }

// //   input{
// //     width:100%;
// //     max-width:320px;
// //     padding:14px;
// //     font-size:15px;
// //     border-radius:10px;
// //   }

// //   .main-btn{
// //     width:100%;
// //     max-width:320px;
// //     padding:14px;
// //     font-size:16px;
// //     border-radius:10px;
// //   }

// //   .toggle-text{
// //     font-size:14px;
// //     text-align:center;
// //     margin-top:20px;
// //   }

// // }

// //         `}</style>
// //     </div>
// //   );
// // };

// // export default AuthScreen;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../apiClient";

const AuthScreen = () => {
  const [mode, setMode] = useState("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const endpoint = mode === "login" ? "/auth/login" : "/auth/register";
      const payload =
        mode === "login"
          ? { email, password }
          : { fullName, email, password };

      const res = await api.post(endpoint, payload);

      // ✅ LOGIN FLOW UPDATED
      if (mode === "login") {
  const token = res.data.token;

  // save token
  localStorage.setItem("authToken", token);

  // set header
  api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

  try {
    // try fetching profile
    await api.get("/profile/patient-profile");

    // ✅ existing user
    navigate("/awareness");

  } catch (err) {
    console.log("PROFILE ERROR:", err);

    // ❗ IMPORTANT: always fallback
    navigate("/consent");
  }


      } else {
        // ✅ After register → go to login
        setMode("login");
        setPassword("");
      }

    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="card">

        {/* LEFT FORM */}
        <div className="left">
          <h1>{mode === "login" ? "Login" : "Create Account"}</h1>
          <p className="subtitle">
            AI-Based Hemophilia Detection Platform
          </p>

          <form onSubmit={handleSubmit}>
            {mode === "register" && (
              <input
                type="text"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            )}

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && <div className="error">{error}</div>}

            <button className="main-btn" type="submit" disabled={loading}>
              {loading
                ? "Please wait..."
                : mode === "login"
                ? "Login"
                : "Register"}
            </button>
          </form>

          <p className="toggle-text">
            {mode === "login"
              ? "Don’t have an account?"
              : "Already have an account?"}{" "}
            <span onClick={() => setMode(mode === "login" ? "register" : "login")}>
              {mode === "login" ? "Register" : "Login"}
            </span>
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="right">
          <div className="curve"></div>
          <img src="/images/login-hero.png" alt="illustration" />
        </div>
      </div>

      {/* ⚠️ STYLING SAME (UNCHANGED) */}
            <style>{`
          .page {
            min-height: 100vh;
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            background-image: url('/images/login-bg.png');
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;
          }

          .card {
            width: 1400px;        /* bigger */
            max-width: 60vw;
            height: 650px;
            background: rgba(255,255,255,0.97);
            border-radius: 32px;
            display: flex;
            overflow: hidden;
            box-shadow: 0 60px 150px rgba(0,0,0,0.18);
          }

          .left {
            width: 60%;
            padding: 90px 110px;   /* balanced spacing */
            display: flex;
            flex-direction: column;
            justify-content: center;
          }

          .left h1 {
            font-size: 32px;       /* smaller like reference */
            font-weight: 600;
            color: #163b63;
            margin-bottom: 10px;
          }

          .subtitle {
            font-size: 16px;
            color: #6c8aa8;
            margin-bottom: 40px;
          }

          input {
            width: 100%;
            padding: 14px 16px;
            margin-bottom: 18px;
            border-radius: 8px;
            border: 1px solid #d8e3f2;
            background: #f9fbff;
            font-size: 16px;
            outline: none;
            transition: 0.2s ease;
          }

          input:focus {
            border-color: #4a7dfc;
            background: #ffffff;
          }

          .main-btn {
            margin-top: 10px;
            padding: 14px;
            width: 100%;
            border-radius: 8px;
            font-size: 16px;
            background: linear-gradient(90deg, #4a7dfc, #5f8dff);
            border: none;
            color: white;
            cursor: pointer;
            transition: 0.2s ease;
          }

          .main-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 25px rgba(74,125,252,0.3);
          }

          .toggle-text {
            margin-top: 20px;
            font-size: 13px;
            text-align: center;
            color: #6c8aa8;
          }

          .toggle-text span {
            color: #4a7dfc;
            font-weight: 600;
            cursor: pointer;
          }
                    

          .right {
            width: 55%;
            position: relative;
            display: flex;
            
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, #d9ecff, #c3e0ff);
          }

          .curve {
            position: absolute;
            left: -110px;
            top: 0;
            bottom: 0;
            width: 260px;
            background: white;
            border-radius: 0 100% 100% 0;
          }

          .right img {
            width: 1850px;     /* BIGGER IMAGE */
            max-width: 95%;
            height: auto;
            margin-right : 50px;
            z-index: 2;
            margin-left: 100px; /* more spacing from curve */
          }

          @media (max-width: 900px) {

  .page{
    padding:20px;
    align-items:flex-start;
  }

  .card{
    flex-direction:column;
    width:100%;
    max-width:420px;
    height:auto;
    border-radius:24px;
    margin:auto;
  }

  .right{
    display:none; /* hide illustration on mobile */
  }

  .left{
    width:100%;
    padding:40px 28px;
    align-items:center;
  }

  .left h1{
    font-size:28px;
    text-align:center;
    margin-bottom:8px;
  }

  .subtitle{
    text-align:center;
    font-size:14px;
    margin-bottom:30px;
  }

  input{
    width:100%;
    max-width:320px;
    padding:14px;
    font-size:15px;
    border-radius:10px;
  }

  .main-btn{
    width:100%;
    max-width:320px;
    padding:14px;
    font-size:16px;
    border-radius:10px;
  }

  .toggle-text{
    font-size:14px;
    text-align:center;
    margin-top:20px;
  }

}

        `}</style>
    </div>
  );
};

export default AuthScreen;
