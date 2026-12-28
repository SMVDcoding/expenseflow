import { LayoutDashboard, ArrowLeftRight, PiggyBank, User } from "lucide-react";

export const navItems = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard },
  { path: "/transactions", label: "Transactions", icon: ArrowLeftRight },
  { path: "/budgets", label: "Budgets", icon: PiggyBank },
  { path: "/profile", label: "Profile", icon: User },
];
