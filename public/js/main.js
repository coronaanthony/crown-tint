const res = await fetch("/api/hello");   // ask the backend
const data = await res.json();           // read the JSON reply
document.querySelector("#msg").textContent = data.message;