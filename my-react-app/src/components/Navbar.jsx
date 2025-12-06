import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
// import { FaSearch, FaShoppingCart, FaUser } from "react-icons/fa";
import Logo from "../assets/logo.png";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const menuItems = [
     { title: "Books", links: ["Children Story Books", "Holy Bible", "Comics"] },
    { title: "Calendars", links: ["Calendars & Diaries"] },
    { title: "Christmas", links: ["Christmas Decorations", "Christmas Wrapping", "Traditional Foods"] },
    { title: "Mens", links: ["Shop All", "Shirts", "Trousers"] },
    { title: "Womens", links: ["Shop All", "Shirts", "Trousers"] },
    { title: "Kids", links: ["Shop All", "Shirts", "Trousers"] },
    { title: "Electronics & Machines", links: ["Shop All", "Shirts", "Trousers"] },
    { title: "Kitchen Wares", links: ["Shop All", "Shirts", "Trousers"] },
  ];

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) {
        setMenuOpen(false);
        setActiveDropdown(null);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleDropdown = (index) => {
    if (isMobile) {
      setActiveDropdown(activeDropdown === index ? null : index);
    }
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">
          <img src={Logo} alt="Logo" />
        </Link>
      </div>

      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        {menuItems.map((item, idx) => (
          <li
            key={idx}
            className={`dropdown ${activeDropdown === idx ? "open" : ""}`}
          >
            <button
              className="dropdown-toggle"
              onClick={() => toggleDropdown(idx)}
            >
              {item.title}
            </button>

            <ul
              className={`dropdown-content ${
                activeDropdown === idx ? "show" : ""
              }`}
            >
              {item.links.map((link, i) => (
                <li key={i}>
                  <Link
                    className="more-links"
                    to={`/${link.toLowerCase().rSeplace(/\s+/g, "")}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <div className="cart_Search">
        {/* <FaSearch />
        <FaShoppingCart />
        <FaUser /> */}
      </div>

      <button
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle Menu"
      >
        {menuOpen ? <span>&times;</span> : <span>&#9776;</span>}
      </button>
    </nav>
  );
};

export default Navbar;
