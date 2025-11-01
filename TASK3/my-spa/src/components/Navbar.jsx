import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full bg-white/10 backdrop-blur-md text-white py-4 px-8 flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-bold tracking-wide">🦉 Owl AI</h1>
      <div className="space-x-6 text-lg">
        <Link to="/" className="hover:text-yellow-300 transition">Home</Link>
        <Link to="/users" className="hover:text-yellow-300 transition">Users</Link>
        <Link to="/about" className="hover:text-yellow-300 transition">About</Link>
      </div>
    </nav>
  );
}
