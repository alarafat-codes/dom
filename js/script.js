let clcOne = document.getElementById("clcOne");
let clcTwo = document.getElementById("clcTwo");
let chinno = document.getElementById("chinno");
let btn = document.getElementById("btn");
let store = document.getElementById("store");

btn.addEventListener("click", () => {
  let inputOne = Number(clcOne.value);
  let inputTwo = Number(clcTwo.value);

  if (chinno.value == "+") {
    let sum = inputOne + inputTwo;

    store.innerText = sum;
  }
  if (chinno.value == "-") {
    let min = inputOne - inputTwo;

    store.innerText = min;
  }
  if (chinno.value == "*") {
    let multi = inputOne * inputTwo;

    store.innerText = multi;
  }
  if (chinno.value == "/") {
    let divition = inputOne / inputTwo;

    store.innerText = divition;
  }
});
