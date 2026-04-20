function convertTemp() {
  const temp = parseFloat(document.getElementById('tempInput').value);
  const fromUnit = document.getElementById('fromUnit').value;
  const toUnit = document.getElementById('toUnit').value;
  const resultField = document.getElementById('result');

  if (isNaN(temp)) {
    resultField.textContent = "Please enter a valid number!";
    return;
  }

  let tempInCelsius;

  // Step 1: Convert input to Celsius
  if (fromUnit === "C") {
    tempInCelsius = temp;
  } else if (fromUnit === "F") {
    tempInCelsius = (temp - 32) * 5 / 9;
  } else if (fromUnit === "K") {
    tempInCelsius = temp - 273.15;
  }

  let convertedTemp;

  // Step 2: Convert Celsius to target unit
  if (toUnit === "C") {
    convertedTemp = tempInCelsius;
  } else if (toUnit === "F") {
    convertedTemp = (tempInCelsius * 9 / 5) + 32;
  } else if (toUnit === "K") {
    convertedTemp = tempInCelsius + 273.15;
  }

  resultField.textContent = 
    `${temp}°${fromUnit} = ${convertedTemp.toFixed(2)}°${toUnit}`;
}
