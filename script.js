const celsius = document.getElementById('celsius');
const fahrenheit = document.getElementById('fahrenheit');
const kelvin = document.getElementById('kelvin');

function convertTemperature(e) {
  let value = parseFloat(e.target.value);
  if (isNaN(value)) {
    celsius.value = '';
    fahrenheit.value = '';
    kelvin.value = '';
    return;
  }

  switch (e.target.name) {
    case 'celsius':
      fahrenheit.value = (value * 9/5 + 32).toFixed(2);
      kelvin.value = (value + 273.15).toFixed(2);
      break;
    case 'fahrenheit':
      celsius.value = ((value - 32) * 5/9).toFixed(2);
      kelvin.value = (((value - 32) * 5/9) + 273.15).toFixed(2);
      break;
    case 'kelvin':
      celsius.value = (value - 273.15).toFixed(2);
      fahrenheit.value = ((value - 273.15) * 9/5 + 32).toFixed(2);
      break;
  }
}

celsius.addEventListener('input', convertTemperature);
fahrenheit.addEventListener('input', convertTemperature);
kelvin.addEventListener('input', convertTemperature);
