
const container = document.querySelector('#numbers');
const selected = new Set();

for (let n = 0; n < 1000; n++) {
  const button = document.createElement('button');

  button.textContent = String(n).padStart(3, '0');

  button.addEventListener('click', () => {
    if (selected.has(n)) {
      selected.delete(n);
    } else {
      selected.add(n);
    }

    button.classList.toggle('selected', selected.has(n));

    const numbers = [...selected]
      .sort((a, b) => a - b)
      .map(x => String(x).padStart(3, '0'));

    document.querySelector('#selection').textContent =
      numbers.length
        ? 'Seleccionados: ' + numbers.join(', ')
        : 'Ningún número seleccionado.';
  });

  container.appendChild(button);
}
