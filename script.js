function call(a) {
  document.getElementById("display").value =
    document.getElementById("display").value + a;
}

function eqlclick() {
  try {
    let text = document.getElementById("display").value;
    let result = Function("return " + text)();
    document.getElementById("display").value = result;
  } catch {
    document.getElementById("display").value = "Error";
  }
}
