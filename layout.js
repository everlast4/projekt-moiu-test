// naglowek, menu i stopka - wspolne dla kazdej strony

const menu = [
  { id: "start", href: "index.html", tekst: "Start" },
  { id: "program", href: "program.html", tekst: "Program" },
  { id: "harmonogram", href: "harmonogram.html", tekst: "Mój harmonogram" },
  { id: "rejestracja", href: "rejestracja.html", tekst: "Rejestracja" },
];

const strona = document.body.dataset.strona;

let linki = "";
for (const m of menu) {
  const klasa = m.id === strona ? ' class="aktywny"' : "";
  linki += `<a href="${m.href}"${klasa}>${m.tekst}</a>`;
}

document.body.insertAdjacentHTML("afterbegin", `
  <header>
    <a class="logo" href="index.html">Studencka konferencja naukowa</a>
    <nav>${linki}</nav>
  </header>`);

document.body.insertAdjacentHTML("beforeend", `
  <footer>Zespół 28 – Studencka konferencja naukowa</footer>`);
