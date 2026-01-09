import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Row, Col } from "react-bootstrap";
const Navbar = () => {
  const [menuItems, setMenuItems] = useState([]);
  useEffect(() => {
    // Fetch menu items from the backend
    fetch("/api/menu/get-menus")
      .then((response) => response.json())
      .then((data) => setMenuItems(data)) // Assuming the data contains id, name, urlmenu, and submenus
      .catch((error) => console.log(error)); // Handle any errors
  }, []);
  return (
    <div>
    <nav
      className="navbar navbar-expand-lg navbar-light"
      style={{
        backgroundColor: "#000000", // Black background color
        padding: "10px 20px", // Reduce the padding for a smaller navbar
      }}
    >
      <Row style={{ width: "100%" }} className="align-items-center">
        <Col span={3}>
       
          {/* Add the logo image */}
          <img
            src="/image.png"
            alt="MyApp Logo"
            className="me-2"
            style={{
              width: "300px", // Logo adjusts to parent container width
              maxWidth: "400px", // Restrict maximum size
              height: "80px", // Maintain aspect ratio
              objectFit: "contain",
            }}         
             />
        </Col>
        <Col xs={6} sm={9} className="mt-3 text-align-center">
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
        <div className="collapse navbar-collapse" id="navbarNav">
        <ul
                className="navbar-nav ms-auto d-flex align-items-center" // Aligns menu items to the right
                style={{ gap: "50px",paddingRight: "50px" }} // Adds space from the right edge
              >            
            {menuItems.map((item) => (
              <li
                className={`nav-item ${
                  item.submenus && item.submenus.length > 0 ? "dropdown" : ""
                }`}
                key={item.id}
              >
                {item.submenus && item.submenus.length > 0 ? (
                  <>
                    {/* Root Menu */}
                    <Link
                      className="nav-link text-white d-inline"
                      to={item.urlmenu}
                    >
                      {item.name}
                    </Link>
                    {/* Dropdown Toggle */}
                    <a
                      href="#"
                      className="nav-link dropdown-toggle d-inline text-white"
                      id={`dropdown-${item.id}`}
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    ></a>
                    {/* Dropdown Menu */}
                    <ul
                      className="dropdown-menu"
                      aria-labelledby={`dropdown-${item.id}`}
                    >
                      {item.submenus.map((submenu) => (
                        <li key={submenu.id}>
                          <Link className="dropdown-item" to={submenu.url}>
                            {submenu.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  // Root Menu without Dropdown
                  <Link className="nav-link text-white" to={item.urlmenu}>
                    {item.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
        </Col>
        </Row>
    </nav>
    </div>
  );
};
export default Navbar;