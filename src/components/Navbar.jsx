import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
      <Link to="/shop" style={{ marginRight: "10px" }}>Shop</Link>
      <Link to="/shop/electronics" style={{ marginRight: "10px" }}>Electronics</Link>
      <Link to="/shop/fashion">Fashion</Link>
    </nav>
  );
};

export default Navbar;
