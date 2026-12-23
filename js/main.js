// Рік
// --------------------------------------------------
// Ставить поточний рік у копірайт.
const yearEl = document.getElementById("year");
yearEl && (yearEl.textContent = new Date().getFullYear());
