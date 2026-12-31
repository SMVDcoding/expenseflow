import { useEffect, useState } from "react";
import { Outlet } from "react-router";
import { Plus } from "lucide-react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import AddTransactionModal from "../transactions/AddTransactionModal";
import {
  fetchTransactions,
  createTransaction,
  updateTransaction,
  removeTransaction,
} from "../../api/transactions";
export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [modal, setModal] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [actionError, setActionError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    fetchTransactions()
      .then((data) => {
        if (!ignore) setTransactions(data);
      })
      .catch(() => {
        if (!ignore) setLoadError("Could not load your transactions.");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  const retry = () => {
    setLoading(true);
    setLoadError("");
    setReloadKey((key) => key + 1);
  };

  const saveTransaction = async (details) => {
    if (modal === "new") {
      const saved = await createTransaction(details);
      setTransactions((previous) => [saved, ...previous]);
    } else {
      const saved = await updateTransaction(modal._id, details);
      setTransactions((previous) =>
        previous.map((item) => (item._id === saved._id ? saved : item))
      );
    }
  };

  const deleteTransaction = async (id) => {
    if (!window.confirm("Delete this transaction?")) return;
    setActionError("");
    try {
      await removeTransaction(id);
      setTransactions((previous) => previous.filter((item) => item._id !== id));
    } catch {
      setActionError("Could not delete the transaction. Please try again.");
    }
  };
  let content = (
    <Outlet
      context={{ transactions, deleteTransaction, editTransaction: setModal }}
    />
  );
  if (loading)
    content = <p className="text-slate-500">Loading transactions...</p>;
  else if (loadError) {
    content = (
      <div className="text-rose-600">
        {loadError}{" "}
        <button onClick={retry} className="font-semibold underline">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="lg:pl-64">
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="p-4 lg:p-8">
          <div className="mb-4 flex justify-end">
            <button
              onClick={() => setModal("new")}
              disabled={loading || Boolean(loadError)}
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              <Plus className="h-4 w-4" /> Add Transaction
            </button>
          </div>
          {actionError && <p className="mb-4 text-rose-600">{actionError}</p>}
          {content}
        </main>
      </div>
      {modal && (
        <AddTransactionModal
          transaction={modal === "new" ? undefined : modal}
          onClose={() => setModal(null)}
          onSave={saveTransaction}
        />
      )}
    </div>
  );
}
