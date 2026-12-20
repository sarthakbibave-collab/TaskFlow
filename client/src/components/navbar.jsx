import { FaBell, FaUserCircle } from "react-icons/fa";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-right">
        <FaBell className="nav-icon" />

        <div className="profile">
          <FaUserCircle />
          <span>My Profile</span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;