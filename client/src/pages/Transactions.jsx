import { useOutletContext } from "react-router";
import TransactionList from "../components/transactions/TransactionList";

export default function Transactions() {
  const { transactions, deleteTransaction } = useOutletContext();
  return (
    <TransactionList transactions={transactions} onDelete={deleteTransaction} />
  );
}
