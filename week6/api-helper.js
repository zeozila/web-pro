// Shared helper for my Week 6 API apps.
// fetch() does NOT throw on 404/500, so I check res.ok myself (from the lecture).
async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('Server answered with HTTP ' + res.status);
  }
  return res.json();
}

// Show "Loading…" / errors in one status element
function setStatus(el, text, isError) {
  el.textContent = text;
  el.classList.toggle('error', Boolean(isError));
}
