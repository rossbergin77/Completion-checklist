let games = localStorage.getItem("games")
  ? JSON.parse(localStorage.getItem("games"))
  : [];

const table = document.querySelector("table");
const form = document.querySelector("form");
const btn = document.querySelector("#toggle");
const dialog = document.querySelector("dialog");
const btnClose = document.querySelector("#close");

let template = Handlebars.compile(
  document.querySelector("#game-template").innerHTML
);

function renderTable() {
  table.innerHTML = template(games);
  attachDeleteEvents();
  attachRowAnimations();
}

renderTable();

const updateTable = () => {
  localStorage.setItem("games", JSON.stringify(games));
  renderTable();
};

function attachDeleteEvents() {
  document.querySelectorAll("button[data-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const index = games.findIndex((g) => g.title === id);
      if (index > -1) {
        games.splice(index, 1);
        updateTable();
      }
    });
  });
}

function attachRowAnimations() {
  const rows = table.querySelectorAll("tbody tr");
  if (rows.length > 0) {
    const newRow = rows[0]; 
    newRow.classList.add("animate3");
    setTimeout(() => newRow.classList.remove("animate3"), 500);
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const newGame = {
    title: form.title.value,
    genre: form.genre.value,
    completion: form.completion.value,
  };

  games.unshift(newGame); 
  updateTable();
  form.reset();
  form.title.focus();
  dialog.close();
});

btn.addEventListener("click", () => dialog.showModal());
btnClose.addEventListener("click", () => dialog.close());

