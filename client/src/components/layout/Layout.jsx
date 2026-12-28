import { useState } from "react";
import { Outlet } from "react-router";
import { Plus } from "lucide-react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import AddTransactionModal from "../transactions/AddTransactionModal";
import { mockTransactions } from "../../data/mockTransactions";

export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [transactions, setTransactions] = useState(mockTransactions);

  const addTransaction = (data) => {
    setTransactions((previous) => [
      { ...data, _id: Date.now().toString() },
      ...previous,
    ]);
  };

  const deleteTransaction = (id) => {
    if (window.confirm("Delete this transaction?")) {
      setTransactions((previous) => previous.filter((item) => item._id !== id));
    }
  };

  return (
    <div className="min-h-screen">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="lg:pl-64">
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="p-4 lg:p-8">
          <div className="mb-4 flex justify-end">
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" /> Add Transaction
            </button>
          </div>
          <Outlet context={{ transactions, deleteTransaction }} />
        </main>
      </div>
      {isModalOpen && (
        <AddTransactionModal
          onClose={() => setIsModalOpen(false)}
          onAdd={addTransaction}
        />
      )}
    </div>
  );
}
