const API = "http://localhost:8080/api";

export const getPackages = async () =>
  fetch(`${API}/packages`).then((r) => r.json());

export const createQuote = async (data) =>
  fetch(`${API}/quotes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then((r) => r.json());

export const getQuotes = async (status) =>
  fetch(`${API}/quotes?status=${status || ""}`).then((r) => r.json());

export const updateQuote = async (id, payload) =>
  fetch(`${API}/quotes/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).then((r) => r.json());
