import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Login from "./pages/Login";
import Home from "./pages/Home";
import About from "./pages/About";
import Training from "./pages/Training";
import Diet from "./pages/Diet";
import Nutrition from "./pages/Nutrition";

import Navbar from "./component/Navbar";

function Layout() {

  const location = useLocation();

  return (

    <>

      {/* Hide navbar only in login page */}
      {
        location.pathname !== "/" && <Navbar />
      }

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/home" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/training" element={<Training />} />

        <Route path="/diet" element={<Diet />} />

        <Route path="/nutrition" element={<Nutrition />} />

      </Routes>

    </>

  );
}

function App() {

  return (

    <BrowserRouter>

      <Layout />

    </BrowserRouter>
  );
}

export default App;