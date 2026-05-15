import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 flex justify-between items-center shadow-lg">
      
      <Link to="/">
        <h1 className="text-2xl font-extrabold cursor-pointer tracking-wide">
          Social Media
        </h1>
      </Link>

      <div className="flex gap-3">
        
        <Link to="/">
          <button className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-semibold hover:bg-gray-200 transition">
            Home
          </button>
        </Link>

        <Link to="/login">
          <button className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-semibold hover:bg-gray-200 transition">
            Login
          </button>
        </Link>

        <Link to="/register">
          <button className="bg-white text-blue-600 px-3 py-1 rounded-md text-sm font-semibold hover:bg-gray-200 transition">
            Register
          </button>
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;