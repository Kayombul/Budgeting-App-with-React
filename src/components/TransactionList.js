import React from "react";

function TransactionList({ transactions }) {
  return (
    <ul className="transaction-list">
      {transactions.map((t) => (
        <li key={t.id} className={t.amount > 0 ? "plus" : "minus"}>
          {t.text}{" "}
          <span>
            {t.amount > 0 ? "+" : ""}
            {t.amount}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default TransactionList;
