// for value get
const getValues = () => {
  let num1 = document.getElementById("num1").value;
  let num2 = document.getElementById("num2").value;
  if (num1 === "" || num2 === "") {
    showResult("Please enter both numbers");
    return null;
  }
  return {
    num1: Number(num1),
    num2: Number(num2),
  };
};

// /show result on h2
const showResult = (result) => {
  document.getElementById("result").innerHTML = `result: ${result}`;
};
// addition
const add = document.getElementById("add");
add.addEventListener("click", () => {
  const values = getValues();
  if (!values) return;
  showResult(values.num1 + values.num2);
});
// substraction

const sub = document.getElementById("subtract");
sub.addEventListener("click", () => {
  const values = getValues();
  if (!values) return;
  showResult(values.num1 - values.num2);
});

// multiplication
const mult = document.getElementById("multiply");
mult.addEventListener("click", () => {
  const values = getValues();
  if (!values) return;
  showResult(values.num1 * values.num2);
});

//divition
const div = document.getElementById("divide");
div.addEventListener("click", () => {
  const values = getValues();
  if (!values) return;
  if (values.num2 === 0) {
    showResult("cannot divid by zero");
  } else {
    showResult(values.num1 / values.num2);
  }
});

//show square
const square = document.getElementById("square");
square.addEventListener("click", () => {
  const input = document.getElementById("num1").value;
  if (input === "") {
    showResult("Please enter a number");
    return;
  }

  const num = Number(input);
  showResult(num ** 2);
});
// show cube
const cube = document.getElementById("cube");
cube.addEventListener("click", () => {
  const input = document.getElementById("num1").value;
  if (input === "") {
    showResult("Please enter a number");
    return;
  }
  const num = Number(input);
  showResult(num ** 3);
});
