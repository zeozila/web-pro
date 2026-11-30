// Loaded with "async": runs as soon as it downloads, it doesn't wait for anything.
// It doesn't really need the DOM, so I only update the text if the element is there.
window.addEventListener("load", function () {
  const el = document.getElementById("analytics-status");
  if (el) el.textContent = "Analytics: loaded with async at " + Math.round(performance.now()) + " ms";
});
