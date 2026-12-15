import "./Header.css";

function Header() {
  return (
    <div className="Header">
      <div className="Header-left">
        <img className="Header-logo" src="/swiggy-1.svg" alt="Swiggy logo" />
        <span className="Header-location">Others</span>
      </div>

      <div className="Header-nav">
        <div className="Header-item">
          <img className="Header-icon" src="/icons/corporate.png" alt="" />
          <a className="Header-nav-item" href="">Swiggy Corporate</a>
        </div>

        <div className="Header-item">
          <img className="Header-icon" src="/icons/search.png" alt="" />
          <a className="Header-nav-item" href="">Search</a>
        </div>

        <div className="Header-item">
          <img className="Header-icon" src="/icons/offers.png" alt="" />
          <a className="Header-nav-item" href="">Offers</a>
        </div>

        <div className="Header-item">
          <img className="Header-icon" src="/icons/help.png" alt="" />
          <a className="Header-nav-item" href="">Help</a>
        </div>

        <div className="Header-item">
          <img className="Header-icon" src="/icons/signin.png" alt="" />
          <a className="Header-nav-item" href="">Sign In</a>
        </div>

        
      </div>
    </div>
  );
}

export default Header;