const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
export async function sendContact(data) {
 const res = await fetch(`${API_URL}/api/contact`, {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(data)});
 if(!res.ok) throw new Error("Contact submission failed");
 return res.json();
}
