// import { useState } from "react";
// // import { useNavigate } from "react-router-dom";


// const Login = () => {
//     const [email, setEmail] = useState(null)
//     const [password, setPassword] = useState(null)
// //  const navigate = useNavigate();

//     const handleLogin = async () => {
//         try {
//             const raw = {
//                 email: email,
//                 password: password,

//             };

//             const response = await fetch("https://mywoods-api.onrender.com/api/auth/login", {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify(raw),
//             });

//             if (!response.ok) {
//                 throw new Error(`HTTP error! Status: ${response.status}`);
//             }

//             const result = await response.json();

//             localStorage.setItem("token",result?.token)
//             window.location.reload(true);
//             // navigate("/");
//             console.log(result);

//         } catch (error) {
//             console.error("Error:", error);
//         }
//     }

//     return (
//         <>
//             <label>Email</label>
//             <input type="text" onChange={(e) => setEmail(e.target.value)} />
//             <label>Password</label>
//             <input type="password" onChange={(e) => setPassword(e.target.value)} />
//             <button onClick={() => handleLogin()}>Login</button>
//         </>
//     )
// }

// export default Login;
import { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const response = await fetch(
        "https://mywoods-backend-oxmp.onrender.com/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const result = await response.json();

      if (response.ok) {
        localStorage.setItem("token", result.token);
        alert("Login Successful");
        window.location.href = "/";
      } else {
        alert(result.error || "Login Failed");
      }
    } catch (err) {
      console.log(err);
      alert("Server Error");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <h1>Welcome Back 👋</h1>
        <p>Login to MyWoods</p>

        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>
          Login
        </button>

      </div>
    </div>
  );
};

export default Login;