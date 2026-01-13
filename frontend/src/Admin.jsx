import { useEffect, useState } from "react";
import { getQuotes, updateQuote } from "../services/api";

export default function Admin() {
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    getQuotes().then(setQuotes);
  }, []);

  const act = (id, status) =>
    updateQuote(id, { status }).then(() =>
      setQuotes((q) => q.map((x) => (x.id === id ? { ...x, status } : x)))
    );

  return quotes.map((q) => (
    <div key={q.id}>
      {q.name} — {q.status}
      <button onClick={() => act(q.id, "APPROVED")}>Approve</button>
      <button onClick={() => act(q.id, "REJECTED")}>Reject</button>
    </div>
  ));
}
