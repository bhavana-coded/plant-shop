import { Outlet, Link } from "react-router-dom";

function App() {
  return (
    <div>
      {/* Navbar */}
      <nav style={{ padding: "10px", backgroundColor: "#f0f0f0" }}>
        <Link to="/" style={{ marginRight: "15px" }}>Home</Link>
        <Link to="/products">Products</Link>
      </nav>

      {/* Page Content */}
      <div style={{ padding: "20px" }}>
        <Outlet />
      </div>
    </div>
  );
}

export default App;
