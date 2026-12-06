// wczytanie referatow z pliku json

async function wczytajReferaty() {
  const odp = await fetch("data/referaty.json");
  return await odp.json();
}

// zeby tekst z pliku nie byl traktowany jak html
function esc(tekst) {
  return String(tekst)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function zdjecie(r, klasa) {
  if (r.zdjecie) {
    return `<img class="zdjecie ${klasa}" src="${r.zdjecie}" alt="${esc(r.autor)}">`;
  }
  return `<div class="zdjecie brak-zdjecia ${klasa}">brak zdjęcia</div>`;
}
