import { Menu } from "lucide-react";

const Navbar = ({ onMenuClick }) => {
  return (
    <header className="h-14 bg-[#FCFBF7] border-b border-[#0F1E33]/10 px-4 flex items-center md:hidden">
      {/* Hamburger button only visible on small screens */}
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Open sidebar"
        className="p-2 rounded-lg text-[#0F1E33] hover:bg-[#F4F0E8]"
      >
        <Menu className="h-5 w-5" />
      </button>
    </header>
  );
};

export default Navbar;
