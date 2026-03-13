// - The numbers in the bank, odd category, and even category are stored as state variables.
// state
const bank = [];
const odds = [];
const evens = [];

// - Functions are used to organize logic involving state changes.
// - When the user clicks the "Add number" button, the number they entered into the input field should be added to the number bank.
// - When the "Sort 1" button is clicked, the first number in the number bank is removed and placed into either the odd or even category.
// - When the "Sort All" button is clicked, all numbers in the number bank are moved into either the odd or even category.
// - Numbers are moved into the correct category based on whether they are odd or even.
// buttons: "Add Number", "Sort 1", "Sort All"
// adds number to bank
function addNumber(number) {
  bank.push(number);
  render();
}

function sort() {
  const number = bank.shift();
  if (number % 2 === 0) {
    evens.push(number);
  } else {
    odds.push(number);
  }
}

function sortOne() {
  sort();
  render();
}

function sortAll() {
  while (bank.length) {
    sort();
  }
  render();
}

// }

// - UI elements are organized into component functions.
// - The application contains a form that allows users to input a number.

function numberForm() {
  const $form = document.createElement("form");
  $form.innerHTML = `
    <label>
      Add a number to the bank 
      <input name="number" type="number" </input>
    </label>
    <button type="submit" data-action="add"> Add Number</button>
    <button type="submit" data-action="sortOne"> Sort 1 </button> 
    <button type="submit" data-action="sortAll"> Sort All </button> 
    `;

  $form.addEventListener("submit", (event) => {
    event.preventDefault();
    const action = event.submitter.dataset.action;
    if (action === "add") {
      const data = new FormData($form);
      const number = data.get("number");

      if (number === null || number === "") return;

      addNumber(+number);
    } else if (action === "sortOne") {
      sortOne();
    } else if (action === "sortAll") {
      sortAll();
    }
  });

  return $form;
}

/**
 * A single number in a NumberBank
 * @param {number} n
 */
function NumberInBank(n) {
  const $span = document.createElement("span");
  $span.textContent = n;
  return $span;
}

/**
 * A labeled group of Numbers
 * @component
 * @param {string} label
 * @param {number[]} numbers
 */

function NumberBank(label, numbers) {
  const $bank = document.createElement("section");
  $bank.classList.add("bank");
  $bank.innerHTML = `
    <h2>${label}</h2>
    <output></output>
  `;

  const $numbers = numbers.map(NumberInBank);
  $bank.querySelector("output").replaceChildren(...$numbers);

  return $bank;
}

// - Event listeners modify state. They do not directly modify the document.
// - The number bank should display all of the numbers that the user has entered.
// - The application is rerendered whenever state changes.

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
      <h1>Odds and Events</h1>
      <NumberForm></NumberForm>
      <NumberBank id="bank"></NumberBank>
      <NumberBank id="odds"></NumberBank>
      <NumberBank id="evens"></NumberBank>
    `;
  $app.querySelector("NumberForm").replaceWith(numberForm()); // case sensitive
  $app.querySelector("NumberBank#bank").replaceWith(NumberBank("Bank", bank));
  $app.querySelector("NumberBank#odds").replaceWith(NumberBank("Odds", odds));
  $app
    .querySelector("NumberBank#evens")
    .replaceWith(NumberBank("Evens", evens));
}
render();

// ## Extensions

// If you're done early, try to implement one or more of the following features:

// - Add a button that generates a random number into the number bank.
// - Refactor the user input field so they can enter a string of comma-separated numbers.
// - Add a way for users to choose how many numbers they want to sort at a time.
// - Within each category, sort the numbers in ascending order.
// - Add a dropdown that allows users to toggle whether the numbers are sorted in ascending or descending order.
