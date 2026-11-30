// Loaded with "defer": runs after the HTML is parsed, so #status already exists.
const status = document.getElementById("status");
status.textContent = "✅ App script ran after the DOM was ready (defer).";
status.className = "ok";
