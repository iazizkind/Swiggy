import { Link } from "react-router";
import "./Header.css";

function Header() {
  return (
    <div className="Header">
      <div className="Header-left">
        <Link to="/">
          <img className="Header-logo" src="/swiggy-1.svg" alt="Swiggy logo" />
        </Link>
        <span className="Header-location">Others</span>
      </div>

      <div className="Header-nav">
        <div className="Header-item">
          <img className="Header-icon" src="/icons/corporate.png" alt="" />
          <span className="Header-nav-item">Swiggy Corporate</span>
        </div>

        <div className="Header-item">
          <img className="Header-icon" src="/icons/search.png" alt="" />
          <span className="Header-nav-item">Search</span>
        </div>

        <div className="Header-item">
          <img className="Header-icon" src="/icons/offers.png" alt="" />
          <span className="Header-nav-item">Offers</span>
        </div>

        <div className="Header-item">
          <img className="Header-icon" src="/icons/help.png" alt="" />
          <span className="Header-nav-item">Help</span>
        </div>

        <div className="Header-item">
          <img className="Header-icon" src="/icons/signin.png" alt="" />
          <span className="Header-nav-item">Sign In</span>
        </div>

        <Link to="/about" className="Header-item">
          <span className="Header-nav-item">About</span>
        </Link>

        <Link to="/cart" className="Header-item">
          <span className="Header-nav-item">Cart (0)</span>
        </Link>
      </div>
    </div>
  );
}

export default Header;