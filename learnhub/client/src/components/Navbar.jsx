import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function Navbar() {
  return (
    <div className="flex justify-between items-center px-10 py-5 bg-white shadow-sm sticky top-0 z-50">

      <div className="flex items-center gap-2">
        <img src={logo} className="w-10" />
        <h1 className="text-xl font-bold">
          <span className="text-yellow-500">Learn</span>
          <span className="text-purple-600">Hub</span>
        </h1>
      </div>

      <div className="flex items-center gap-8">
        <Link to="/login">Log in</Link>
        <Link to="/register" className="bg-purple-600 text-white px-5 py-2 rounded-lg">
          Sign up
        </Link>
      </div>

    </div>
  );
}

export default Navbar;