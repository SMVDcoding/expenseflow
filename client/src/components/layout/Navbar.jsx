import { useLocation } from "react-router";
import { Menu } from "lucide-react";
import { navItems } from "../../utils/navItems";

export default function Navbar({ onMenuClick }) {
  const { pathname } = useLocation();
  const current = navItems.find((item) => item.path === pathname);

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-3 border-b border-slate-200 bg-white px-4 lg:px-8">
      <button
        onClick={onMenuClick}
        className="lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-6 w-6" />
      </button>
      <h1 className="text-lg font-semibold">
        {current ? current.label : "ExpenseFlow"}
      </h1>
    </header>
  );
}
