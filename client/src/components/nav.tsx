import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <nav className="fixed bg-background/30 backdrop-blur-xs border-2 rounded-md bottom-4 flex w-fit mx-auto px-4 py-2 z-50 inset-x-0 justify-center text-xl space-x-6">
      <Link
        to="/create"
        className="hover:scale-110 hover:text-primary transition duration-300 ease-in-out"
      >
        <span>Create</span>
      </Link>
      <Link
        to="/feed"
        className="hover:scale-110 hover:text-primary transition duration-300 ease-in-out"
      >
        Explore
      </Link>
      <Link
        to="/profile"
        className="hover:scale-110 hover:text-primary transition duration-300 ease-in-out"
      >
        Profile
      </Link>
    </nav>
  );
}
