const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

buttons.forEach(btn => {
  btn.addEventListener('click', () => handleInput(btn.dataset.key));
});

function handleInput(key) {
  if (key === 'C') {
    display.value = '';
  } else if (key === 'DEL') {
    display.value = display.value.slice(0, -1);
  } else if (key === '=') {
    try {
      display.value = eval(display.value);
    } catch {
      display.value = 'Error';
    }
  } else {
    display.value += key;
  }
}

document.addEventListener('keydown', (e) => {
  const validKeys = '0123456789+-*/.=';
  if (validKeys.includes(e.key)) {
    handleInput(e.key === '=' ? '=' : e.key);
  } else if (e.key === 'Enter') {
    handleInput('=');
  } else if (e.key === 'Backspace') {
    handleInput('DEL');
  } else if (e.key === 'Escape') {
    handleInput('C');
  }
});