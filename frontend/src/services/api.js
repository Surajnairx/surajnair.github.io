const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function submitInquiry(payload) {
  const res = await fetch(`${API_BASE}/api/inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) {
    throw new Error(data.error || "Failed to submit inquiry.");
  }
  return data;
}
