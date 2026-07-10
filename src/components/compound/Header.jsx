// // import { useNavigate } from "react-router-dom";

// function Header() {
//   //  const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.clear()
//     window.location.reload(true);
//     // navigate("/login")
//   }
//   return (
//     <header className="header">
//       <div className="logo">
//         <h2>Mywoods</h2>
//       </div>

//       <nav>
//         <ul className="nav-links">
//           <li><a href="/">Home</a></li>
//           <li><a href="/about">About</a></li>
//           <li><a href="/woods">Woods</a></li>
//           <li><a href="/contact">Contact</a></li>
//           {localStorage.getItem('token') ? <li><a href="/cms">CMS</a></li> : <li><a href="/login">Login</a></li>}


//         </ul>
//       </nav>
//       {localStorage.getItem('token') ? <button className="btn" onClick={() => handleLogout()}>Logout</button> : ""}

//     </header>
//   );
// }

// export default Header;


import { Link } from "react-router-dom";

function Header() {

  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <header className="header">

      <div className="logo">
        🌳 MyWoods
      </div>

      <nav>

        <ul className="nav-links">

          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/woods">Products</Link>
          </li>

          <li>
            <Link to="/about">About</Link>
          </li>

          <li>
            <Link to="/contact">Contact</Link>
          </li>

          {token ? (
            <li>
              <Link to="/cms">Dashboard</Link>
            </li>
          ) : (
            <li>
              <Link to="/login">Login</Link>
            </li>
          )}

        </ul>

      </nav>

      {token && (
        <button className="btn" onClick={handleLogout}>
          Logout
        </button>
      )}

    </header>
  );
}

export default Header;