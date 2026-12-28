import { useOutletContext } from "react-router";
import { Wallet, TrendingUp, TrendingDown } from "lucide-react";
import SummaryCard from "../components/dashboard/SummaryCard";
import ExpenseChart from "../components/dashboard/ExpenseChart";
import CategoryChart from "../components/dashboard/CategoryChart";
import TransactionList from "../components/transactions/TransactionList";
import { getMonthlyData, getCategoryData } from "../utils/chartData";

export default function Dashboard() {
  const { transactions, deleteTransaction } = useOutletContext();

  const total = (type) =>
    transactions
      .filter((item) => item.type === type)
      .reduce((sum, item) => sum + item.amount, 0);

  const income = total("income");
  const expense = total("expense");

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <SummaryCard
          title="Total Balance"
          amount={income - expense}
          icon={Wallet}
          color="bg-indigo-50 text-indigo-600"
        />
        <SummaryCard
          title="Total Income"
          amount={income}
          icon={TrendingUp}
          color="bg-emerald-50 text-emerald-600"
        />
        <SummaryCard
          title="Total Expenses"
          amount={expense}
          icon={TrendingDown}
          color="bg-rose-50 text-rose-600"
        />
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <ExpenseChart data={getMonthlyData(transactions)} />
        <CategoryChart data={getCategoryData(transactions)} />
      </div>
      <section>
        <h2 className="mb-3 font-semibold">Recent Transactions</h2>
        <TransactionList
          transactions={transactions}
          onDelete={deleteTransaction}
          limit={5}
        />
      </section>
    </div>
  );
}
