// import { Routes, Route } from "react-router-dom";

// import Header from "./components/compound/Header";
// import Footer from "./components/compound/Footer";

// import Home from "./routes/Home";
// import About from "./routes/About";
// import Contact from "./routes/Contact";
// import Woods from "./routes/Woods/pages";
// import CMS from "./routes/cms";
// import Login from "./routes/login";

// function App() {
//   return (
//     <>
//       <Header />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/woods" element={<Woods />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route path="/cms" element={<CMS />} />
//         <Route path="/login" element={<Login />} />
//       </Routes>

//       <Footer />
//     </>
//   );
// }

// export default App;

import { Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/compound/Header";
import Footer from "./components/compound/Footer";

import Home from "./routes/Home";
import About from "./routes/About";
import Contact from "./routes/Contact";
import Woods from "./routes/Woods/pages";
import CMS from "./routes/cms";
import Login from "./routes/login";

function App() {
  const token = localStorage.getItem("token");

  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/woods" element={<Woods />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Route */}
        <Route
          path="/cms"
          element={token ? <CMS /> : <Navigate to="/login" replace />}
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;