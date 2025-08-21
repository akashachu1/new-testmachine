import "./Landingpage.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import image from "../../images/Frame.png"
import { Link } from "react-router-dom";


function Landingpage() {
  return (
    <div className="landingpage">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark px-4">
        <div className="container-fluid">
          {/* Logo */}
          <a className="navbar-brand fw-bold" href="#">
            <img src={image} className="logo" />
           

          </a>

          {/* Mobile toggle */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Links */}
          <div
            className="collapse navbar-collapse justify-content-end"
            id="navbarNav"
          >
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link active" href="#">
                  HOME
                </a>
              </li>
              <li className="nav-item">
                <Link to="/menu" className="nav-link">
                MENU    
                </Link>
               
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  MAKE A RESERVATION
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  CONTACT US
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Landingpage;
