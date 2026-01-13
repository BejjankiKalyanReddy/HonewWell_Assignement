import { useEffect, useState } from "react";
import { getQuotes, updateQuote } from "../services/api";

export default function AdminPanel() {
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    getQuotes().then(setQuotes);
  }, []);

  const act = async (id, status) => {
    await updateQuote(id, { status });
    setQuotes((q) => q.map((x) => (x.id === id ? { ...x, status } : x)));
  };

  return (
    <div className="container">
      <h1>Admin – Quotes</h1>

      {quotes.map((q) => (
        <div key={q.id} className="card" style={{ marginBottom: 16 }}>
          <strong>{q.name}</strong> — {q.phone}
          <br />
          <span className={`badge ${q.status}`}>{q.status}</span>
          <p>{q.location}</p>
          <button className="success" onClick={() => act(q.id, "APPROVED")}>
            Approve
          </button>
          <button
            className="danger"
            onClick={() => act(q.id, "REJECTED")}
            style={{ marginLeft: 10 }}
          >
            Reject
          </button>
        </div>
      ))}
    </div>
  );
}
