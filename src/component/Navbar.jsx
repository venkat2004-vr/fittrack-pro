import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

  return (

    <nav className="navbar">

      <h2 className="logo">
        FitTrack Pro 💪
      </h2>

      <ul className="nav-links">

        <li>
          <Link to="/home">Home</Link>
        </li>

        <li>
          <Link to="/About">About</Link>
        </li>

        <li>
          <Link to="/Training">Training</Link>
        </li>

        <li>
          <Link to="/Diet">Diet</Link>
        </li>

        <li>
          <Link to="/Nutrition">Nutrition</Link>
        </li>

        <li>
          <Link to="/">Logout</Link>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;