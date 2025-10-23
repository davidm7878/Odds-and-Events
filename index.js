let bank = [];
let odds = [];
let evens = [];

function numberForm() {
  const $form = document.createElement("form");
  $form.innerHTML = `
  <label>
    Add a number to the bank
    <input name="numInput" type="number" min="1" />
  </label>
  <button>Add Number</button>
  `;

  $form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData($form);
    const num = Number(data.get("numInput"));
    addBank(num);
  });

  return $form;
}

function addBank(num) {
  bank.push(num);
  render();
}

function sort1() {
  let sortNum = bank.shift();
  if (sortNum % 2 === 0) {
    evens.push(sortNum);
  } else {
    odds.push(sortNum);
  }
}

function sortAll() {
  for (let num of bank) {
    if (num % 2 === 0) {
      evens.push(num);
    } else {
      odds.push(num);
    }
  }
  bank = [];
}

function render() {
  const $app = document.querySelector("#app");
  if (!$app) return;
  $app.innerHTML = `
  <h1>Odds and Events</h1>
  <div class="form">
  <numberForm></numberForm>
  <button id="sort1">Sort 1</button>
  <button id="sortAll">Sort All</button>
  </div>
  <h2>Bank</h2>
  <div class="bank"></div>
  <h2>Odds</h2>
  <div class="odds"></div>
  <h2>Evens</h2>
  <div class="evens"></div>
  `;
  $app.querySelector("numberForm").replaceWith(numberForm());

  const $sort1 = $app.querySelector("#sort1");
  if ($sort1) {
    $sort1.addEventListener("click", () => {
      sort1();
      render();
    });
  }

  const $sortAll = $app.querySelector("#sortAll");
  if ($sortAll) {
    $sortAll.addEventListener("click", () => {
      sortAll();
      render();
    });
  }

  const $bank = $app.querySelector(".bank");
  $bank.textContent = bank.join("    ");

  const $odds = $app.querySelector(".odds");
  $odds.textContent = odds.join("  ");

  const $evens = $app.querySelector(".evens");
  $evens.textContent = evens.join("  ");
}
render();
