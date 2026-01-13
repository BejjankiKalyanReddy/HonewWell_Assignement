import { useState } from "react";
import { createQuote } from "../services/api";

export default function QuoteForm({ pkg, onClose }) {
  const [form, setForm] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const submit = async () => {
    if (!form.name || !form.phone || !form.location) {
      alert("All fields required");
      return;
    }

    const res = await createQuote({
      ...form,
      packageId: pkg.id,
      computedPrice: pkg.price,
    });

    setSubmitted(res);
  };

  if (submitted) {
    return (
      <div className="card">
        <h3>✅ Quote Submitted</h3>
        <p>Your request ID:</p>
        <strong>{submitted.id}</strong>
        <br />
        <br />
        <button className="primary" onClick={onClose}>
          Close
        </button>
      </div>
    );
  }

  return (
    <div className="card">
      <h3>{pkg.speed} Plan</h3>

      <input
        placeholder="Full Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        placeholder="Phone Number"
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />

      <input
        placeholder="Location"
        onChange={(e) => setForm({ ...form, location: e.target.value })}
      />

      <textarea
        placeholder="Notes (optional)"
        onChange={(e) => setForm({ ...form, notes: e.target.value })}
      />

      <button className="primary" onClick={submit}>
        Submit
      </button>
      <button onClick={onClose} style={{ marginLeft: 10 }}>
        Cancel
      </button>
    </div>
  );
}
