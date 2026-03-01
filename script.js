function convertTemp() {
  const tempInput = document.getElementById("temperature").value;
  const unit = document.getElementById("unit").value;
  const result = document.getElementById("result");

  // Validate input
  if (tempInput === "" || isNaN(tempInput)) {
    result.innerHTML = "Please enter a valid number.";
    result.className = "error";
    return;
  }

  const temp = parseFloat(tempInput);
  let convertedText = "";

  if (unit === "C") {
    const f = (temp * 9/5) + 32;
    const k = temp + 273.15;
    convertedText = `${f.toFixed(2)} °F | ${k.toFixed(2)} K`;
  } 
  else if (unit === "F") {
    const c = (temp - 32) * 5/9;
    const k = c + 273.15;
    convertedText = `${c.toFixed(2)} °C | ${k.toFixed(2)} K`;
  } 
  else if (unit === "K") {
    const c = temp - 273.15;
    const f = (c * 9/5) + 32;
    convertedText = `${c.toFixed(2)} °C | ${f.toFixed(2)} °F`;
  }

  result.className = "";
  result.innerHTML = `Converted: ${convertedText}`;
}